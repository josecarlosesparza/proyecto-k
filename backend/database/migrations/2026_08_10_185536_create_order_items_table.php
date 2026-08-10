<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('order_items', function (Blueprint $table) {
            $table->id();

            $table
                ->foreignId('order_id')
                ->constrained()
                ->cascadeOnDelete();

            $table
                ->foreignId('product_variant_id')
                ->constrained('product_variants');

            $table->string('product_name', 150);
            $table->string('sku', 100);
            $table->string('size', 50);
            $table->string('color', 80);

            $table->decimal('unit_price', 12, 2);

            $table->unsignedInteger('quantity');

            $table->decimal('subtotal', 12, 2);

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('order_items');
    }
};