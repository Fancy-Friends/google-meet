/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/smart-note-get.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/smart-note-get.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- google_meet
 */

/**
 * Get smart note — Read one smart note of a Meet conference, and where its
 * file is.
 *
 * https://developers.google.com/workspace/meet/api/reference/rest/v2/conferenceRecords.smartNotes/get
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { googleMeetMeta } from "../service.js";

export const GOOGLE_MEET_SMART_NOTE_GET_KIND = "@particle-academy/google_meet_smart_note_get";
export const GOOGLE_MEET_SMART_NOTE_GET_OPERATION = "smart_note_get";

export const GOOGLE_MEET_SMART_NOTE_GET_META = googleMeetMeta("action", "a conference smart note", "https://developers.google.com/workspace/meet/api/reference/rest/v2/conferenceRecords.smartNotes/get");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const GOOGLE_MEET_SMART_NOTE_GET_OUTPUT: OutputField[] = [
  {
    "path": "data.name",
    "type": "string",
    "description": "conferenceRecords/{id}/smartNotes/{id}."
  },
  {
    "path": "data.state",
    "type": "string",
    "description": "STARTED while it is being made, ENDED when the meeting is over but the file is not ready, FILE_GENERATED when it is."
  },
  {
    "path": "data.startTime",
    "type": "string",
    "description": "RFC 3339."
  },
  {
    "path": "data.endTime",
    "type": "string",
    "description": "RFC 3339."
  },
  {
    "path": "data.docsDestination.document",
    "type": "string",
    "description": "The Google Docs id holding the notes; google-docs reads it."
  },
  {
    "path": "data.docsDestination.exportUri",
    "type": "string",
    "description": "A link a person can open in Docs."
  },
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  }
];

export const googleMeetSmartNoteGetKind: NodeKindDefinition = defineConnectorKind(GOOGLE_MEET_SMART_NOTE_GET_META, {
  name: GOOGLE_MEET_SMART_NOTE_GET_KIND,
  aliases: ["google_meet_smart_note_get"],
  label: "Get smart note",
  description: "Read one smart note of a Meet conference, and where its file is.",
  icon: "🗒️",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: GOOGLE_MEET_SMART_NOTE_GET_OUTPUT,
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
      "key": "smartNoteId",
      "label": "Smart note ID",
      "required": true,
      "description": "The id after the last slash of a smartNotes/{id} name from smart_note_list."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(GOOGLE_MEET_SMART_NOTE_GET_META, config as Record<string, unknown>, "a conference smart note"),
});
