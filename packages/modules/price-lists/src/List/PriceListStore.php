<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\PriceLists\List;

use Frootbox\Core\Language\Languages;
use Frootbox\Core\Revision\Revisions;
use Frootbox\Core\Revision\RevisionStatus;
use Frootbox\Database\EntityNotFoundException;

/**
 * Reads the drafts and published versions of price lists from revisions
 * (decision 0368). There is no table of price lists.
 */
final readonly class PriceListStore
{
    public const string TYPE = 'frootbox/price-lists/list';

    public function __construct(
        private Revisions $revisions,
        private Languages $languages,
    ) {}

    public function draft(string $id): ?PriceListData
    {
        $revision = $this->revisions->draft(self::TYPE, $id);

        return null === $revision ? null : $this->load($revision->data);
    }

    public function published(string $id): ?PriceListData
    {
        $revision = $this->revisions->published(self::TYPE, $id);

        return null === $revision ? null : $this->load($revision->data);
    }

    /**
     * The draft, else the published version.
     *
     * @throws EntityNotFoundException
     */
    public function current(string $id): PriceListData
    {
        return $this->draft($id) ?? $this->published($id) ?? throw EntityNotFoundException::for(self::TYPE, $id);
    }

    /**
     * @throws EntityNotFoundException
     */
    public function details(string $id): PriceListDetails
    {
        $draft = $this->revisions->draft(self::TYPE, $id);
        $published = $this->revisions->published(self::TYPE, $id);

        if (null === $draft && null === $published) {
            throw EntityNotFoundException::for(self::TYPE, $id);
        }

        return new PriceListDetails(
            $id,
            match (true) {
                null === $published => PriceListStatus::Draft,
                null === $draft => PriceListStatus::Published,
                default => PriceListStatus::Changed,
            },
            $published?->version,
            null === $draft ? null : $this->load($draft->data),
            null === $published ? null : $this->load($published->data),
        );
    }

    /**
     * The ids of all price lists with a draft or a published version.
     *
     * @return list<string>
     */
    public function ids(): array
    {
        $ids = [];

        foreach ($this->revisions->fetch(['where' => ['type' => self::TYPE, 'status' => [RevisionStatus::Draft->value, RevisionStatus::Published->value]], 'order' => 'id']) as $revision) {
            $ids[$revision->entityId] = true;
        }

        return array_keys($ids);
    }

    /**
     * The texts in the order of the languages, the same on every database.
     *
     * @param array<mixed> $data
     */
    private function load(array $data): PriceListData
    {
        $list = PriceListData::fromArray($data);
        $languages = $this->languages;

        return $list->with(
            Texts::sorted($languages, $list->translations),
            sections: array_map(static fn(Section $section): Section => $section->with(
                Texts::sorted($languages, $section->translations),
                array_map(static fn(Item $item): Item => $item->with(Texts::sorted($languages, $item->translations)), $section->items),
            ), $list->sections),
        );
    }
}
