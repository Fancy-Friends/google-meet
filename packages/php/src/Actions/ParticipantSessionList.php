<?php

declare(strict_types=1);

namespace ParticleAcademy\GoogleMeet\Actions;

use ParticleAcademy\GoogleMeet\GoogleMeet;
use ParticleAcademy\Connectors\ConnectorConfigException;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/participant-session-list.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/participant-session-list.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- google_meet
 */
/**
 * List each time one participant joined and left a Meet conference.
 *
 * GET
 * /conferenceRecords/{conferenceRecordId}/participants/{participantId}/participantSessions
 * —
 * https://developers.google.com/workspace/meet/api/reference/rest/v2/conferenceRecords.participants.participantSessions/list
 *
 * This describes the request. The connector client resolves the connection,
 * picks the estate, and either calls Google Meet or calls the faker.
 */
final class ParticipantSessionList
{
    public const OPERATION = 'participant_session_list';
    public const METHOD = 'GET';
    public const PATH = '/conferenceRecords/{conferenceRecordId}/participants/{participantId}/participantSessions';
    public const SIDE_EFFECTS = 'none';

    /**
     * Build the JSON body for one call.
     *
     * Validation fails loudly and specifically here, rather than three frames
     * later as an "invalid request" from Google Meet.
     *
     * @param array<string,mixed> $config
     * An EMPTY body is `{}`, not `[]` — and PHP cannot tell those apart, because
     * both are `array()` and `json_encode` picks the list. So an empty one is
     * returned as an object. TypeScript and Python have no such ambiguity, which
     * is why this is a difference only the byte-parity suite can see.
     *
     * @return array<string,mixed>|\stdClass
     */
    public static function body(array $config): array|\stdClass
    {
        if (($config['conferenceRecordId'] ?? null) === null || ($config['conferenceRecordId'] ?? null) === '') {
            throw new ConnectorConfigException('participant_session_list: "conferenceRecordId" is required (Conference record ID).');
        }

        if (($config['participantId'] ?? null) === null || ($config['participantId'] ?? null) === '') {
            throw new ConnectorConfigException('participant_session_list: "participantId" is required (Participant ID).');
        }

        $pageSize = $config['pageSize'] ?? null;
        if (($pageSize !== null && $pageSize !== '') && ! (is_numeric($pageSize) && (float) $pageSize === floor((float) $pageSize))) {
            throw new ConnectorConfigException(
                'participant_session_list: "pageSize" must be a integer, got '.json_encode($pageSize).'.'
            );
        }

        $body = [];

        $value = $config['filter'] ?? null;
        if ($value !== null && $value !== '') {
            $body['filter'] = (string) $value;
        }

        $value = $config['pageSize'] ?? null;
        if ($value !== null && $value !== '') {
            $body['pageSize'] = (int) $value;
        }

        $value = $config['pageToken'] ?? null;
        if ($value !== null && $value !== '') {
            $body['pageToken'] = (string) $value;
        }

        $body = $body === [] ? new \stdClass() : $body;
        return $body;
    }

    /**
     * The request path, with each config value URL-ENCODED into it.
     *
     * `PATH` above is the TEMPLATE, which is what the descriptor advertises;
     * this is what a caller sends. A value interpolated raw changes which URL
     * is called — a range like `Sheet1!A:B` or a sheet named `Q1/Q2` — and the
     * provider answers 404 about the document rather than about the encoding.
     *
     * @param array<string,mixed> $config
     */
    public static function path(array $config): string
    {
        return '/conferenceRecords/'.rawurlencode((string) ($config['conferenceRecordId'] ?? '')).'/participants/'.rawurlencode((string) ($config['participantId'] ?? '')).'/participantSessions';
    }
}
