<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PublicProductController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $products = Product::query()
            ->where('is_active', true)
            ->with([
                'brand:id,name',
                'category:id,name',
                'variants' => function ($query) {
                    $query
                        ->where('is_active', true)
                        ->select([
                            'id',
                            'product_id',
                            'price',
                            'stock',
                            'is_active',
                        ]);
                },
                'images' => function ($query) {
                    $query
                        ->where('is_primary', true)
                        ->select([
                            'id',
                            'product_id',
                            'path',
                            'alt_text',
                            'is_primary',
                            'sort_order',
                        ]);
                },
            ])
            ->latest()
            ->paginate(12);

        $products->getCollection()->transform(function (Product $product) {
            $activeVariants = $product->variants;

            $prices = $activeVariants
                ->pluck('price')
                ->filter()
                ->map(fn ($price) => (float) $price);

            $totalStock = $activeVariants->sum('stock');

            $primaryImage = $product->images->first();

            return [
                'id' => $product->id,
                'name' => $product->name,
                'slug' => $product->slug,
                'description' => $product->description,
                'is_featured' => (bool) $product->is_featured,

                'brand' => $product->brand
                    ? [
                        'id' => $product->brand->id,
                        'name' => $product->brand->name,
                    ]
                    : null,

                'category' => $product->category
                    ? [
                        'id' => $product->category->id,
                        'name' => $product->category->name,
                    ]
                    : null,

                'minimum_price' => $prices->isNotEmpty()
                    ? $prices->min()
                    : null,

                'maximum_price' => $prices->isNotEmpty()
                    ? $prices->max()
                    : null,

                'total_stock' => $totalStock,

                'primary_image' => $primaryImage
                    ? $primaryImage->path
                    : null,
            ];
        });

        return response()->json($products);
    }

    public function show(string $slug): JsonResponse
    {
        $product = Product::query()
            ->where('slug', $slug)
            ->where('is_active', true)
            ->with([
                'brand:id,name',
                'category:id,name',

                'variants' => function ($query) {
                    $query
                        ->where('is_active', true)
                        ->orderBy('price');
                },

                'images' => function ($query) {
                    $query
                        ->orderByDesc('is_primary')
                        ->orderBy('sort_order');
                },
            ])
            ->firstOrFail();

        return response()->json([
            'product' => [
                'id' => $product->id,
                'name' => $product->name,
                'slug' => $product->slug,
                'description' => $product->description,
                'is_featured' => (bool) $product->is_featured,

                'brand' => $product->brand
                    ? [
                        'id' => $product->brand->id,
                        'name' => $product->brand->name,
                    ]
                    : null,

                'category' => $product->category
                    ? [
                        'id' => $product->category->id,
                        'name' => $product->category->name,
                    ]
                    : null,

                'images' => $product->images->map(function ($image) {
                    return [
                        'id' => $image->id,
                        'path' => $image->path,
                        'alt_text' => $image->alt_text,
                        'sort_order' => $image->sort_order,
                        'is_primary' => (bool) $image->is_primary,
                    ];
                })->values(),

                'variants' => $product->variants->map(function ($variant) {
                    return [
                        'id' => $variant->id,
                        'sku' => $variant->sku,
                        'size' => $variant->size,
                        'color' => $variant->color,
                        'price' => (float) $variant->price,
                        'stock' => (int) $variant->stock,
                        'is_active' => (bool) $variant->is_active,
                    ];
                })->values(),
            ],
        ]);
    }
}