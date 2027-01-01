/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/manifest.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/manifest.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- google_meet
 */

/**
 * Google Meet's node kinds for fancy-flow.
 *
 * Install this on every host. The TypeScript executors live in the js
 * package's `./flow` subpath; PHP and Python hosts run their own and need only
 * this.
 */

export * from "./service.js";
export * from "./kinds/conference-record-get.js";
export * from "./kinds/conference-record-list.js";
export * from "./kinds/participant-get.js";
export * from "./kinds/participant-list.js";
export * from "./kinds/participant-session-list.js";
export * from "./kinds/recording-get.js";
export * from "./kinds/recording-list.js";
export * from "./kinds/smart-note-get.js";
export * from "./kinds/smart-note-list.js";
export * from "./kinds/space-create.js";
export * from "./kinds/space-end-conference.js";
export * from "./kinds/space-get.js";
export * from "./kinds/space-update.js";
export * from "./kinds/transcript-entry-list.js";
export * from "./kinds/transcript-get.js";
export * from "./kinds/transcript-list.js";

import type { NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import { googleMeetConferenceRecordGetKind } from "./kinds/conference-record-get.js";
import { googleMeetConferenceRecordListKind } from "./kinds/conference-record-list.js";
import { googleMeetParticipantGetKind } from "./kinds/participant-get.js";
import { googleMeetParticipantListKind } from "./kinds/participant-list.js";
import { googleMeetParticipantSessionListKind } from "./kinds/participant-session-list.js";
import { googleMeetRecordingGetKind } from "./kinds/recording-get.js";
import { googleMeetRecordingListKind } from "./kinds/recording-list.js";
import { googleMeetSmartNoteGetKind } from "./kinds/smart-note-get.js";
import { googleMeetSmartNoteListKind } from "./kinds/smart-note-list.js";
import { googleMeetSpaceCreateKind } from "./kinds/space-create.js";
import { googleMeetSpaceEndConferenceKind } from "./kinds/space-end-conference.js";
import { googleMeetSpaceGetKind } from "./kinds/space-get.js";
import { googleMeetSpaceUpdateKind } from "./kinds/space-update.js";
import { googleMeetTranscriptEntryListKind } from "./kinds/transcript-entry-list.js";
import { googleMeetTranscriptGetKind } from "./kinds/transcript-get.js";
import { googleMeetTranscriptListKind } from "./kinds/transcript-list.js";

/** Every Google Meet kind, for a host that registers the lot. */
export const GOOGLE_MEET_KINDS: NodeKindDefinition[] = [
  googleMeetConferenceRecordGetKind,
  googleMeetConferenceRecordListKind,
  googleMeetParticipantGetKind,
  googleMeetParticipantListKind,
  googleMeetParticipantSessionListKind,
  googleMeetRecordingGetKind,
  googleMeetRecordingListKind,
  googleMeetSmartNoteGetKind,
  googleMeetSmartNoteListKind,
  googleMeetSpaceCreateKind,
  googleMeetSpaceEndConferenceKind,
  googleMeetSpaceGetKind,
  googleMeetSpaceUpdateKind,
  googleMeetTranscriptEntryListKind,
  googleMeetTranscriptGetKind,
  googleMeetTranscriptListKind,
];
