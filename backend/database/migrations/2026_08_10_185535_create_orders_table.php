<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();

            $table
                ->foreignId('user_id')
                ->constrained()
                ->cascadeOnDelete();

            $table->string('status', 30)
                ->default('pending');

            $table->decimal('subtotal', 12, 2);
            $table->decimal('shipping_cost', 12, 2)
                ->default(0);

            $table->decimal('total', 12, 2);

            $table->string('shipping_name', 150);
            $table->string('shipping_phone', 20);
            $table->string('shipping_address', 255);
            $table->string('shipping_city', 100);
            $table->string('shipping_state', 100);
            $table->string('shipping_postal_code', 20);

            $table->text('notes')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};