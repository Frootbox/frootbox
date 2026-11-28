<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\Shop\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Frootbox\Database\Migration;
use Frootbox\Database\Schema\Blueprint;

/**
 * The description of a category of the provider as rich text, from text or
 * HTML (decision 0373).
 */
final class Version20261223140000 extends Migration
{
    public function getDescription(): string
    {
        return 'Adds frootbox_shop_links.description';
    }

    public function up(Schema $schema): void
    {
        $this->alterTable('frootbox_shop_links', function (Blueprint $table): void {
            $table->json('description')->nullable();
        });
    }

    public function down(Schema $schema): void
    {
        $this->alterTable('frootbox_shop_links', function (Blueprint $table): void {
            $table->dropColumn('description');
        });
    }
}
