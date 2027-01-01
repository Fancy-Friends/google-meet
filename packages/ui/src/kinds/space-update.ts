/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/space-update.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/space-update.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- google_meet
 */

/**
 * Update meeting space — Change a Meet space's access, moderation, or
 * automatic recording, transcription and smart notes.
 *
 * https://developers.google.com/workspace/meet/api/reference/rest/v2/spaces/patch
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { googleMeetMeta } from "../service.js";

export const GOOGLE_MEET_SPACE_UPDATE_KIND = "@particle-academy/google_meet_space_update";
export const GOOGLE_MEET_SPACE_UPDATE_OPERATION = "space_update";

export const GOOGLE_MEET_SPACE_UPDATE_META = googleMeetMeta("action", "update a Meet space", "https://developers.google.com/workspace/meet/api/reference/rest/v2/spaces/patch");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const GOOGLE_MEET_SPACE_UPDATE_OUTPUT: OutputField[] = [
  {
    "path": "data.name",
    "type": "string",
    "description": "spaces/{id}."
  },
  {
    "path": "data.meetingUri",
    "type": "string",
    "description": "The join link."
  },
  {
    "path": "data.config.accessType",
    "type": "string",
    "description": "OPEN, TRUSTED or RESTRICTED."
  },
  {
    "path": "data.config.moderation",
    "type": "string",
    "description": "ON or OFF."
  },
  {
    "path": "data.config.artifactConfig.recordingConfig.autoRecordingGeneration",
    "type": "string",
    "description": "ON or OFF."
  },
  {
    "path": "data.config.artifactConfig.transcriptionConfig.autoTranscriptionGeneration",
    "type": "string",
    "description": "ON or OFF."
  },
  {
    "path": "data.config.artifactConfig.smartNotesConfig.autoSmartNotesGeneration",
    "type": "string",
    "description": "ON or OFF."
  },
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against: fake, sandbox or live."
  }
];

export const googleMeetSpaceUpdateKind: NodeKindDefinition = defineConnectorKind(GOOGLE_MEET_SPACE_UPDATE_META, {
  name: GOOGLE_MEET_SPACE_UPDATE_KIND,
  aliases: ["google_meet_space_update"],
  label: "Update meeting space",
  description: "Change a Meet space's access, moderation, or automatic recording, transcription and smart notes.",
  icon: "⚙️",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "idempotent",
  outputShape: GOOGLE_MEET_SPACE_UPDATE_OUTPUT,
  configSchema: [
    {
      "type": "text",
      "key": "spaceId",
      "label": "Space ID",
      "required": true,
      "description": "The id after spaces/ in a space's name, or its meeting code (abc-mnop-xyz)."
    },
    {
      "type": "json",
      "key": "space",
      "label": "Changes",
      "required": true,
      "description": "The fields to change, as a Space -- e.g. {\"config\": {\"artifactConfig\": {\"transcriptionConfig\": {\"autoTranscriptionGeneration\": \"ON\"}}}}. config.accessType is OPEN, TRUSTED or RESTRICTED; config.moderation ON or OFF; each artifactConfig switch ON or OFF."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(GOOGLE_MEET_SPACE_UPDATE_META, config as Record<string, unknown>, "update a Meet space"),
});
