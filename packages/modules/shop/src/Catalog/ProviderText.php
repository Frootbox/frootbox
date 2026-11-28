<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\Shop\Catalog;

use Frootbox\RichText\Html;
use Frootbox\RichText\HtmlReader;
use Frootbox\RichText\RichText;

/**
 * A text of the provider as rich text of the standard schema (decision
 * 0373). It may come as HTML, which is sanitised, or as plain text: an
 * empty line starts a paragraph, a single line break stays a break.
 */
final class ProviderText
{
    /**
     * @return array{type: 'doc', content: list<array<string, mixed>>}|null null for an empty text
     */
    public static function read(?string $text): ?array
    {
        $text = trim(str_replace(["\r\n", "\r"], "\n", $text ?? ''));

        if ('' === $text) {
            return null;
        }

        $document = new HtmlReader(static fn(): null => null)->read(self::isHtml($text) ? $text : self::paragraphs($text));

        return [] === $document['content'] ? null : $document;
    }

    /**
     * The rich text as HTML for the website.
     *
     * @param array<mixed>|null $document
     */
    public static function html(?array $document): string
    {
        return null === $document ? '' : RichText::standard()->toHtml($document);
    }

    /**
     * The rich text as plain text, at most $length characters, e.g. for
     * the description of a category of the core.
     *
     * @param array<mixed>|null $document
     */
    public static function plain(?array $document, int $length): string
    {
        $text = null === $document ? '' : RichText::standard()->toText($document);

        if (mb_strlen($text) <= $length) {
            return $text;
        }

        $cut = mb_substr($text, 0, $length - 1);
        $space = mb_strrpos($cut, ' ');

        return rtrim(false === $space || $space < $length / 2 ? $cut : mb_substr($cut, 0, $space)) . '…';
    }

    private static function isHtml(string $text): bool
    {
        return 1 === preg_match('~</?[a-z][a-z0-9]*(?:\s[^<>]*)?/?>~i', $text);
    }

    private static function paragraphs(string $text): string
    {
        $paragraphs = preg_split('/\n[ \t]*\n\s*/', $text);
        $paragraphs = false === $paragraphs ? [$text] : $paragraphs;

        return implode('', array_map(static fn(string $paragraph): string => '<p>' . str_replace("\n", '<br>', Html::escape(trim($paragraph))) . '</p>', $paragraphs));
    }
}
