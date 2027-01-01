/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/participant-session-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/participant-session-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- google_meet
 */

/**
 * List participant sessions — List each time one participant joined and left a
 * Meet conference.
 *
 * https://developers.google.com/workspace/meet/api/reference/rest/v2/conferenceRecords.participants.participantSessions/list
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { googleMeetMeta } from "../service.js";

export const GOOGLE_MEET_PARTICIPANT_SESSION_LIST_KIND = "@particle-academy/google_meet_participant_session_list";
export const GOOGLE_MEET_PARTICIPANT_SESSION_LIST_OPERATION = "participant_session_list";

export const GOOGLE_MEET_PARTICIPANT_SESSION_LIST_META = googleMeetMeta("action", "a participant's sessions", "https://developers.google.com/workspace/meet/api/reference/rest/v2/conferenceRecords.participants.participantSessions/list");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const GOOGLE_MEET_PARTICIPANT_SESSION_LIST_OUTPUT: OutputField[] = [
  {
    "path": "data.participantSessions",
    "type": "array",
    "description": "Each join: name, startTime, and endTime (absent while still joined). Newest first."
  },
  {
    "path": "data.nextPageToken",
    "type": "string",
    "description": "Present when there is another page."
  },
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  }
];

export const googleMeetParticipantSessionListKind: NodeKindDefinition = defineConnectorKind(GOOGLE_MEET_PARTICIPANT_SESSION_LIST_META, {
  name: GOOGLE_MEET_PARTICIPANT_SESSION_LIST_KIND,
  aliases: ["google_meet_participant_session_list"],
  label: "List participant sessions",
  description: "List each time one participant joined and left a Meet conference.",
  icon: "⏱️",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: GOOGLE_MEET_PARTICIPANT_SESSION_LIST_OUTPUT,
  configSchema: [
    {
      "type": "text",
      "key": "conferenceRecordId",
      "label": "Conference record ID",
      "required": true,
      "description": "The id after the last slash of a conferenceRecords/{id} name (conference_record_list, or a trigger's conferenceRecord.name)."
    },
    {
      "type": "text",
      "key": "participantId",
      "label": "Participant ID",
      "required": true,
      "description": "The id after the last slash of a participants/{id} name from participant_list."
    },
    {
      "type": "text",
      "key": "filter",
      "label": "Filter",
      "placeholder": "end_time IS NULL",
      "description": "Google's filter on start_time and end_time. `end_time IS NULL` is the sessions still open."
    },
    {
      "type": "number",
      "key": "pageSize",
      "label": "Page size",
      "min": 1,
      "max": 250,
      "description": "How many sessions per page (Google's default 100, at most 250)."
    },
    {
      "type": "text",
      "key": "pageToken",
      "label": "Page token",
      "description": "nextPageToken from the previous page. Empty for the first."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(GOOGLE_MEET_PARTICIPANT_SESSION_LIST_META, config as Record<string, unknown>, "a participant's sessions"),
});
