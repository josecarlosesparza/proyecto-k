<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use App\Http\Requests\Admin\StoreProductRequest;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Throwable;
use Illuminate\Support\Facades\Storage;
use App\Http\Requests\Admin\UpdateProductRequest;

class ProductController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $products = Product::query()
            ->with([
                'brand:id,name',
                'category:id,name',
                'variants:id,product_id,price,stock,is_active',
                'images:id,product_id,path,is_primary,sort_order',
            ])
            ->latest()
            ->paginate(10);

        $products->getCollection()->transform(function (Product $product) {
            $totalStock = $product->variants->sum('stock');

            $prices = $product->variants
                ->pluck('price')
                ->filter()
                ->map(fn ($price) => (float) $price);

            $primaryImage = $product->images
                ->firstWhere('is_primary', true)
                ?? $product->images->sortBy('sort_order')->first();

            return [
                'id' => $product->id,
                'name' => $product->name,
                'slug' => $product->slug,
                'description' => $product->description,
                'is_active' => (bool) $product->is_active,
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

                'variants_count' => $product->variants->count(),
                'total_stock' => $totalStock,

                'minimum_price' => $prices->isNotEmpty()
                    ? $prices->min()
                    : null,

                'maximum_price' => $prices->isNotEmpty()
                    ? $prices->max()
                    : null,

                'primary_image' => $primaryImage
                    ? $primaryImage->path
                    : null,

                'created_at' => $product->created_at?->toISOString(),
                'updated_at' => $product->updated_at?->toISOString(),
            ];
        });

        return response()->json($products);
    }
    
    public function store(StoreProductRequest $request): JsonResponse
    {
        $storedImagePaths = [];

        try {
            $product = DB::transaction(function () use (
                $request,
                &$storedImagePaths
            ) {
                $validated = $request->validated();

                logger()->info('Archivos recibidos', [
                    'has_images' => $request->hasFile('images'),
                    'images_count' => count($request->file('images', [])),
                    'all_files' => array_keys($request->allFiles()),
                ]);

                $product = Product::create([
                    'category_id' => $validated['category_id'],
                    'brand_id' => $validated['brand_id'],
                    'name' => $validated['name'],
                    'slug' => $this->generateUniqueSlug($validated['name']),
                    'description' => $validated['description'] ?? null,
                    'is_active' => $validated['is_active'],
                    'is_featured' => $validated['is_featured'],
                ]);

                $product->variants()->createMany(
                    collect($validated['variants'])
                        ->map(function (array $variant) {
                            return [
                                'sku' => $variant['sku'],
                                'size' => $variant['size'],
                                'color' => $variant['color'],
                                'price' => $variant['price'],
                                'stock' => $variant['stock'],
                                'is_active' => $variant['is_active'],
                            ];
                        })
                        ->all()
                );

                $images = $request->file('images', []);
                $primaryImageIndex = (int) (
                    $validated['primary_image_index'] ?? 0
                );

                foreach ($images as $index => $image) {
                    $path = $image->store('products', 'public');

                    $storedImagePaths[] = $path;

                    $product->images()->create([
                        'path' => $path,
                        'alt_text' => $product->name,
                        'sort_order' => $index,
                        'is_primary' => $index === $primaryImageIndex,
                    ]);
                }

                return $product->load([
                    'brand:id,name',
                    'category:id,name',
                    'variants',
                    'images',
                ]);
            });

            return response()->json([
                'message' => 'Producto registrado correctamente.',
                'product' => $product,
            ], 201);
        } catch (Throwable $exception) {
            foreach ($storedImagePaths as $path) {
                Storage::disk('public')->delete($path);
            }

            report($exception);

            return response()->json([
                'message' => 'No fue posible registrar el producto.',
                'error' => $exception->getMessage(),
                'file' => $exception->getFile(),
                'line' => $exception->getLine(),
            ], 500);
        }
    }

    private function generateUniqueSlug(
        string $name,
        ?int $ignoreProductId = null
    ): string {
        $baseSlug = Str::slug($name);
        $slug = $baseSlug;
        $counter = 1;

        while (
            Product::query()
                ->where('slug', $slug)
                ->when(
                    $ignoreProductId,
                    fn ($query) => $query->where(
                        'id',
                        '!=',
                        $ignoreProductId
                    )
                )
                ->exists()
        ) {
            $slug = "{$baseSlug}-{$counter}";
            $counter++;
        }

        return $slug;
    }

    public function update(
        UpdateProductRequest $request,
        Product $product
    ): JsonResponse {
        $validated = $request->validated();

        DB::transaction(function () use ($product, $validated) {
            if (
                array_key_exists('name', $validated) &&
                $validated['name'] !== $product->name
            ) {
                $validated['slug'] = $this->generateUniqueSlug(
                    $validated['name'],
                    $product->id
                );
            }

            $product->update($validated);
        });

        return response()->json([
            'message' => 'Producto actualizado correctamente.',
            'product' => $product->fresh()->load([
                'brand:id,name',
                'category:id,name',
                'variants',
                'images',
            ]),
        ]);
    }

    public function destroy(Product $product): JsonResponse
    {
        DB::transaction(function () use ($product) {

            foreach ($product->images as $image) {

                Storage::disk('public')->delete($image->path);

            }

            $product->delete();

        });

        return response()->json([
            'message' => 'Producto eliminado correctamente.',
        ]);
    }

    public function show(Product $product): JsonResponse
    {
        $product->load([
            'brand',
            'category',
            'variants',
            'images',
        ]);

        return response()->json([
            'product' => $product,
        ]);
    }
}