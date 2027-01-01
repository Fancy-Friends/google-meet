/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/ + triggers/ by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/ + triggers/ (or weaver's template/) and regenerate:
 *
 *     npm run provider -- google_meet
 */

/**
 * Google Meet's node kinds with their TypeScript executors attached — for
 * hosts that EXECUTE on TS.
 *
 * The authoring surface in @particle-academy/google-meet-ui carries no
 * executor: the editor is React on every host, so a PHP or Python project
 * installs the ui package and never this one.
 */

import type { NodeExecutor, NodeKindDefinition } from "@particle-academy/fancy-flow/engine";
import {
  idempotencyKeyFor,
  NO_IDEMPOTENCY_KEY_WARNING,
  resolveConnection,
  triggerEvent,
  type RequestedMode,
} from "@particle-academy/fancy-connector-core";
import { GOOGLE_MEET } from "./service.js";

import {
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
} from "@particle-academy/google-meet-ui";

import { googleMeetConferenceRecordGet } from "./actions/conference-record-get.js";
import { googleMeetConferenceRecordList } from "./actions/conference-record-list.js";
import { googleMeetParticipantGet } from "./actions/participant-get.js";
import { googleMeetParticipantList } from "./actions/participant-list.js";
import { googleMeetParticipantSessionList } from "./actions/participant-session-list.js";
import { googleMeetRecordingGet } from "./actions/recording-get.js";
import { googleMeetRecordingList } from "./actions/recording-list.js";
import { googleMeetSmartNoteGet } from "./actions/smart-note-get.js";
import { googleMeetSmartNoteList } from "./actions/smart-note-list.js";
import { googleMeetSpaceCreate } from "./actions/space-create.js";
import { googleMeetSpaceEndConference } from "./actions/space-end-conference.js";
import { googleMeetSpaceGet } from "./actions/space-get.js";
import { googleMeetSpaceUpdate } from "./actions/space-update.js";
import { googleMeetTranscriptEntryList } from "./actions/transcript-entry-list.js";
import { googleMeetTranscriptGet } from "./actions/transcript-get.js";
import { googleMeetTranscriptList } from "./actions/transcript-list.js";

export const googleMeetConferenceRecordGetExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await googleMeetConferenceRecordGet({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `google_meet conference_record_get ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const googleMeetConferenceRecordListExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await googleMeetConferenceRecordList({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `google_meet conference_record_list ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const googleMeetParticipantGetExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await googleMeetParticipantGet({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `google_meet participant_get ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const googleMeetParticipantListExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await googleMeetParticipantList({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `google_meet participant_list ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const googleMeetParticipantSessionListExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await googleMeetParticipantSessionList({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `google_meet participant_session_list ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const googleMeetRecordingGetExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await googleMeetRecordingGet({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `google_meet recording_get ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const googleMeetRecordingListExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await googleMeetRecordingList({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `google_meet recording_list ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const googleMeetSmartNoteGetExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await googleMeetSmartNoteGet({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `google_meet smart_note_get ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const googleMeetSmartNoteListExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await googleMeetSmartNoteList({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `google_meet smart_note_list ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const googleMeetSpaceCreateExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await googleMeetSpaceCreate({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `google_meet space_create ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const googleMeetSpaceEndConferenceExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await googleMeetSpaceEndConference({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `google_meet space_end_conference ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const googleMeetSpaceGetExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await googleMeetSpaceGet({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `google_meet space_get ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const googleMeetSpaceUpdateExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await googleMeetSpaceUpdate({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `google_meet space_update ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const googleMeetTranscriptEntryListExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await googleMeetTranscriptEntryList({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `google_meet transcript_entry_list ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const googleMeetTranscriptGetExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await googleMeetTranscriptGet({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `google_meet transcript_get ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

export const googleMeetTranscriptListExecutor: NodeExecutor = async (ctx) => {
  const config = ((ctx.node.data as { config?: Record<string, unknown> })?.config ?? {});

  const result = await googleMeetTranscriptList({
    config,
    input: ctx.inputs?.in,
  });

  ctx.emit({
    type: "log",
    level: "info",
    nodeId: ctx.node.id,
    message: `google_meet transcript_list ${(result.data as { id?: string })?.id} (${result.mode})`,
  });

  return { __port: "out", value: result };
};

/** The kinds a TypeScript host registers. */
export const GOOGLE_MEET_RUNNABLE_KINDS: NodeKindDefinition[] = [
  { ...googleMeetConferenceRecordGetKind, executor: googleMeetConferenceRecordGetExecutor },
  { ...googleMeetConferenceRecordListKind, executor: googleMeetConferenceRecordListExecutor },
  { ...googleMeetParticipantGetKind, executor: googleMeetParticipantGetExecutor },
  { ...googleMeetParticipantListKind, executor: googleMeetParticipantListExecutor },
  { ...googleMeetParticipantSessionListKind, executor: googleMeetParticipantSessionListExecutor },
  { ...googleMeetRecordingGetKind, executor: googleMeetRecordingGetExecutor },
  { ...googleMeetRecordingListKind, executor: googleMeetRecordingListExecutor },
  { ...googleMeetSmartNoteGetKind, executor: googleMeetSmartNoteGetExecutor },
  { ...googleMeetSmartNoteListKind, executor: googleMeetSmartNoteListExecutor },
  { ...googleMeetSpaceCreateKind, executor: googleMeetSpaceCreateExecutor },
  { ...googleMeetSpaceEndConferenceKind, executor: googleMeetSpaceEndConferenceExecutor },
  { ...googleMeetSpaceGetKind, executor: googleMeetSpaceGetExecutor },
  { ...googleMeetSpaceUpdateKind, executor: googleMeetSpaceUpdateExecutor },
  { ...googleMeetTranscriptEntryListKind, executor: googleMeetTranscriptEntryListExecutor },
  { ...googleMeetTranscriptGetKind, executor: googleMeetTranscriptGetExecutor },
  { ...googleMeetTranscriptListKind, executor: googleMeetTranscriptListExecutor },
];
