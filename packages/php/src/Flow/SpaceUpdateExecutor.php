<?php

declare(strict_types=1);

namespace ParticleAcademy\GoogleMeet\Flow;

use FancyFlow\Attributes\FlowNode;
use FancyFlow\Contracts\NodeExecutor;
use FancyFlow\Runtime\ExecutionContext;
use FancyFlow\Runtime\Port;
use FancyFlow\Runtime\RunEvent;
use ParticleAcademy\Connectors\ConnectorClient;
use ParticleAcademy\GoogleMeet\Actions\SpaceUpdate;
use ParticleAcademy\GoogleMeet\GoogleMeet;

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
 * Update meeting space, run on a fancy-flow-php host.
 *
 * The PHP twin of `googleMeetSpaceUpdateExecutor` in
 * @particle-academy/google-meet-js: the same request, built from the node's
 * config by the same `Actions\SpaceUpdate` a host would call directly, and the
 * same value on `out` — the client's `{data, mode, connection}`.
 *
 * The client resolves the connection and the estate from the config. With
 * nothing configured that is FAKE, so a node dropped on a canvas runs against
 * the faker rather than Google Meet. To reach a real estate, pass a
 * `ConnectorClient` that knows the host's connections — or bind one in the
 * container, which resolves the constructor by type.
 */
#[FlowNode(
    name: '@particle-academy/google_meet_space_update',
    aliases: [
        'google_meet_space_update',
    ],
    category: 'io',
    label: 'Update meeting space',
    description: 'Change a Meet space\'s access, moderation, or automatic recording, transcription and smart notes.',
    icon: '⚙️',
    inputs: [
        [
            'id' => 'in',
        ],
    ],
    outputs: [
        [
            'id' => 'out',
        ],
    ],
    sideEffects: 'idempotent',
    outputShape: [
        [
            'path' => 'data.name',
            'type' => 'string',
            'description' => 'spaces/{id}.',
        ],
        [
            'path' => 'data.meetingUri',
            'type' => 'string',
            'description' => 'The join link.',
        ],
        [
            'path' => 'data.config.accessType',
            'type' => 'string',
            'description' => 'OPEN, TRUSTED or RESTRICTED.',
        ],
        [
            'path' => 'data.config.moderation',
            'type' => 'string',
            'description' => 'ON or OFF.',
        ],
        [
            'path' => 'data.config.artifactConfig.recordingConfig.autoRecordingGeneration',
            'type' => 'string',
            'description' => 'ON or OFF.',
        ],
        [
            'path' => 'data.config.artifactConfig.transcriptionConfig.autoTranscriptionGeneration',
            'type' => 'string',
            'description' => 'ON or OFF.',
        ],
        [
            'path' => 'data.config.artifactConfig.smartNotesConfig.autoSmartNotesGeneration',
            'type' => 'string',
            'description' => 'ON or OFF.',
        ],
        [
            'path' => 'mode',
            'type' => 'string',
            'description' => 'Which estate this ran against: fake, sandbox or live.',
        ],
    ],
)]
final class SpaceUpdateExecutor implements NodeExecutor
{
    public function __construct(private readonly ?ConnectorClient $client = null) {}

    public function execute(ExecutionContext $ctx): mixed
    {
        $config = $ctx->config();

        $result = ($this->client ?? new ConnectorClient)->call(
            GoogleMeet::descriptor(),
            SpaceUpdate::OPERATION,
            $config,
            [
                'method' => SpaceUpdate::METHOD,
                'path' => SpaceUpdate::path($config),
                'json' => SpaceUpdate::body($config),
            ],
            $ctx->input('in'),
        );

        $id = is_array($result->data) ? ($result->data['id'] ?? null) : null;
        $ctx->emit(RunEvent::log(
            'info',
            'google_meet space_update'.(is_scalar($id) ? ' '.$id : '').' ('.$result->mode->value.')',
            $ctx->node->id,
        ));

        return Port::only('out', $result->toArray());
    }
}
