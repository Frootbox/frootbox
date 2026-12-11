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
 * A product that is a voucher keeps the values to choose from (decision
 * 0406).
 */
final class Version20261223150000 extends Migration
{
    public function getDescription(): string
    {
        return 'Adds frootbox_shop_products.voucher';
    }

    public function up(Schema $schema): void
    {
        $this->alterTable('frootbox_shop_products', function (Blueprint $table): void {
            $table->json('voucher')->nullable();
        });
    }

    public function down(Schema $schema): void
    {
        $this->alterTable('frootbox_shop_products', function (Blueprint $table): void {
            $table->dropColumn('voucher');
        });
    }
}
