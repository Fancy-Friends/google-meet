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
 * Change a Meet space's access, moderation, or automatic recording,
 * transcription and smart notes.
 *
 * PATCH /spaces/{spaceId} —
 * https://developers.google.com/workspace/meet/api/reference/rest/v2/spaces/patch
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

export const SPACE_UPDATE_OPERATION = "space_update";

export type SpaceUpdateOptions = {
  /** The node's resolved config. Keys: spaceId, space. */
  config: Record<string, unknown>;
  credentials?: Record<string, string | undefined>;
  mode?: RequestedMode;
  connectionId?: string | null;
  input?: unknown;
  attempts?: number;
  /** Override the transport. The only way to exercise this without a network. */
  transport?: Transport;
};

export async function googleMeetSpaceUpdate(options: SpaceUpdateOptions): Promise<ConnectorResult> {
  const config = options.config ?? {};

  if (config.spaceId === undefined || config.spaceId === null || config.spaceId === "") {
    throw new Error(`space_update: "spaceId" is required (Space ID).`);
  }

  if (config.space === undefined || config.space === null || config.space === "") {
    throw new Error(`space_update: "space" is required (Changes).`);
  }
  if (typeof config.space === "string" && config.space !== "") {
    try {
      JSON.parse(config.space);
    } catch (error) {
      throw new Error(`space_update: "space" must be JSON: ${(error as Error).message}`);
    }
  }
  if (config.space !== undefined && config.space !== null && config.space !== "") {
    const parsed: unknown = typeof config.space === "string" ? JSON.parse(config.space) : config.space;
    if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("space_update: \"space\" must be a JSON object — its keys become the request body.");
    }
  }

  return callConnector(GOOGLE_MEET, {
    operation: SPACE_UPDATE_OPERATION,
    config,
    input: options.input,
    ...(options.credentials === undefined ? {} : { credentials: options.credentials }),
    ...(options.mode === undefined ? {} : { mode: options.mode }),
    ...(options.connectionId === undefined ? {} : { connectionId: options.connectionId }),
    ...(options.attempts === undefined ? {} : { attempts: options.attempts }),
    ...(options.transport === undefined ? {} : { transport: options.transport }),
    request: {
      method: "PATCH",
      path: `/spaces/${encodeURIComponent(String(config.spaceId))}`,
      json: {
        ...(config.space !== undefined && config.space !== null && config.space !== "" ? ((typeof config.space === "string" ? JSON.parse(config.space) : config.space) as Record<string, unknown>) : {}),
      },
    },
  });
}
