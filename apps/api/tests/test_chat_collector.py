import asyncio

from app.schemas.process import FieldSpec
from app.services.chat_collector import ChatCollector

_NAME = FieldSpec(
    key="full_name",
    label="Full legal name",
    label_he=None,
    field_type="text",
    pdf_field_name="full_name",
    required=True,
    rtl=False,
)


def test_unconfigured_clerk_uses_the_next_empty_field() -> None:
    class Off:
        configured = False

        async def extract_fields(self, **kwargs):
            raise AssertionError("extract should not run without a key")

    turn = asyncio.run(
        ChatCollector(Off()).respond(fields=[_NAME], values={}, message="Dana Cohen")  # type: ignore[arg-type]
    )
    assert turn.values == {"full_name": "Dana Cohen"}
    assert turn.accepted == ["Full legal name"]
    assert "Dana Cohen" not in turn.reply


def test_configured_failure_does_not_store_the_message() -> None:
    class Boom:
        configured = True

        async def extract_fields(self, **kwargs):
            raise RuntimeError("model down")

    turn = asyncio.run(
        ChatCollector(Boom()).respond(fields=[_NAME], values={}, message="what's next?")  # type: ignore[arg-type]
    )
    assert turn.values == {}
    assert turn.accepted == []
    assert "לא הצלחתי לקרוא את זה" in turn.reply
    assert "what's next" not in turn.reply


def test_a_client_statement_fills_name_id_and_phone_without_a_model() -> None:
    class Off:
        configured = False

        async def extract_fields(self, **kwargs):
            raise AssertionError("a stated detail does not need a model")

    fields = [
        FieldSpec(key="first_name", label="First name", field_type="text", pdf_field_name="first_name"),
        FieldSpec(key="last_name", label="Last name", field_type="text", pdf_field_name="last_name"),
        FieldSpec(key="national_id", label="National ID", field_type="id_number", pdf_field_name="national_id"),
        FieldSpec(key="marital_status", label="Marital status", field_type="text", pdf_field_name="marital_status"),
        FieldSpec(key="phone", label="Mobile phone", field_type="phone", pdf_field_name="phone"),
        FieldSpec(key="email", label="Email", field_type="email", pdf_field_name="email"),
        FieldSpec(key="address", label="Home address", field_type="text", pdf_field_name="address"),
    ]
    message = (
        "שם אורי\nשם משפחה בן דוד\nתז 123456782\nפלאפון 052-1234567\n"
        "מצב משפחתי נשוי\nדוא״ל ori.bendavid@example.com\nמקום מגורים רחוב הנביאים 12, ירושלים"
    )
    turn = asyncio.run(ChatCollector(Off()).respond(fields=fields, values={}, message=message))  # type: ignore[arg-type]
    assert turn.values == {
        "first_name": "אורי",
        "last_name": "בן דוד",
        "national_id": "123456782",
        "marital_status": "נשוי",
        "phone": "0521234567",
        "email": "ori.bendavid@example.com",
        "address": "רחוב הנביאים 12, ירושלים",
    }
    assert turn.errors == []
    assert turn.next_question is None
    assert "רשמתי" in turn.reply
    assert "Recorded" not in turn.reply
    assert "What is" not in turn.reply


def test_a_bad_id_is_not_written_on_the_form() -> None:
    class Off:
        configured = False

        async def extract_fields(self, **kwargs):
            raise AssertionError("a stated detail does not need a model")

    fields = [
        _NAME,
        FieldSpec(key="national_id", label="National ID", field_type="id_number", pdf_field_name="national_id"),
    ]
    message = "שם מלא אורי בן דוד\nתז 123456789"
    turn = asyncio.run(ChatCollector(Off()).respond(fields=fields, values={}, message=message))  # type: ignore[arg-type]
    assert turn.values == {"full_name": "אורי בן דוד"}
    assert "national_id" not in turn.values
    assert turn.errors


def test_a_wrong_id_after_a_short_name_gets_an_answer() -> None:
    """«שם אורי» must not swallow the next line's «תז», or a wrong ID would vanish without a word."""

    class Off:
        configured = False

        async def extract_fields(self, **kwargs):
            raise AssertionError("a stated detail does not need a model")

    fields = [
        FieldSpec(key="first_name", label="First name", field_type="text", pdf_field_name="first_name"),
        FieldSpec(key="national_id", label="National ID", field_type="id_number", pdf_field_name="national_id"),
    ]
    for message in ("שם אורי\nתז 123456789", "שם אורי תז 123456789"):
        turn = asyncio.run(ChatCollector(Off()).respond(fields=fields, values={}, message=message))  # type: ignore[arg-type]
        assert turn.values == {"first_name": "אורי"}, message
        assert "מספר הזהות לא תקין. בדקו את 9 הספרות שבתעודת הזהות." in turn.errors, message
    # The right ID on the same line still fills.
    good = asyncio.run(ChatCollector(Off()).respond(fields=fields, values={}, message="שם אורי תז 123456782"))  # type: ignore[arg-type]
    assert good.values == {"first_name": "אורי", "national_id": "123456782"}
    assert good.errors == []


def test_a_declined_field_is_never_filled_from_a_bare_message() -> None:
    class Off:
        configured = False

        async def extract_fields(self, **kwargs):
            raise AssertionError("extract should not run without a key")

    turn = asyncio.run(
        ChatCollector(Off()).respond(  # type: ignore[arg-type]
            fields=[_NAME], values={}, message="I don't have it", skip=frozenset({"full_name"})
        )
    )
    assert turn.values == {}
    assert turn.next_question is None
    assert "המשרד ישלים" in turn.reply
    assert "office will complete" not in turn.reply
