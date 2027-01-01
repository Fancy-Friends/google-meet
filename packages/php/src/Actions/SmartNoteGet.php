<?php

declare(strict_types=1);

namespace ParticleAcademy\GoogleMeet\Actions;

use ParticleAcademy\GoogleMeet\GoogleMeet;
use ParticleAcademy\Connectors\ConnectorConfigException;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/smart-note-get.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/smart-note-get.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- google_meet
 */
/**
 * Read one smart note of a Meet conference, and where its file is.
 *
 * GET /conferenceRecords/{conferenceRecordId}/smartNotes/{smartNoteId} —
 * https://developers.google.com/workspace/meet/api/reference/rest/v2/conferenceRecords.smartNotes/get
 *
 * This describes the request. The connector client resolves the connection,
 * picks the estate, and either calls Google Meet or calls the faker.
 */
final class SmartNoteGet
{
    public const OPERATION = 'smart_note_get';
    public const METHOD = 'GET';
    public const PATH = '/conferenceRecords/{conferenceRecordId}/smartNotes/{smartNoteId}';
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
            throw new ConnectorConfigException('smart_note_get: "conferenceRecordId" is required (Conference record ID).');
        }

        if (($config['smartNoteId'] ?? null) === null || ($config['smartNoteId'] ?? null) === '') {
            throw new ConnectorConfigException('smart_note_get: "smartNoteId" is required (Smart note ID).');
        }

        $body = [];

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
        return '/conferenceRecords/'.rawurlencode((string) ($config['conferenceRecordId'] ?? '')).'/smartNotes/'.rawurlencode((string) ($config['smartNoteId'] ?? ''));
    }
}
