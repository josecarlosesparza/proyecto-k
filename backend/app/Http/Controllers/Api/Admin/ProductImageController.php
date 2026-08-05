<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreProductImagesRequest;
use App\Models\Product;
use App\Models\ProductImage;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Throwable;

class ProductImageController extends Controller
{
    public function index(Product $product): JsonResponse
    {
        $images = $product
            ->images()
            ->orderByDesc('is_primary')
            ->orderBy('sort_order')
            ->get();

        return response()->json([
            'images' => $images,
        ]);
    }

    public function store(
        StoreProductImagesRequest $request,
        Product $product
    ): JsonResponse {
        $storedPaths = [];

        try {
            $images = DB::transaction(function () use (
                $request,
                $product,
                &$storedPaths
            ) {
                $validated = $request->validated();

                $uploadedImages = $request->file(
                    'images',
                    []
                );

                $primaryImageIndex = array_key_exists(
                    'primary_image_index',
                    $validated
                )
                    ? (int) $validated['primary_image_index']
                    : null;

                if (
                    $primaryImageIndex !== null &&
                    $primaryImageIndex >= count($uploadedImages)
                ) {
                    abort(
                        422,
                        'La imagen principal seleccionada no es válida.'
                    );
                }

                $currentMaximumOrder = (int) (
                    $product
                        ->images()
                        ->max('sort_order') ?? -1
                );

                $productHasPrimaryImage = $product
                    ->images()
                    ->where('is_primary', true)
                    ->exists();

                $createdImages = collect();

                foreach (
                    $uploadedImages as $index => $uploadedImage
                ) {
                    $path = $uploadedImage->store(
                        'products',
                        'public'
                    );

                    $storedPaths[] = $path;

                    $mustBePrimary =
                        $primaryImageIndex !== null
                            ? $index === $primaryImageIndex
                            : !$productHasPrimaryImage &&
                                $createdImages->isEmpty();

                    if ($mustBePrimary) {
                        $product->images()->update([
                            'is_primary' => false,
                        ]);
                    }

                    $createdImage = $product
                        ->images()
                        ->create([
                            'path' => $path,
                            'alt_text' => $product->name,
                            'sort_order' =>
                                $currentMaximumOrder +
                                $index +
                                1,
                            'is_primary' => $mustBePrimary,
                        ]);

                    if ($mustBePrimary) {
                        $productHasPrimaryImage = true;
                    }

                    $createdImages->push($createdImage);
                }

                return $createdImages;
            });

            return response()->json([
                'message' => 'Imágenes agregadas correctamente.',
                'images' => $images,
            ], 201);
        } catch (Throwable $exception) {
            foreach ($storedPaths as $path) {
                Storage::disk('public')->delete($path);
            }

            report($exception);

            return response()->json([
                'message' =>
                    'No fue posible agregar las imágenes.',
            ], 500);
        }
    }

    public function setPrimary(
        ProductImage $image
    ): JsonResponse {
        DB::transaction(function () use ($image) {
            ProductImage::query()
                ->where('product_id', $image->product_id)
                ->update([
                    'is_primary' => false,
                ]);

            $image->update([
                'is_primary' => true,
            ]);
        });

        return response()->json([
            'message' =>
                'Imagen principal actualizada correctamente.',
            'image' => $image->fresh(),
        ]);
    }

    public function destroy(
        ProductImage $image
    ): JsonResponse {
        $productId = $image->product_id;
        $imagePath = $image->path;
        $wasPrimary = $image->is_primary;

        DB::transaction(function () use (
            $image,
            $productId,
            $wasPrimary
        ) {
            $image->delete();

            if ($wasPrimary) {
                $nextImage = ProductImage::query()
                    ->where('product_id', $productId)
                    ->orderBy('sort_order')
                    ->first();

                $nextImage?->update([
                    'is_primary' => true,
                ]);
            }
        });

        Storage::disk('public')->delete($imagePath);

        return response()->json([
            'message' => 'Imagen eliminada correctamente.',
        ]);
    }
}