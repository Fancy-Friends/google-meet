/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/conference-record-get.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/conference-record-get.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- google_meet
 */

/**
 * Get conference record — Read one Meet conference: when it started and ended,
 * and its space.
 *
 * https://developers.google.com/workspace/meet/api/reference/rest/v2/conferenceRecords/get
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { googleMeetMeta } from "../service.js";

export const GOOGLE_MEET_CONFERENCE_RECORD_GET_KIND = "@particle-academy/google_meet_conference_record_get";
export const GOOGLE_MEET_CONFERENCE_RECORD_GET_OPERATION = "conference_record_get";

export const GOOGLE_MEET_CONFERENCE_RECORD_GET_META = googleMeetMeta("action", "a Meet conference", "https://developers.google.com/workspace/meet/api/reference/rest/v2/conferenceRecords/get");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const GOOGLE_MEET_CONFERENCE_RECORD_GET_OUTPUT: OutputField[] = [
  {
    "path": "data.name",
    "type": "string",
    "description": "conferenceRecords/{id}."
  },
  {
    "path": "data.startTime",
    "type": "string",
    "description": "RFC 3339."
  },
  {
    "path": "data.endTime",
    "type": "string",
    "description": "RFC 3339. Absent while it is still running."
  },
  {
    "path": "data.expireTime",
    "type": "string",
    "description": "When Google deletes the record -- 30 days after it ended."
  },
  {
    "path": "data.space",
    "type": "string",
    "description": "spaces/{id}, the space it ran in."
  },
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  }
];

export const googleMeetConferenceRecordGetKind: NodeKindDefinition = defineConnectorKind(GOOGLE_MEET_CONFERENCE_RECORD_GET_META, {
  name: GOOGLE_MEET_CONFERENCE_RECORD_GET_KIND,
  aliases: ["google_meet_conference_record_get"],
  label: "Get conference record",
  description: "Read one Meet conference: when it started and ended, and its space.",
  icon: "🎥",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: GOOGLE_MEET_CONFERENCE_RECORD_GET_OUTPUT,
  configSchema: [
    {
      "type": "text",
      "key": "conferenceRecordId",
      "label": "Conference record ID",
      "required": true,
      "description": "The id after the last slash of a conferenceRecords/{id} name (conference_record_list, or a trigger's conferenceRecord.name)."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(GOOGLE_MEET_CONFERENCE_RECORD_GET_META, config as Record<string, unknown>, "a Meet conference"),
});
