from pathlib import Path

from fastapi.testclient import TestClient

from app.core.config import get_settings
from app.services.object_store import S3ObjectStore

PASSWORD = "correct-horse-battery"


def stored_keys(tmp_path: Path) -> list[str]:
    """Every object key in the active storage, sorted: the local directory, or the S3 bucket.

    The bucket is shared by the whole run, so on S3 compare before and after, or filter by id.
    """
    settings = get_settings()
    if settings.storage_backend == "s3":
        pages = S3ObjectStore(settings)._s3().get_paginator("list_objects_v2").paginate(Bucket=settings.s3_bucket)
        return sorted(item["Key"] for page in pages for item in page.get("Contents", []))
    root = tmp_path / "storage"
    return sorted(path.relative_to(root).as_posix() for path in root.rglob("*") if path.is_file())


def stored_bytes(client: TestClient, key: str) -> bytes:
    return client.portal.call(client.app.state.container.store.get_bytes, key)


def api_routes(client: TestClient) -> set[tuple[str, str]]:
    """Read routes from the schema: FastAPI keeps included routers out of app.routes."""
    paths = client.app.openapi()["paths"]
    return {(method.upper(), path) for path, operations in paths.items() for method in operations}


def create_org_user(
    client: TestClient,
    *,
    organization: str = "Test office",
    email: str = "staff@example.com",
    password: str = PASSWORD,
    display_name: str = "Staff",
    role: str = "owner",
) -> None:
    async def create() -> None:
        from sqlalchemy import select

        from app.db.session import session_scope
        from app.models.organization import Organization
        from app.models.user import User
        from app.services.auth_service import hash_password

        async with session_scope() as session:
            org = await session.scalar(select(Organization).where(Organization.name == organization))
            if org is None:
                org = Organization(name=organization)
                session.add(org)
                await session.flush()
            normalized = email.strip().lower()
            existing = await session.scalar(select(User).where(User.email == normalized))
            if existing is None:
                session.add(
                    User(
                        organization_id=org.id,
                        email=normalized,
                        password_hash=hash_password(password),
                        display_name=display_name,
                        role=role,
                    )
                )
            await session.commit()

    client.portal.call(create)


def authenticate(
    client: TestClient,
    *,
    organization: str = "Test office",
    email: str = "staff@example.com",
    password: str = PASSWORD,
    display_name: str = "Staff",
    set_header: bool = True,
    role: str = "owner",
) -> dict:
    create_org_user(
        client,
        organization=organization,
        email=email,
        password=password,
        display_name=display_name,
        role=role,
    )
    response = client.post("/auth/login", json={"email": email, "password": password})
    assert response.status_code == 200, response.text
    body = response.json()
    if set_header:
        client.headers["Authorization"] = f"Bearer {body['token']}"
    return body


class SignedOut:
    """The same client with no office session.

    A second TestClient on the same app starts the app a second time on another event
    loop, and its shutdown can hang. This sends the request through the one client.
    """

    def __init__(self, client: TestClient) -> None:
        self._client = client

    def __enter__(self) -> "SignedOut":
        return self

    def __exit__(self, *_exc: object) -> bool:
        return False

    def request(self, method: str, url: str, **kwargs):
        headers = {"Authorization": "", **(kwargs.pop("headers", None) or {})}
        return self._client.request(method, url, headers=headers, **kwargs)

    def get(self, url: str, **kwargs):
        return self.request("GET", url, **kwargs)

    def post(self, url: str, **kwargs):
        return self.request("POST", url, **kwargs)

    def delete(self, url: str, **kwargs):
        return self.request("DELETE", url, **kwargs)
