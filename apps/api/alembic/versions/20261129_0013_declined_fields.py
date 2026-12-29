"""Fields a client declined on a signing link stay empty and are not asked again on that link."""

from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op

revision: str = "20261129_0013"
down_revision: Union[str, None] = "20261121_0012"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    present = {column["name"] for column in sa.inspect(op.get_bind()).get_columns("signing_links")}
    if "declined_fields" not in present:
        op.add_column(
            "signing_links",
            sa.Column("declined_fields", sa.JSON(), nullable=False, server_default=sa.text("'[]'")),
        )


def downgrade() -> None:
    with op.batch_alter_table("signing_links") as batch:
        batch.drop_column("declined_fields")
