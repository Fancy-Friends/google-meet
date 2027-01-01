/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/recording-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/recording-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- google_meet
 */

/**
 * List recordings — List a Meet conference's recordings.
 *
 * https://developers.google.com/workspace/meet/api/reference/rest/v2/conferenceRecords.recordings/list
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { googleMeetMeta } from "../service.js";

export const GOOGLE_MEET_RECORDING_LIST_KIND = "@particle-academy/google_meet_recording_list";
export const GOOGLE_MEET_RECORDING_LIST_OPERATION = "recording_list";

export const GOOGLE_MEET_RECORDING_LIST_META = googleMeetMeta("action", "a conference's recordings", "https://developers.google.com/workspace/meet/api/reference/rest/v2/conferenceRecords.recordings/list");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const GOOGLE_MEET_RECORDING_LIST_OUTPUT: OutputField[] = [
  {
    "path": "data.recordings",
    "type": "array",
    "description": "The recordings, oldest first."
  },
  {
    "path": "data.recordings[].name",
    "type": "string",
    "description": "conferenceRecords/{id}/recordings/{id}."
  },
  {
    "path": "data.recordings[].state",
    "type": "string",
    "description": "STARTED while it is being made, ENDED when the meeting is over but the file is not ready, FILE_GENERATED when it is."
  },
  {
    "path": "data.recordings[].startTime",
    "type": "string",
    "description": "RFC 3339."
  },
  {
    "path": "data.recordings[].endTime",
    "type": "string",
    "description": "RFC 3339."
  },
  {
    "path": "data.recordings[].driveDestination.file",
    "type": "string",
    "description": "The Drive file id of the MP4. Downloading it needs Drive's restricted scope, which this connector does not ask for."
  },
  {
    "path": "data.recordings[].driveDestination.exportUri",
    "type": "string",
    "description": "A link a person can open in Drive."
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

export const googleMeetRecordingListKind: NodeKindDefinition = defineConnectorKind(GOOGLE_MEET_RECORDING_LIST_META, {
  name: GOOGLE_MEET_RECORDING_LIST_KIND,
  aliases: ["google_meet_recording_list"],
  label: "List recordings",
  description: "List a Meet conference's recordings.",
  icon: "📼",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "none",
  outputShape: GOOGLE_MEET_RECORDING_LIST_OUTPUT,
  configSchema: [
    {
      "type": "text",
      "key": "conferenceRecordId",
      "label": "Conference record ID",
      "required": true,
      "description": "The id after the last slash of a conferenceRecords/{id} name (conference_record_list, or a trigger's conferenceRecord.name)."
    },
    {
      "type": "number",
      "key": "pageSize",
      "label": "Page size",
      "min": 1,
      "max": 100,
      "description": "How many recordings per page (Google's default 10, at most 100)."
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
    summarize(GOOGLE_MEET_RECORDING_LIST_META, config as Record<string, unknown>, "a conference's recordings"),
});
