<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreProductVariantRequest;
use App\Http\Requests\Admin\UpdateProductVariantRequest;
use App\Models\Product;
use App\Models\ProductVariant;
use Illuminate\Http\JsonResponse;

class ProductVariantController extends Controller
{
    public function index(Product $product): JsonResponse
    {
        $variants = $product
            ->variants()
            ->orderBy('id')
            ->get();

        return response()->json([
            'variants' => $variants,
        ]);
    }

    public function store(
        StoreProductVariantRequest $request,
        Product $product
    ): JsonResponse {
        $variant = $product
            ->variants()
            ->create($request->validated());

        return response()->json([
            'message' => 'Variante creada correctamente.',
            'variant' => $variant,
        ], 201);
    }

    public function update(
        UpdateProductVariantRequest $request,
        ProductVariant $variant
    ): JsonResponse {
        $variant->update($request->validated());

        return response()->json([
            'message' => 'Variante actualizada correctamente.',
            'variant' => $variant->fresh(),
        ]);
    }

    public function destroy(ProductVariant $variant): JsonResponse
    {
        $variant->delete();

        return response()->json([
            'message' => 'Variante eliminada correctamente.',
        ]);
    }
}