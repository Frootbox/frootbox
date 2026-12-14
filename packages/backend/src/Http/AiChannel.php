<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\Backend\Http;

use Frootbox\Core\Action\Channel;
use Frootbox\Core\Action\Context;
use Psr\Http\Message\ServerRequestInterface;

/**
 * Actions and queries the assistant runs in the backend carry the header
 * "Frootbox-Channel: ai" and stand in the log on the channel "ai"
 * (decision 0432). The header only turns "web" into "ai", nothing else.
 */
final class AiChannel
{
    public const string HEADER = 'Frootbox-Channel';

    public static function of(ServerRequestInterface $request, Context $context): Context
    {
        if (Channel::Web !== $context->channel || Channel::Ai->value !== strtolower(trim($request->getHeaderLine(self::HEADER)))) {
            return $context;
        }

        return new Context($context->actor, Channel::Ai, $context->tokenId, $context->address, $context->previewLinkId, $context->device);
    }
}
