<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\MigrateFrootbox1\Import;

/**
 * Texts that changed since Frootbox 1, e.g. a new address, changed in
 * the fields of a block: in plain texts, links and the text of rich text.
 * Each place keeps what it had, only the named parts change. In rich
 * text "\n" in a new text becomes a line break, and a line or paragraph
 * left empty by a change goes away with its breaks.
 */
final readonly class Replacements
{
    private const array BLOCKS = ['paragraph', 'heading', 'listItem'];

    /**
     * @param array<string, string> $texts Old text → new text, "" removes it
     */
    public function __construct(private array $texts) {}

    /**
     * @param array<string, mixed> $fields
     *
     * @return array<string, mixed>
     */
    public function fields(array $fields): array
    {
        foreach ($fields as $name => $value) {
            $fields[$name] = $this->apply($value);
        }

        return $fields;
    }

    public function apply(mixed $value): mixed
    {
        if ([] === $this->texts) {
            return $value;
        }

        if (\is_string($value)) {
            return strtr($value, $this->texts);
        }

        if (!\is_array($value)) {
            return $value;
        }

        if ('doc' === ($value['type'] ?? null) && \is_array($value['content'] ?? null)) {
            return $this->node($value) ?? ['type' => 'doc', 'content' => []];
        }

        foreach ($value as $key => $entry) {
            $value[$key] = $this->apply($entry);
        }

        return $value;
    }

    /**
     * A node of rich text with its new content, or null when a change left
     * a paragraph, heading or list item empty.
     *
     * @param array<mixed> $node
     *
     * @return array<mixed>|null
     */
    private function node(array $node): ?array
    {
        if (!\is_array($node['content'] ?? null)) {
            return $node;
        }

        $lines = self::lines($node['content']);

        // Plain lines are changed together, so an old text may span them, e.g. "Old Street 1\n12345 Town".
        if (null !== $lines) {
            $text = strtr($lines, $this->texts);

            if ($text === $lines) {
                return $node;
            }

            return self::rebuilt($node, self::split($text, ['type' => 'text']));
        }

        $content = [];
        $changed = false;

        foreach ($node['content'] as $child) {
            if (!\is_array($child)) {
                $content[] = $child;

                continue;
            }

            if ('text' === ($child['type'] ?? null) && \is_string($child['text'] ?? null)) {
                $text = strtr($child['text'], $this->texts);

                if ($text === $child['text']) {
                    $content[] = $child;

                    continue;
                }

                $changed = true;
                array_push($content, ...self::split($text, $child));

                continue;
            }

            $new = $this->node($child);
            $changed = $changed || $new !== $child;

            if (null !== $new) {
                $content[] = $new;
            }
        }

        return $changed ? self::rebuilt($node, $content) : $node;
    }

    /**
     * The node with its changed content, null when nothing is left of a paragraph, heading or list item.
     *
     * @param array<mixed> $node
     * @param list<mixed>  $content
     *
     * @return array<mixed>|null
     */
    private static function rebuilt(array $node, array $content): ?array
    {
        $content = self::breaks($content);

        if ([] === $content && \in_array($node['type'] ?? null, self::BLOCKS, true)) {
            return null;
        }

        $node['content'] = $content;

        return $node;
    }

    /**
     * Text nodes like the given one for the lines of a text, with line breaks between them.
     *
     * @param array<mixed> $like
     *
     * @return list<array<mixed>>
     */
    private static function split(string $text, array $like): array
    {
        $nodes = [];

        foreach (explode("\n", $text) as $number => $line) {
            if ($number > 0) {
                $nodes[] = ['type' => 'hardBreak'];
            }

            if ('' !== $line) {
                $nodes[] = array_replace($like, ['text' => $line]);
            }
        }

        return $nodes;
    }

    /**
     * The text of content that has only text without marks and line
     * breaks, lines joined with "\n"; null for any other content.
     *
     * @param array<mixed> $content
     */
    private static function lines(array $content): ?string
    {
        $text = '';

        foreach ($content as $child) {
            $type = \is_array($child) ? ($child['type'] ?? null) : null;

            if ('hardBreak' === $type && 1 === \count($child)) {
                $text .= "\n";
            } elseif ('text' === $type && \is_string($child['text'] ?? null) && !str_contains($child['text'], "\n") && 2 === \count($child)) {
                $text .= $child['text'];
            } else {
                return null;
            }
        }

        return '' === $text ? null : $text;
    }

    /**
     * Line breaks without a line between them, at the start or the end go away.
     *
     * @param list<mixed> $content
     *
     * @return list<mixed>
     */
    private static function breaks(array $content): array
    {
        $kept = [];

        foreach ($content as $child) {
            $break = \is_array($child) && 'hardBreak' === ($child['type'] ?? null);
            $last = $kept[array_key_last($kept) ?? -1] ?? null;

            if ($break && (null === $last || (\is_array($last) && 'hardBreak' === ($last['type'] ?? null)))) {
                continue;
            }

            $kept[] = $child;
        }

        $last = $kept[array_key_last($kept) ?? -1] ?? null;

        if (\is_array($last) && 'hardBreak' === ($last['type'] ?? null)) {
            array_pop($kept);
        }

        return $kept;
    }
}
