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
 * Read one participant of a Meet conference.
 *
 * GET /conferenceRecords/{conferenceRecordId}/participants/{participantId} —
 * https://developers.google.com/workspace/meet/api/reference/rest/v2/conferenceRecords.participants/get
 *
 * Notice what is NOT here: no key, no base URL, no mode check, no retry loop,
 * no fake/real branch. This describes the request; callConnector resolves the
 * connection, picks the estate, and either calls Google Meet or calls the
 * faker.
 */

import {
  callConnector,
  type ConnectorResult,
  type RequestedMode,
  type Transport,
} from "@particle-academy/fancy-connector-core";
import { GOOGLE_MEET } from "../service.js";

export const PARTICIPANT_GET_OPERATION = "participant_get";

export type ParticipantGetOptions = {
  /** The node's resolved config. Keys: conferenceRecordId, participantId. */
  config: Record<string, unknown>;
  credentials?: Record<string, string | undefined>;
  mode?: RequestedMode;
  connectionId?: string | null;
  input?: unknown;
  attempts?: number;
  /** Override the transport. The only way to exercise this without a network. */
  transport?: Transport;
};

export async function googleMeetParticipantGet(options: ParticipantGetOptions): Promise<ConnectorResult> {
  const config = options.config ?? {};

  if (config.conferenceRecordId === undefined || config.conferenceRecordId === null || config.conferenceRecordId === "") {
    throw new Error(`participant_get: "conferenceRecordId" is required (Conference record ID).`);
  }

  if (config.participantId === undefined || config.participantId === null || config.participantId === "") {
    throw new Error(`participant_get: "participantId" is required (Participant ID).`);
  }

  return callConnector(GOOGLE_MEET, {
    operation: PARTICIPANT_GET_OPERATION,
    config,
    input: options.input,
    ...(options.credentials === undefined ? {} : { credentials: options.credentials }),
    ...(options.mode === undefined ? {} : { mode: options.mode }),
    ...(options.connectionId === undefined ? {} : { connectionId: options.connectionId }),
    ...(options.attempts === undefined ? {} : { attempts: options.attempts }),
    ...(options.transport === undefined ? {} : { transport: options.transport }),
    request: {
      method: "GET",
      path: `/conferenceRecords/${encodeURIComponent(String(config.conferenceRecordId))}/participants/${encodeURIComponent(String(config.participantId))}`,
      query: {},
    },
  });
}
