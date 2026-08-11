<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use App\Models\ProductVariant;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PublicProductController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Product::query()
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
                            'sku',
                            'size',
                            'color',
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
            ->withMin(
                [
                    'variants as minimum_active_price' =>
                        function ($query) {
                            $query->where(
                                'is_active',
                                true
                            );
                        },
                ],
                'price'
            );

        /*
        |--------------------------------------------------------------------------
        | Búsqueda
        |--------------------------------------------------------------------------
        */

        if ($request->filled('search')) {
            $search = trim(
                (string) $request->input('search')
            );

            $query->where(function (Builder $query) use ($search) {
                $query
                    ->where(
                        'name',
                        'like',
                        "%{$search}%"
                    )
                    ->orWhere(
                        'description',
                        'like',
                        "%{$search}%"
                    )
                    ->orWhereHas(
                        'brand',
                        function (Builder $brandQuery) use ($search) {
                            $brandQuery->where(
                                'name',
                                'like',
                                "%{$search}%"
                            );
                        }
                    )
                    ->orWhereHas(
                        'category',
                        function (Builder $categoryQuery) use ($search) {
                            $categoryQuery->where(
                                'name',
                                'like',
                                "%{$search}%"
                            );
                        }
                    );
            });
        }

        /*
        |--------------------------------------------------------------------------
        | Marca
        |--------------------------------------------------------------------------
        */

        if ($request->filled('brand_id')) {
            $query->where(
                'brand_id',
                (int) $request->input('brand_id')
            );
        }

        /*
        |--------------------------------------------------------------------------
        | Categoría
        |--------------------------------------------------------------------------
        */

        if ($request->filled('category_id')) {
            $query->where(
                'category_id',
                (int) $request->input('category_id')
            );
        }

        /*
        |--------------------------------------------------------------------------
        | Talla
        |--------------------------------------------------------------------------
        */

        if ($request->filled('size')) {
            $size = trim(
                (string) $request->input('size')
            );

            $query->whereHas(
                'variants',
                function (Builder $variantQuery) use ($size) {
                    $variantQuery
                        ->where('is_active', true)
                        ->where('size', $size);
                }
            );
        }

        /*
        |--------------------------------------------------------------------------
        | Color
        |--------------------------------------------------------------------------
        */

        if ($request->filled('color')) {
            $color = trim(
                (string) $request->input('color')
            );

            $query->whereHas(
                'variants',
                function (Builder $variantQuery) use ($color) {
                    $variantQuery
                        ->where('is_active', true)
                        ->where('color', $color);
                }
            );
        }

        /*
        |--------------------------------------------------------------------------
        | Precio mínimo
        |--------------------------------------------------------------------------
        */

        if ($request->filled('min_price')) {
            $minimumPrice = (float) $request->input(
                'min_price'
            );

            $query->whereHas(
                'variants',
                function (Builder $variantQuery) use ($minimumPrice) {
                    $variantQuery
                        ->where('is_active', true)
                        ->where(
                            'price',
                            '>=',
                            $minimumPrice
                        );
                }
            );
        }

        /*
        |--------------------------------------------------------------------------
        | Precio máximo
        |--------------------------------------------------------------------------
        */

        if ($request->filled('max_price')) {
            $maximumPrice = (float) $request->input(
                'max_price'
            );

            $query->whereHas(
                'variants',
                function (Builder $variantQuery) use ($maximumPrice) {
                    $variantQuery
                        ->where('is_active', true)
                        ->where(
                            'price',
                            '<=',
                            $maximumPrice
                        );
                }
            );
        }

        /*
        |--------------------------------------------------------------------------
        | Ordenamiento
        |--------------------------------------------------------------------------
        */

        $sort = $request->input(
            'sort',
            'newest'
        );

        switch ($sort) {
            case 'name_asc':
                $query->orderBy('name');
                break;

            case 'name_desc':
                $query->orderByDesc('name');
                break;

            case 'price_asc':
                $query
                    ->orderByRaw(
                        'minimum_active_price IS NULL'
                    )
                    ->orderBy('minimum_active_price');
                break;

            case 'price_desc':
                $query
                    ->orderByRaw(
                        'minimum_active_price IS NULL'
                    )
                    ->orderByDesc('minimum_active_price');
                break;

            default:
                $query->latest();
                break;
        }

        /*
        |--------------------------------------------------------------------------
        | Paginación
        |--------------------------------------------------------------------------
        */

        $products = $query
            ->paginate(12)
            ->withQueryString();

        /*
        |--------------------------------------------------------------------------
        | Formato de respuesta
        |--------------------------------------------------------------------------
        */

        $products
            ->getCollection()
            ->transform(
                function (Product $product) {
                    $activeVariants =
                        $product->variants;

                    $prices = $activeVariants
                        ->pluck('price')
                        ->filter(
                            fn ($price) =>
                                $price !== null
                        )
                        ->map(
                            fn ($price) =>
                                (float) $price
                        );

                    $totalStock =
                        $activeVariants->sum(
                            'stock'
                        );

                    $primaryImage =
                        $product->images->first();

                    return [
                        'id' => $product->id,

                        'name' =>
                            $product->name,

                        'slug' =>
                            $product->slug,

                        'description' =>
                            $product->description,

                        'is_featured' =>
                            (bool) $product
                                ->is_featured,

                        'brand' =>
                            $product->brand
                                ? [
                                    'id' =>
                                        $product
                                            ->brand
                                            ->id,

                                    'name' =>
                                        $product
                                            ->brand
                                            ->name,
                                ]
                                : null,

                        'category' =>
                            $product->category
                                ? [
                                    'id' =>
                                        $product
                                            ->category
                                            ->id,

                                    'name' =>
                                        $product
                                            ->category
                                            ->name,
                                ]
                                : null,

                        'minimum_price' =>
                            $prices->isNotEmpty()
                                ? $prices->min()
                                : null,

                        'maximum_price' =>
                            $prices->isNotEmpty()
                                ? $prices->max()
                                : null,

                        'total_stock' =>
                            (int) $totalStock,

                        'primary_image' =>
                            $primaryImage
                                ? $primaryImage->path
                                : null,
                    ];
                }
            );

        return response()->json(
            $products
        );
    }

    public function filters(): JsonResponse
    {
        $brands = Brand::query()
            ->whereHas(
                'products',
                function (Builder $query) {
                    $query->where(
                        'is_active',
                        true
                    );
                }
            )
            ->orderBy('name')
            ->get([
                'id',
                'name',
            ]);

        $categories = Category::query()
            ->whereHas(
                'products',
                function (Builder $query) {
                    $query->where(
                        'is_active',
                        true
                    );
                }
            )
            ->orderBy('name')
            ->get([
                'id',
                'name',
            ]);

        $sizes = ProductVariant::query()
            ->where('is_active', true)
            ->whereHas(
                'product',
                function (Builder $query) {
                    $query->where(
                        'is_active',
                        true
                    );
                }
            )
            ->whereNotNull('size')
            ->where('size', '!=', '')
            ->distinct()
            ->orderBy('size')
            ->pluck('size')
            ->values();

        $colors = ProductVariant::query()
            ->where('is_active', true)
            ->whereHas(
                'product',
                function (Builder $query) {
                    $query->where(
                        'is_active',
                        true
                    );
                }
            )
            ->whereNotNull('color')
            ->where('color', '!=', '')
            ->distinct()
            ->orderBy('color')
            ->pluck('color')
            ->values();

        return response()->json([
            'brands' => $brands,
            'categories' => $categories,
            'sizes' => $sizes,
            'colors' => $colors,
        ]);
    }

    public function show(
        string $slug
    ): JsonResponse {
        $product = Product::query()
            ->where('slug', $slug)
            ->where('is_active', true)
            ->with([
                'brand:id,name',
                'category:id,name',

                'variants' => function ($query) {
                    $query
                        ->where(
                            'is_active',
                            true
                        )
                        ->orderBy('price');
                },

                'images' => function ($query) {
                    $query
                        ->orderByDesc(
                            'is_primary'
                        )
                        ->orderBy(
                            'sort_order'
                        );
                },
            ])
            ->firstOrFail();

        return response()->json([
            'product' => [
                'id' =>
                    $product->id,

                'name' =>
                    $product->name,

                'slug' =>
                    $product->slug,

                'description' =>
                    $product->description,

                'is_featured' =>
                    (bool) $product
                        ->is_featured,

                'brand' =>
                    $product->brand
                        ? [
                            'id' =>
                                $product
                                    ->brand
                                    ->id,

                            'name' =>
                                $product
                                    ->brand
                                    ->name,
                        ]
                        : null,

                'category' =>
                    $product->category
                        ? [
                            'id' =>
                                $product
                                    ->category
                                    ->id,

                            'name' =>
                                $product
                                    ->category
                                    ->name,
                        ]
                        : null,

                'images' =>
                    $product
                        ->images
                        ->map(
                            function ($image) {
                                return [
                                    'id' =>
                                        $image->id,

                                    'path' =>
                                        $image->path,

                                    'alt_text' =>
                                        $image
                                            ->alt_text,

                                    'sort_order' =>
                                        $image
                                            ->sort_order,

                                    'is_primary' =>
                                        (bool) $image
                                            ->is_primary,
                                ];
                            }
                        )
                        ->values(),

                'variants' =>
                    $product
                        ->variants
                        ->map(
                            function ($variant) {
                                return [
                                    'id' =>
                                        $variant->id,

                                    'sku' =>
                                        $variant->sku,

                                    'size' =>
                                        $variant->size,

                                    'color' =>
                                        $variant->color,

                                    'price' =>
                                        (float) $variant
                                            ->price,

                                    'stock' =>
                                        (int) $variant
                                            ->stock,

                                    'is_active' =>
                                        (bool) $variant
                                            ->is_active,
                                ];
                            }
                        )
                        ->values(),
            ],
        ]);
    }
}