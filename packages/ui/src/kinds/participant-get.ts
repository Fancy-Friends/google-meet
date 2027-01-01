/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/participant-get.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/participant-get.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- google_meet
 */

/**
 * Get participant — Read one participant of a Meet conference.
 *
 * https://developers.google.com/workspace/meet/api/reference/rest/v2/conferenceRecords.participants/get
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { googleMeetMeta } from "../service.js";

export const GOOGLE_MEET_PARTICIPANT_GET_KIND = "@particle-academy/google_meet_participant_get";
export const GOOGLE_MEET_PARTICIPANT_GET_OPERATION = "participant_get";

export const GOOGLE_MEET_PARTICIPANT_GET_META = googleMeetMeta("action", "a conference participant", "https://developers.google.com/workspace/meet/api/reference/rest/v2/conferenceRecords.participants/get");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const GOOGLE_MEET_PARTICIPANT_GET_OUTPUT: OutputField[] = [
  {
    "path": "data.name",
    "type": "string",
    "description": "conferenceRecords/{id}/participants/{id}."
  },
  {
    "path": "data.earliestStartTime",
    "type": "string",
    "description": "When they first joined."
  },
  {
    "path": "data.latestEndTime",
    "type": "string",
    "description": "When they last left. Absent while they are still in it."
  },
  {
    "path": "data.signedinUser.user",
    "type": "string",
    "description": "users/{id}, for a signed-in participant."
  },
  {
    "path": "data.signedinUser.displayName",
    "type": "string",
    "description": "Their name."
  },
  {
    "path": "data.anonymousUser.displayName",
    "type": "string",
    "description": "The name an anonymous participant typed."
  },
  {
    "path": "data.phoneUser.displayName",
    "type": "string",
    "description": "A partly redacted phone number, for a dial-in."
  },
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  }
];

export const googleMeetParticipantGetKind: NodeKindDefinition = defineConnectorKind(GOOGLE_MEET_PARTICIPANT_GET_META, {
  name: GOOGLE_MEET_PARTICIPANT_GET_KIND,
  aliases: ["google_meet_participant_get"],
  label: "Get participant",
  description: "Read one participant of a Meet conference.",
  icon: "👤",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: GOOGLE_MEET_PARTICIPANT_GET_OUTPUT,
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
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(GOOGLE_MEET_PARTICIPANT_GET_META, config as Record<string, unknown>, "a conference participant"),
});
