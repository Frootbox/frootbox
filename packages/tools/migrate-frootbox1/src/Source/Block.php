<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\MigrateFrootbox1\Source;

/**
 * A block in a block area of a page.
 */
final readonly class Block
{
    /**
     * @param array<string, mixed> $config
     */
    public function __construct(
        public int $id,
        /** The field of the area on the page, e.g. block-content. */
        public string $area,
        /** The block, e.g. TextMain or Teaser1. */
        public string $type,
        /** The class when it comes from a library, e.g. …\BlocksLibrary\Blocks\Teaser\Block. */
        public string $className,
        public ?int $orderId,
        public bool $visible,
        public array $config,
        public Content $content,
        /** The extension the template comes from, e.g. HerrUndFrauPixelExt/BlocksLibrary or Acme/Website. */
        public string $template = '',
    ) {}

    /**
     * The key of the block in the mapping (decision 0376): the template
     * decides its fields, so a template of a shared extension is named with
     * it, e.g. HerrUndFrauPixelExt/BlocksLibrary/Text; one of the website
     * keeps its name alone, e.g. Text.
     */
    public function key(): string
    {
        return $this->shared() ? $this->template . '/' . $this->type : $this->type;
    }

    /**
     * Whether the template comes from an extension shared by many websites.
     * Frootbox 1 names their vendors with "Ext" or "Lib" at the end, e.g.
     * HerrUndFrauPixelExt, PixelFabrikExt, PixelFabrikLib.
     */
    public function shared(): bool
    {
        return 1 === preg_match('#^[A-Za-z0-9]+(Ext|Lib)/[A-Za-z0-9]+$#', $this->template);
    }

    /**
     * The extension a library block comes from, e.g. HerrUndFrauPixelExt/BlocksLibrary.
     */
    public function library(): string
    {
        return 1 === preg_match('/^Frootbox\\\\Ext\\\\([^\\\\]+)\\\\([^\\\\]+)\\\\Blocks\\\\/', $this->className, $match) ? $match[1] . '/' . $match[2] : '';
    }

    /**
     * @return array<string, mixed>
     */
    public function variables(): array
    {
        return Row::map(Row::path($this->config, 'template', 'variables'));
    }
}
