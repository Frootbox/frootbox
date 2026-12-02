<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\MigrateFrootbox1\Tests;

use Frootbox\MigrateFrootbox1\Import\Replacements;
use Frootbox\MigrateFrootbox1\Mapping\Mapping;
use Frootbox\MigrateFrootbox1\Mapping\MappingException;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;

#[CoversClass(Replacements::class)]
#[CoversClass(Mapping::class)]
final class ReplacementsTest extends TestCase
{
    public function testChangesOnlyTheNamedPartsOfTextsAndLinks(): void
    {
        $replace = new Replacements(['Old Street 1' => 'New Street 2', 'tel:0123' => 'tel:0456', '0123 4' => '0456 7']);

        self::assertSame(
            ['address' => 'Example Ltd, New Street 2', 'link' => ['url' => 'tel:0456', 'text' => 'Call 0456 7'], 'count' => 3],
            $replace->fields(['address' => 'Example Ltd, Old Street 1', 'link' => ['url' => 'tel:0123', 'text' => 'Call 0123 4'], 'count' => 3]),
        );
    }

    public function testBreaksLinesInRichTextAndDropsWhatBecameEmpty(): void
    {
        $text = static fn(string $text, array $more = []): array => ['type' => 'text', 'text' => $text] + $more;
        $break = ['type' => 'hardBreak'];
        $doc = ['type' => 'doc', 'content' => [
            ['type' => 'paragraph', 'content' => [$text('Example oHG'), $break, $text('Old Street 1')]],
            ['type' => 'paragraph', 'content' => [$text('Register: 123')]],
            ['type' => 'paragraph', 'content' => [$text('Represented by:', ['marks' => [['type' => 'bold']]]), $break, $text('Jane Doe'), $break, $text('John Doe')]],
            ['type' => 'paragraph', 'content' => [$text('Untouched'), $break, $break, $text('stays')]],
        ]];

        $new = new Replacements(['Example oHG' => "Example\nJohn Doe", 'Old Street 1' => 'New Street 2', 'Register: 123' => '', 'Represented by:' => '', 'Jane Doe' => '', 'John Doe' => ''])->apply($doc);

        self::assertSame(['type' => 'doc', 'content' => [
            ['type' => 'paragraph', 'content' => [$text('Example'), $break, $text('John Doe'), $break, $text('New Street 2')]],
            ['type' => 'paragraph', 'content' => [$text('Untouched'), $break, $break, $text('stays')]],
        ]], $new, 'A new text is not changed again, a paragraph without change keeps its breaks.');
    }

    public function testTheMappingNamesThemForAllBlocksAndForOne(): void
    {
        $mapping = Mapping::fromArray([
            'languages' => ['de-DE' => 'de'],
            'replace' => ['Old Street 1' => 'New Street 2'],
            'blocks' => ['Text' => ['block' => 'acme/site/Text', 'replace' => ['Jane Doe' => '']]],
        ]);

        self::assertSame(['Old Street 1' => 'New Street 2'], $mapping->replace);
        self::assertSame(['Jane Doe' => ''], $mapping->blocks['Text']?->replace);

        $this->expectException(MappingException::class);
        Mapping::fromArray(['languages' => ['de-DE' => 'de'], 'replace' => ['Old Street 1' => ['New Street 2']]]);
    }
}
