<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\Shop\Catalog;

use Frootbox\Database\Repository;

/**
 * @extends Repository<Link>
 */
final class Links extends Repository
{
    public const string TABLE = 'frootbox_shop_links';

    public function find(string $kind, string $externalId): ?Link
    {
        return $this->fetchOne(['where' => ['kind' => $kind, 'externalId' => $externalId]]);
    }

    /**
     * @return array<string, Link> by external id
     */
    public function all(string $kind): array
    {
        $links = [];

        foreach ($this->fetch(['where' => ['kind' => $kind]]) as $link) {
            $links[$link->externalId] = $link;
        }

        return $links;
    }

    /**
     * The link of an own category, e.g. for its description.
     */
    public function ofCategory(string $localId): ?Link
    {
        return $this->fetchOne(['where' => ['kind' => Link::CATEGORY, 'localId' => $localId]]);
    }

    /**
     * Keeps which local id stands for an external one; returns whether
     * something changed.
     *
     * @param array<mixed>|null $description of a category as rich text
     */
    public function put(string $kind, string $externalId, string $localId, ?string $version = null, ?array $description = null): bool
    {
        $link = $this->find($kind, $externalId);

        if (null === $link) {
            $this->insert(['kind' => $kind, 'externalId' => $externalId, 'localId' => $localId, 'version' => $version, 'description' => $description]);

            return true;
        }

        if ($link->localId === $localId && $link->version === $version && $link->description === $description) {
            return false;
        }

        $this->update($link->id, ['localId' => $localId, 'version' => $version, 'description' => $description]);

        return true;
    }

    protected function table(): string
    {
        return self::TABLE;
    }

    protected function entity(): string
    {
        return Link::class;
    }
}
