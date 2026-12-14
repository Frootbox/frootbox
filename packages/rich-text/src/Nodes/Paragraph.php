<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\RichText\Nodes;

use Frootbox\RichText\Attribute;
use Frootbox\RichText\Content;
use Frootbox\RichText\Html;
use Frootbox\RichText\NodeType;

/**
 * <p>, optionally in another direction ("dir"), aligned ("align": start,
 * center or end, as an inline style) and in one of the named
 * sizes of a design ("size"). The size is stored by name only; the
 * classes for the names are given here:
 *
 *     new Paragraph(['large' => 'text-size-large'])
 *     // {"type": "paragraph", "attrs": {"size": "large"}} → <p class="text-size-large">
 *
 * A name without a class is no error and gives a plain <p>, so a design
 * may drop a size without making stored text invalid.
 */
final readonly class Paragraph implements NodeType
{
    /** A name of a size: lower case with dashes. */
    public const string SIZE_PATTERN = '^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$';

    /** The same as a regular expression. */
    public const string SIZE = '/' . self::SIZE_PATTERN . '/';

    /**
     * @param array<string, string> $sizes Classes by name of a size
     */
    public function __construct(private array $sizes = []) {}

    public function name(): string
    {
        return 'paragraph';
    }

    public function isInline(): bool
    {
        return false;
    }

    public function content(): Content
    {
        return Content::inline();
    }

    public function attributes(): array
    {
        return ['dir' => Attribute::direction(), 'align' => Attribute::alignment(), 'size' => Attribute::text(maxLength: 40, pattern: self::SIZE)];
    }

    public function toHtml(array $attributes, string $content): string
    {
        $size = $attributes['size'] ?? null;

        return Html::element('p', $content, [
            'class' => \is_string($size) ? $this->sizes[$size] ?? null : null,
            'dir' => $attributes['dir'] ?? null,
            'style' => Attribute::alignmentStyle($attributes['align'] ?? null),
        ]);
    }

    public function toText(array $attributes, string $content): string
    {
        return $content . "\n";
    }
}
