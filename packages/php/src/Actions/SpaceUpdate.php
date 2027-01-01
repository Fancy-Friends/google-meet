<?php

declare(strict_types=1);

namespace ParticleAcademy\GoogleMeet\Actions;

use ParticleAcademy\GoogleMeet\GoogleMeet;
use ParticleAcademy\Connectors\ConnectorConfigException;

/*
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
 * This describes the request. The connector client resolves the connection,
 * picks the estate, and either calls Google Meet or calls the faker.
 */
final class SpaceUpdate
{
    public const OPERATION = 'space_update';
    public const METHOD = 'PATCH';
    public const PATH = '/spaces/{spaceId}';
    public const SIDE_EFFECTS = 'idempotent';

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
        if (($config['spaceId'] ?? null) === null || ($config['spaceId'] ?? null) === '') {
            throw new ConnectorConfigException('space_update: "spaceId" is required (Space ID).');
        }

        $space = $config['space'] ?? null;
        if ($space === null || $space === '') {
            throw new ConnectorConfigException('space_update: "space" is required (Changes).');
        }
        if (is_string($space) && $space !== '') {
            try {
                json_decode($space, false, 512, JSON_THROW_ON_ERROR);
            } catch (\JsonException $e) {
                throw new ConnectorConfigException(
                    'space_update: "space" must be JSON: '.$e->getMessage(),
                );
            }
        }
        if ($space !== null && $space !== '') {
            $spaceDecoded = is_string($space) ? json_decode($space, false, 512, JSON_THROW_ON_ERROR) : $space;
            if (! ($spaceDecoded instanceof \stdClass) && ! (is_array($spaceDecoded) && $spaceDecoded !== [] && ! array_is_list($spaceDecoded))) {
                throw new ConnectorConfigException('space_update: "space" must be a JSON object — its keys become the request body.');
            }
        }

        $body = [];

        $value = $config['space'] ?? null;
        if ($value !== null && $value !== '') {
            $record = is_string($value) ? json_decode($value, false, 512, JSON_THROW_ON_ERROR) : $value;
            foreach ((array) $record as $name => $item) {
                $body[$name] = $item;
            }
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
        return '/spaces/'.rawurlencode((string) ($config['spaceId'] ?? ''));
    }
}
