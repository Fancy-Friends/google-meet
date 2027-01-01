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

import { test } from "node:test";
import assert from "node:assert/strict";

import { GOOGLE_MEET_KINDS } from "../src/index.js";

test("every kind carries the two connector fields, in the same order, with the same keys", () => {
  // Uniformity is the feature. An agent that has configured one connector has configured all of them.
  for (const kind of GOOGLE_MEET_KINDS) {
    const keys = (kind.configSchema ?? []).map((field) => field.key);
    assert.equal(keys[0], "connection", `${kind.name} does not lead with the connection field`);
    assert.equal(keys[1], "mode", `${kind.name} does not follow with the mode field`);
    assert.equal(new Set(keys).size, keys.length, `${kind.name} has a duplicate config key`);
  }
});

test("every kind declares what it emits", () => {
  // An undeclared shape means an author types a path into the next node and hopes; a wrong path resolves to null at run time and the run stays green.
  for (const kind of GOOGLE_MEET_KINDS) {
    assert.ok((kind.outputShape ?? []).length > 0, `${kind.name} declares no outputShape`);
  }
});

test("the registry names are exactly what the manifest says", () => {
  assert.deepEqual(GOOGLE_MEET_KINDS.map((kind) => kind.name), [
    "@particle-academy/google_meet_conference_record_get",
    "@particle-academy/google_meet_conference_record_list",
    "@particle-academy/google_meet_participant_get",
    "@particle-academy/google_meet_participant_list",
    "@particle-academy/google_meet_participant_session_list",
    "@particle-academy/google_meet_recording_get",
    "@particle-academy/google_meet_recording_list",
    "@particle-academy/google_meet_smart_note_get",
    "@particle-academy/google_meet_smart_note_list",
    "@particle-academy/google_meet_space_create",
    "@particle-academy/google_meet_space_end_conference",
    "@particle-academy/google_meet_space_get",
    "@particle-academy/google_meet_space_update",
    "@particle-academy/google_meet_transcript_entry_list",
    "@particle-academy/google_meet_transcript_get",
    "@particle-academy/google_meet_transcript_list"
  ]);
});
