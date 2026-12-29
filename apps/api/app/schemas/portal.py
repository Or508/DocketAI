from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field

from app.schemas.chat import ChatMessageRead
from app.schemas.process import FieldSpec


class SigningLinkRead(BaseModel):
    state: Literal["open", "completed", "unavailable"]
    created_at: datetime
    expires_at: datetime


class SigningLinkCreated(BaseModel):
    url: str
    expires_at: datetime


class PortalProcess(BaseModel):
    name: str
    required_fields: list[FieldSpec]


class PortalSeal(BaseModel):
    signed_at: datetime
    signer_verification_id: str
    file_sha256: str
    recorded_ip: str | None
    time_zone: Literal["Asia/Jerusalem"]


class OfficeContact(BaseModel):
    """Who sent the client this link, and how to reach them. Blank fields were not set by the office."""

    name: str
    phone: str | None
    email: str | None


class PortalMissingPage(BaseModel):
    """A page the case still lacks, named in Hebrew the way the reminder names it."""

    type_key: str
    label: str


class PortalView(BaseModel):
    state: Literal["open", "completed"]
    process: PortalProcess
    client_name: str | None
    messages: list[ChatMessageRead]
    field_values: dict[str, str]
    missing_fields: list[FieldSpec]
    ready_to_sign: bool
    waiting_on_office: bool
    review_digest: str | None
    expires_at: datetime
    signed_at: datetime | None
    download_expires_at: datetime | None
    consent_text: str
    seal: PortalSeal | None = None
    office: OfficeContact | None = None
    # Field key -> short Hebrew reason, for each field the client declined on this link and that is still empty.
    empty_reasons: dict[str, str] = Field(default_factory=dict)
    # Field keys whose current value was last set by the office. Only keys, never the office case.
    office_edits: list[str] = Field(default_factory=list)
    # Pages the case still lacks (from the gap report), by their Hebrew label. Empty when nothing is missing.
    missing_pages: list[PortalMissingPage] = Field(default_factory=list)


class PortalDeclineRequest(BaseModel):
    """The client does not have this detail right now. Nothing is written into the field."""

    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

    key: str = Field(min_length=1, max_length=64)


class PortalSignRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    signature_png_base64: str = Field(min_length=20, max_length=3_000_000)
    review_digest: str
    consent: Literal[True]
