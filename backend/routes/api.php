<?php

use App\Http\Controllers\Api\Admin\AdminOrderController;
use App\Http\Controllers\Api\Admin\CatalogOptionController;
use App\Http\Controllers\Api\Admin\ProductController;
use App\Http\Controllers\Api\Admin\ProductImageController;
use App\Http\Controllers\Api\Admin\ProductVariantController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\PublicProductController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\Auth\PasswordResetController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Rutas públicas
|--------------------------------------------------------------------------
*/

Route::post(
    '/register',
    [AuthController::class, 'register']
);

Route::post(
    '/login',
    [AuthController::class, 'login']
);

Route::post(
    '/forgot-password',
    [
        PasswordResetController::class,
        'sendResetLink',
    ]
);

Route::post(
    '/reset-password',
    [
        PasswordResetController::class,
        'resetPassword',
    ]
);

/*
|--------------------------------------------------------------------------
| Catálogo público
|--------------------------------------------------------------------------
*/

Route::get(
    '/products',
    [PublicProductController::class, 'index']
);

/*
 * IMPORTANTE:
 * Esta ruta debe ir antes de /products/{slug}
 * para que "filters" no sea interpretado como un slug.
 */
Route::get(
    '/products/filters',
    [PublicProductController::class, 'filters']
);

Route::get(
    '/products/{slug}',
    [PublicProductController::class, 'show']
);

/*
|--------------------------------------------------------------------------
| Rutas para usuarios autenticados
|--------------------------------------------------------------------------
*/

Route::middleware('auth:sanctum')->group(function () {
    /*
    |--------------------------------------------------------------------------
    | Sesión
    |--------------------------------------------------------------------------
    */

    Route::get(
        '/me',
        [AuthController::class, 'me']
    );

    Route::post(
        '/logout',
        [AuthController::class, 'logout']
    );

    /*
    |--------------------------------------------------------------------------
    | Pedidos del cliente
    |--------------------------------------------------------------------------
    */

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

/*
|--------------------------------------------------------------------------
| Rutas administrativas
|--------------------------------------------------------------------------
*/

Route::middleware([
    'auth:sanctum',
    'admin',
])
    ->prefix('admin')
    ->group(function () {
        /*
        |--------------------------------------------------------------------------
        | Productos
        |--------------------------------------------------------------------------
        */

        Route::get(
            '/products',
            [ProductController::class, 'index']
        );

        Route::post(
            '/products',
            [ProductController::class, 'store']
        );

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

        /*
        |--------------------------------------------------------------------------
        | Marcas y categorías
        |--------------------------------------------------------------------------
        */

        Route::get(
            '/brands',
            [CatalogOptionController::class, 'brands']
        );

        Route::get(
            '/categories',
            [CatalogOptionController::class, 'categories']
        );

        /*
        |--------------------------------------------------------------------------
        | Variantes
        |--------------------------------------------------------------------------
        */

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

        /*
        |--------------------------------------------------------------------------
        | Imágenes
        |--------------------------------------------------------------------------
        */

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

        /*
        |--------------------------------------------------------------------------
        | Pedidos administrativos
        |--------------------------------------------------------------------------
        */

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