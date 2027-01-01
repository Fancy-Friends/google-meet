<?php

declare(strict_types=1);

namespace ParticleAcademy\GoogleMeet\Flow;

use FancyFlow\Attributes\FlowNode;
use FancyFlow\Contracts\NodeExecutor;
use FancyFlow\Runtime\ExecutionContext;
use FancyFlow\Runtime\Port;
use FancyFlow\Runtime\RunEvent;
use ParticleAcademy\Connectors\ConnectorClient;
use ParticleAcademy\GoogleMeet\Actions\RecordingGet;
use ParticleAcademy\GoogleMeet\GoogleMeet;

/*
 * GENERATED FILE — do not edit.
 *
 * Emitted from provider/actions/recording-get.json by weaver's generator.
 * A hand-edit here is destroyed by the next protocol sync, which is worse than
 * being rejected, because it works until it silently does not. Fix
 * provider/actions/recording-get.json (or weaver's template/) and regenerate:
 *
 *     npm run provider -- google_meet
 */
/**
 * Get recording, run on a fancy-flow-php host.
 *
 * The PHP twin of `googleMeetRecordingGetExecutor` in
 * @particle-academy/google-meet-js: the same request, built from the node's
 * config by the same `Actions\RecordingGet` a host would call directly, and
 * the same value on `out` — the client's `{data, mode, connection}`.
 *
 * The client resolves the connection and the estate from the config. With
 * nothing configured that is FAKE, so a node dropped on a canvas runs against
 * the faker rather than Google Meet. To reach a real estate, pass a
 * `ConnectorClient` that knows the host's connections — or bind one in the
 * container, which resolves the constructor by type.
 */
#[FlowNode(
    name: '@particle-academy/google_meet_recording_get',
    aliases: [
        'google_meet_recording_get',
    ],
    category: 'io',
    label: 'Get recording',
    description: 'Read one recording of a Meet conference, and where its file is.',
    icon: '📼',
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
    sideEffects: 'none',
    outputShape: [
        [
            'path' => 'data.name',
            'type' => 'string',
            'description' => 'conferenceRecords/{id}/recordings/{id}.',
        ],
        [
            'path' => 'data.state',
            'type' => 'string',
            'description' => 'STARTED while it is being made, ENDED when the meeting is over but the file is not ready, FILE_GENERATED when it is.',
        ],
        [
            'path' => 'data.startTime',
            'type' => 'string',
            'description' => 'RFC 3339.',
        ],
        [
            'path' => 'data.endTime',
            'type' => 'string',
            'description' => 'RFC 3339.',
        ],
        [
            'path' => 'data.driveDestination.file',
            'type' => 'string',
            'description' => 'The Drive file id of the MP4. Downloading it needs Drive\'s restricted scope, which this connector does not ask for.',
        ],
        [
            'path' => 'data.driveDestination.exportUri',
            'type' => 'string',
            'description' => 'A link a person can open in Drive.',
        ],
        [
            'path' => 'mode',
            'type' => 'string',
            'description' => 'Which estate this ran against: fake, sandbox or live.',
        ],
    ],
)]
final class RecordingGetExecutor implements NodeExecutor
{
    public function __construct(private readonly ?ConnectorClient $client = null) {}

    public function execute(ExecutionContext $ctx): mixed
    {
        $config = $ctx->config();

        $result = ($this->client ?? new ConnectorClient)->call(
            GoogleMeet::descriptor(),
            RecordingGet::OPERATION,
            $config,
            [
                'method' => RecordingGet::METHOD,
                'path' => RecordingGet::path($config),
                'query' => RecordingGet::body($config),
            ],
            $ctx->input('in'),
        );

        $id = is_array($result->data) ? ($result->data['id'] ?? null) : null;
        $ctx->emit(RunEvent::log(
            'info',
            'google_meet recording_get'.(is_scalar($id) ? ' '.$id : '').' ('.$result->mode->value.')',
            $ctx->node->id,
        ));

        return Port::only('out', $result->toArray());
    }
}
