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

                foreach (explode("\n", $text) as $number => $line) {
                    if ($number > 0) {
                        $content[] = ['type' => 'hardBreak'];
                    }

                    if ('' !== $line) {
                        $content[] = array_replace($child, ['text' => $line]);
                    }
                }

                continue;
            }

            $new = $this->node($child);
            $changed = $changed || $new !== $child;

            if (null !== $new) {
                $content[] = $new;
            }
        }

        if (!$changed) {
            return $node;
        }

        $content = self::breaks($content);

        if ([] === $content && \in_array($node['type'] ?? null, self::BLOCKS, true)) {
            return null;
        }

        $node['content'] = $content;

        return $node;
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
