from enum import Enum


class CaseStatus(str, Enum):
    DRAFT = "draft"
    PROCESSING = "processing"
    READY_FOR_REVIEW = "ready_for_review"
    FILLING = "filling"
    SIGNED = "signed"
    FAILED = "failed"


class DocumentStatus(str, Enum):
    UPLOADED = "uploaded"
    PROCESSING = "processing"
    CLASSIFIED = "classified"
    NEEDS_REVIEW = "needs_review"
    FAILED = "failed"


class ClassificationSource(str, Enum):
    PENDING = "pending"
    AUTO = "auto"
    HUMAN = "human"


class AuditAction(str, Enum):
    AUTO_CLASSIFY = "auto_classify"
    MANUAL_CLASSIFY = "manual_classify"
    FILL_AND_SIGN = "fill_and_sign"
    SIGNATURE_INVALIDATED = "signature_invalidated"
    SIGNING_LINK_CREATED = "signing_link_created"
    SIGNING_LINK_REVOKED = "signing_link_revoked"
    FIELD_PREFILLED = "field_prefilled"
    DOCUMENT_ROLE_CHANGED = "document_role_changed"
    DOCUMENT_REMOVED = "document_removed"
    ARCHIVE_EXPORTED = "archive_exported"
    CASE_REOPENED = "case_reopened"
    DEFAULT_FORM_LOADED = "default_form_loaded"
    SMART_UPLOAD_COMPLETED = "smart_upload_completed"
    CLIENT_VAULT_REUSED = "client_vault_reused"
    INTAKE_LINK_CREATED = "intake_link_created"
    CLIENT_INTAKE_UPLOADED = "client_intake_uploaded"
    INTERNAL_NOTE_ADDED = "internal_note_added"
    CLIENT_DOCUMENT_UPLOADED = "client_document_uploaded"
    CLIENT_MESSAGE_SENT = "client_message_sent"
    FIELD_DECLINED = "field_declined"
    REMINDERS_CHANGED = "reminders_changed"
