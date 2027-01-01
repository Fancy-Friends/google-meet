/**
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/ by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/ (or weaver's template/) and regenerate:
 *
 *     npm run provider -- google_meet
 */

/**
 * What Google Meet actually receives.
 *
 * Every assertion below is about the request rather than the response, and
 * none of it touches the network: the transport is a stub that records what it
 * was handed.
 */

import { test } from "node:test";
import assert from "node:assert/strict";
import type { PreparedRequest } from "@particle-academy/fancy-connector-core";

import { googleMeetConferenceRecordGet } from "../src/actions/conference-record-get.js";
import { googleMeetConferenceRecordList } from "../src/actions/conference-record-list.js";
import { googleMeetParticipantGet } from "../src/actions/participant-get.js";
import { googleMeetParticipantList } from "../src/actions/participant-list.js";
import { googleMeetParticipantSessionList } from "../src/actions/participant-session-list.js";
import { googleMeetRecordingGet } from "../src/actions/recording-get.js";
import { googleMeetRecordingList } from "../src/actions/recording-list.js";
import { googleMeetSmartNoteGet } from "../src/actions/smart-note-get.js";
import { googleMeetSmartNoteList } from "../src/actions/smart-note-list.js";
import { googleMeetSpaceCreate } from "../src/actions/space-create.js";
import { googleMeetSpaceEndConference } from "../src/actions/space-end-conference.js";
import { googleMeetSpaceGet } from "../src/actions/space-get.js";
import { googleMeetSpaceUpdate } from "../src/actions/space-update.js";
import { googleMeetTranscriptEntryList } from "../src/actions/transcript-entry-list.js";
import { googleMeetTranscriptGet } from "../src/actions/transcript-get.js";
import { googleMeetTranscriptList } from "../src/actions/transcript-list.js";

/** Capture the prepared request instead of sending it. */
function capture() {
  const seen: PreparedRequest[] = [];

  return {
    seen,
    transport: async (request: PreparedRequest) => {
      seen.push(request);

      return { status: 200, body: JSON.stringify({ id: "captured" }), headers: {} };
    },
  };
}

const CREDENTIALS = {
  "clientId": "test_clientId",
  "clientSecret": "test_clientSecret",
  "accessToken": "test_accessToken",
  "refreshToken": "test_refreshToken"
};

test("conference_record_get sends GET /conferenceRecords/{conferenceRecordId}", async () => {
  const { seen, transport } = capture();

  await googleMeetConferenceRecordGet({
    config: {
      "conferenceRecordId": "example-conferenceRecordId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/conferenceRecords/example-conferenceRecordId"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("conference_record_list sends GET /conferenceRecords", async () => {
  const { seen, transport } = capture();

  await googleMeetConferenceRecordList({
    config: {
      "filter": "example-filter",
      "pageSize": 100,
      "pageToken": "example-pageToken"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/conferenceRecords"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {
      "filter": "example-filter",
      "pageSize": "100",
      "pageToken": "example-pageToken"
    },
  );
});

test("participant_get sends GET /conferenceRecords/{conferenceRecordId}/participants/{participantId}", async () => {
  const { seen, transport } = capture();

  await googleMeetParticipantGet({
    config: {
      "conferenceRecordId": "example-conferenceRecordId",
      "participantId": "example-participantId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/conferenceRecords/example-conferenceRecordId/participants/example-participantId"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("participant_list sends GET /conferenceRecords/{conferenceRecordId}/participants", async () => {
  const { seen, transport } = capture();

  await googleMeetParticipantList({
    config: {
      "conferenceRecordId": "example-conferenceRecordId",
      "pageToken": "example-pageToken"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/conferenceRecords/example-conferenceRecordId/participants"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {
      "pageToken": "example-pageToken"
    },
  );
});

test("participant_session_list sends GET /conferenceRecords/{conferenceRecordId}/participants/{participantId}/participantSessions", async () => {
  const { seen, transport } = capture();

  await googleMeetParticipantSessionList({
    config: {
      "conferenceRecordId": "example-conferenceRecordId",
      "participantId": "example-participantId",
      "filter": "example-filter",
      "pageSize": 1000,
      "pageToken": "example-pageToken"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/conferenceRecords/example-conferenceRecordId/participants/example-participantId/participantSessions"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {
      "filter": "example-filter",
      "pageSize": "1000",
      "pageToken": "example-pageToken"
    },
  );
});

test("recording_get sends GET /conferenceRecords/{conferenceRecordId}/recordings/{recordingId}", async () => {
  const { seen, transport } = capture();

  await googleMeetRecordingGet({
    config: {
      "conferenceRecordId": "example-conferenceRecordId",
      "recordingId": "example-recordingId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/conferenceRecords/example-conferenceRecordId/recordings/example-recordingId"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("recording_list sends GET /conferenceRecords/{conferenceRecordId}/recordings", async () => {
  const { seen, transport } = capture();

  await googleMeetRecordingList({
    config: {
      "conferenceRecordId": "example-conferenceRecordId",
      "pageSize": 1000,
      "pageToken": "example-pageToken"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/conferenceRecords/example-conferenceRecordId/recordings"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {
      "pageSize": "1000",
      "pageToken": "example-pageToken"
    },
  );
});

test("smart_note_get sends GET /conferenceRecords/{conferenceRecordId}/smartNotes/{smartNoteId}", async () => {
  const { seen, transport } = capture();

  await googleMeetSmartNoteGet({
    config: {
      "conferenceRecordId": "example-conferenceRecordId",
      "smartNoteId": "example-smartNoteId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/conferenceRecords/example-conferenceRecordId/smartNotes/example-smartNoteId"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("smart_note_list sends GET /conferenceRecords/{conferenceRecordId}/smartNotes", async () => {
  const { seen, transport } = capture();

  await googleMeetSmartNoteList({
    config: {
      "conferenceRecordId": "example-conferenceRecordId",
      "pageSize": 1000,
      "pageToken": "example-pageToken"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/conferenceRecords/example-conferenceRecordId/smartNotes"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {
      "pageSize": "1000",
      "pageToken": "example-pageToken"
    },
  );
});

test("space_create sends POST /spaces", async () => {
  const { seen, transport } = capture();

  await googleMeetSpaceCreate({
    config: {
      "accessType": "OPEN",
      "entryPointAccess": "ALL"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "POST");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/spaces"), seen[0]!.url);

  assert.deepEqual(JSON.parse(String(seen[0]!.body ?? "{}")), {
    "config": {
      "accessType": "OPEN",
      "entryPointAccess": "ALL"
    }
  });
});

test("space_end_conference sends POST /spaces/{spaceId}:endActiveConference", async () => {
  const { seen, transport } = capture();

  await googleMeetSpaceEndConference({
    config: {
      "spaceId": "example-spaceId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "POST");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/spaces/example-spaceId:endActiveConference"), seen[0]!.url);

  assert.deepEqual(JSON.parse(String(seen[0]!.body ?? "{}")), {});
});

test("space_get sends GET /spaces/{spaceId}", async () => {
  const { seen, transport } = capture();

  await googleMeetSpaceGet({
    config: {
      "spaceId": "example-spaceId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/spaces/example-spaceId"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("space_update sends PATCH /spaces/{spaceId}", async () => {
  const { seen, transport } = capture();

  await googleMeetSpaceUpdate({
    config: {
      "spaceId": "example-spaceId",
      "space": "{\"Name\":\"Acme\",\"NumberOfEmployees\":40,\"IsActive__c\":true,\"Address__c\":{\"City\":\"Oslo\"}}"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "PATCH");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/spaces/example-spaceId"), seen[0]!.url);

  assert.deepEqual(JSON.parse(String(seen[0]!.body ?? "{}")), {
    "Name": "Acme",
    "NumberOfEmployees": 40,
    "IsActive__c": true,
    "Address__c": {
      "City": "Oslo"
    }
  });
});

test("transcript_entry_list sends GET /conferenceRecords/{conferenceRecordId}/transcripts/{transcriptId}/entries", async () => {
  const { seen, transport } = capture();

  await googleMeetTranscriptEntryList({
    config: {
      "conferenceRecordId": "example-conferenceRecordId",
      "transcriptId": "example-transcriptId",
      "pageToken": "example-pageToken"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/conferenceRecords/example-conferenceRecordId/transcripts/example-transcriptId/entries"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {
      "pageToken": "example-pageToken"
    },
  );
});

test("transcript_get sends GET /conferenceRecords/{conferenceRecordId}/transcripts/{transcriptId}", async () => {
  const { seen, transport } = capture();

  await googleMeetTranscriptGet({
    config: {
      "conferenceRecordId": "example-conferenceRecordId",
      "transcriptId": "example-transcriptId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/conferenceRecords/example-conferenceRecordId/transcripts/example-transcriptId"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("transcript_list sends GET /conferenceRecords/{conferenceRecordId}/transcripts", async () => {
  const { seen, transport } = capture();

  await googleMeetTranscriptList({
    config: {
      "conferenceRecordId": "example-conferenceRecordId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen.length, 1);
  assert.equal(seen[0]!.method, "GET");
  assert.ok(new URL(seen[0]!.url).pathname.endsWith("/conferenceRecords/example-conferenceRecordId/transcripts"), seen[0]!.url);

  assert.deepEqual(
    Object.fromEntries(new URL(seen[0]!.url).searchParams),
    {},
  );
});

test("the credential is placed the way the provider wants it", async () => {
  const { seen, transport } = capture();

  await googleMeetConferenceRecordGet({
    config: {
      "conferenceRecordId": "example-conferenceRecordId"
    },
    credentials: CREDENTIALS,
    mode: "live",
    transport,
  });

  assert.equal(seen[0]!.headers.Authorization, "Bearer test_accessToken");
});

test("a missing required field is refused BEFORE anything is sent", async () => {
  // Nothing was attempted, so there is nothing to classify — and the message names
  // the field, rather than letting the provider answer three frames later with
  // "invalid request".
  const { seen, transport } = capture();

  await assert.rejects(
    googleMeetConferenceRecordGet({
      config: {},
      credentials: CREDENTIALS,
      mode: "live",
      transport,
    }),
    new RegExp("conferenceRecordId"),
  );

  assert.equal(seen.length, 0, "the request must not have been sent");
});
