<?php

use App\Http\Controllers\Api\Admin\ProductController;
use App\Http\Controllers\AuthController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\Admin\CatalogOptionController;
use App\Http\Controllers\Api\Admin\ProductVariantController;
use App\Http\Controllers\Api\Admin\ProductImageController;
use App\Http\Controllers\Api\PublicProductController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\Admin\AdminOrderController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::get(
    '/products',
    [PublicProductController::class, 'index']
);
Route::get(
    '/products/{slug}',
    [PublicProductController::class, 'show']
);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::post(
        '/orders',
        [OrderController::class, 'store']
    );
    Route::get(
        '/orders',
        [OrderController::class, 'index']
    );

    Route::get(
        '/orders/{order}',
        [OrderController::class, 'show']
    );
});

Route::middleware(['auth:sanctum', 'admin'])
    ->prefix('admin')
    ->group(function () {
        Route::get('/products', [ProductController::class, 'index']);
        Route::post('/products', [ProductController::class, 'store']);
        Route::get(
            '/products/{product}',
            [ProductController::class, 'show']
        );
        
        Route::put(
            '/products/{product}',
            [ProductController::class, 'update']
        );

        Route::patch(
            '/products/{product}',
            [ProductController::class, 'update']
        );
        Route::delete(
            '/products/{product}',
            [ProductController::class, 'destroy']
        );

        Route::get('/brands', [CatalogOptionController::class, 'brands']);
        Route::get('/categories', [CatalogOptionController::class, 'categories']);

        Route::get(
            '/products/{product}/variants',
            [ProductVariantController::class, 'index']
        );

        Route::post(
            '/products/{product}/variants',
            [ProductVariantController::class, 'store']
        );

        Route::patch(
            '/variants/{variant}',
            [ProductVariantController::class, 'update']
        );

        Route::delete(
            '/variants/{variant}',
            [ProductVariantController::class, 'destroy']
        );
    
        Route::get(
            '/products/{product}/images',
            [ProductImageController::class, 'index']
        );

        Route::post(
            '/products/{product}/images',
            [ProductImageController::class, 'store']
        );

        Route::patch(
            '/images/{image}/primary',
            [ProductImageController::class, 'setPrimary']
        );

        Route::delete(
            '/images/{image}',
            [ProductImageController::class, 'destroy']
        );
        Route::get(
            '/orders',
            [AdminOrderController::class, 'index']
        );

        Route::get(
            '/orders/{order}',
            [AdminOrderController::class, 'show']
        );

        Route::patch(
            '/orders/{order}/status',
            [AdminOrderController::class, 'updateStatus']
        );
    });