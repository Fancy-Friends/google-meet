# GENERATED FILE — do not edit.
#
# Emitted from provider/actions/space-update.json by weaver's generator.
# A hand-edit here is destroyed by the next protocol sync, which is worse than
# being rejected, because it works until it silently does not. Fix
# provider/actions/space-update.json (or weaver's template/) and regenerate:
#
# npm run provider -- google_meet

"""Change a Meet space's access, moderation, or automatic recording,
transcription and smart notes.

PATCH /spaces/{spaceId} —
https://developers.google.com/workspace/meet/api/reference/rest/v2/spaces/patch

This describes the request. `call` resolves the connection, picks the
estate, and either calls Google Meet or calls the faker.
"""

from __future__ import annotations

import json
from typing import Any
from urllib.parse import quote

from .._runtime import CallResult, ConnectorConfigError, Mode, call
from ..service import descriptor

OPERATION = "space_update"
METHOD = "PATCH"
PATH = "/spaces/{spaceId}"
SIDE_EFFECTS = "idempotent"


def body(config: dict[str, Any]) -> dict[str, Any]:
    """Build the JSON body for one call, failing loudly and specifically."""
    if config.get("spaceId") is None or config.get("spaceId") == "":
        raise ConnectorConfigError(
            "space_update: \"spaceId\" is required (Space ID)."
        )

    _space = config.get("space")
    if _space is None or _space == "":
        raise ConnectorConfigError(
            "space_update: \"space\" is required (Changes)."
        )
    if isinstance(_space, str) and _space != "":
        try:
            json.loads(_space)
        except ValueError as _error:
            raise ConnectorConfigError(
                "space_update: \"space\" must be JSON: "
                f"{_error}"
            ) from _error
    if _space is not None and _space != "":
        _parsed = json.loads(_space) if isinstance(_space, str) else _space
        if not isinstance(_parsed, dict):
            raise ConnectorConfigError(
                "space_update: \"space\" must be a JSON object — its keys become the request "
                "body."
            )

    out: dict[str, Any] = {}
    _value = config.get("space")
    if _value is not None and _value != "":
        out.update(json.loads(_value) if isinstance(_value, str) else _value)

    return out



def path(config: dict[str, Any]) -> str:
    """The request path, with each config value URL-ENCODED into it.

    `PATH` above is the TEMPLATE, which is what the descriptor advertises;
    this is what a caller sends. A value interpolated raw changes WHICH URL is
    called — a range like `Sheet1!A:B`, or a sheet named `Q1/Q2` — and the
    provider answers 404 about the document rather than about the encoding.
    """
    return (
        "/spaces/"
        + quote(str(config.get("spaceId") or ""), safe="")
    )

def space_update(
    config: dict[str, Any],
    *,
    credentials: dict[str, str | None] | None = None,
    mode: Mode = "auto",
    connection_id: str | None = None,
    attempts: int = 3,
) -> CallResult:
    """Change a Meet space's access, moderation, or automatic recording, transcription and smart
    notes.
    """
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
