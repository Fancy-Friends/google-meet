# GENERATED FILE — do not edit.
#
# Emitted from provider/actions/transcript-get.json by weaver's generator.
# A hand-edit here is destroyed by the next protocol sync, which is worse than
# being rejected, because it works until it silently does not. Fix
# provider/actions/transcript-get.json (or weaver's template/) and regenerate:
#
# npm run provider -- google_meet

"""Read one transcript of a Meet conference, and where its Google Doc is.

GET /conferenceRecords/{conferenceRecordId}/transcripts/{transcriptId} —
https://developers.google.com/workspace/meet/api/reference/rest/v2/conferenceRecords.transcripts/get

This describes the request. `call` resolves the connection, picks the
estate, and either calls Google Meet or calls the faker.
"""

from __future__ import annotations

from typing import Any
from urllib.parse import quote

from .._runtime import CallResult, ConnectorConfigError, Mode, call
from ..service import descriptor

OPERATION = "transcript_get"
METHOD = "GET"
PATH = "/conferenceRecords/{conferenceRecordId}/transcripts/{transcriptId}"
SIDE_EFFECTS = "none"


def body(config: dict[str, Any]) -> dict[str, Any]:
    """Build the JSON body for one call, failing loudly and specifically."""
    if config.get("conferenceRecordId") is None or config.get("conferenceRecordId") == "":
        raise ConnectorConfigError(
            "transcript_get: \"conferenceRecordId\" is required (Conference record ID)."
        )

    if config.get("transcriptId") is None or config.get("transcriptId") == "":
        raise ConnectorConfigError(
            "transcript_get: \"transcriptId\" is required (Transcript ID)."
        )

    out: dict[str, Any] = {}

    return out



def path(config: dict[str, Any]) -> str:
    """The request path, with each config value URL-ENCODED into it.

    `PATH` above is the TEMPLATE, which is what the descriptor advertises;
    this is what a caller sends. A value interpolated raw changes WHICH URL is
    called — a range like `Sheet1!A:B`, or a sheet named `Q1/Q2` — and the
    provider answers 404 about the document rather than about the encoding.
    """
    return (
        "/conferenceRecords/"
        + quote(str(config.get("conferenceRecordId") or ""), safe="")
        + "/transcripts/"
        + quote(str(config.get("transcriptId") or ""), safe="")
    )

def transcript_get(
    config: dict[str, Any],
    *,
    credentials: dict[str, str | None] | None = None,
    mode: Mode = "auto",
    connection_id: str | None = None,
    attempts: int = 3,
) -> CallResult:
    """Read one transcript of a Meet conference, and where its Google Doc is."""
    return call(
        descriptor(),
        operation=OPERATION,
        method=METHOD,
        path=PATH,
        json_body=body(config),
        config=config,
        credentials=credentials,
        mode=mode,
        connection_id=connection_id,
        attempts=attempts,
    )
