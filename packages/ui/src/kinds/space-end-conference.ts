/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/space-end-conference.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/space-end-conference.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- google_meet
 */

/**
 * End conference — End the conference running in a Meet space this app
 * created, for everyone.
 *
 * https://developers.google.com/workspace/meet/api/reference/rest/v2/spaces/endActiveConference
 */

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { defineConnectorKind, summarize, type OutputField } from "@particle-academy/fancy-flow/connectors";
import { googleMeetMeta } from "../service.js";

export const GOOGLE_MEET_SPACE_END_CONFERENCE_KIND = "@particle-academy/google_meet_space_end_conference";
export const GOOGLE_MEET_SPACE_END_CONFERENCE_OPERATION = "space_end_conference";

export const GOOGLE_MEET_SPACE_END_CONFERENCE_META = googleMeetMeta("action", "end a Meet conference", "https://developers.google.com/workspace/meet/api/reference/rest/v2/spaces/endActiveConference");

/**
 * What this node emits — the "ingredients" a downstream node can reference.
 *
 * fancy-flow reads `outputShape` off the kind and offers it in the variable
 * picker, so declaring it is the whole of the work: an author configuring the
 * next node picks `{{ $json.data.id }}` off a list instead of typing a path
 * and hoping.
 */
export const GOOGLE_MEET_SPACE_END_CONFERENCE_OUTPUT: OutputField[] = [
  {
    "path": "mode",
    "type": "string",
    "description": "Which estate this ran against. Google answers an empty object."
  }
];

export const googleMeetSpaceEndConferenceKind: NodeKindDefinition = defineConnectorKind(GOOGLE_MEET_SPACE_END_CONFERENCE_META, {
  name: GOOGLE_MEET_SPACE_END_CONFERENCE_KIND,
  aliases: ["google_meet_space_end_conference"],
  label: "End conference",
  description: "End the conference running in a Meet space this app created, for everyone.",
  icon: "⏹️",
  inputs: [{ id: "in" }],
  outputs: [{ id: "out" }],
  sideEffects: "idempotent",
  outputShape: GOOGLE_MEET_SPACE_END_CONFERENCE_OUTPUT,
  configSchema: [
    {
      "type": "text",
      "key": "spaceId",
      "label": "Space ID",
      "required": true,
      "description": "The id after spaces/ in the space's name."
    }
  ],
  defaultConfig: {
    "mode": "auto"
  },
  renderBody: ({ config }) =>
    summarize(GOOGLE_MEET_SPACE_END_CONFERENCE_META, config as Record<string, unknown>, "end a Meet conference"),
});
