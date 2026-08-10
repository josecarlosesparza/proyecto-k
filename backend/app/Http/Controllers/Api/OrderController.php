<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreOrderRequest;
use App\Models\Order;
use App\Models\ProductVariant;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Throwable;

class OrderController extends Controller
{
    public function store(
        StoreOrderRequest $request
    ): JsonResponse {
        try {
            $order = DB::transaction(function () use ($request) {
                $validated = $request->validated();

                $subtotal = 0;

                $validatedItems = collect(
                    $validated['items']
                )->map(function (array $item) use (&$subtotal) {
                    $variant = ProductVariant::query()
                        ->with('product')
                        ->lockForUpdate()
                        ->findOrFail($item['variant_id']);

                    if (!$variant->is_active) {
                        throw ValidationException::withMessages([
                            'items' => [
                                "La variante {$variant->sku} no está disponible.",
                            ],
                        ]);
                    }

                    if (!$variant->product?->is_active) {
                        throw ValidationException::withMessages([
                            'items' => [
                                "El producto {$variant->product?->name} no está disponible.",
                            ],
                        ]);
                    }

                    $quantity = (int) $item['quantity'];

                    if ($variant->stock < $quantity) {
                        throw ValidationException::withMessages([
                            'items' => [
                                "No hay suficiente stock para {$variant->sku}. Disponible: {$variant->stock}.",
                            ],
                        ]);
                    }

                    $unitPrice = (float) $variant->price;

                    $itemSubtotal =
                        $unitPrice * $quantity;

                    $subtotal += $itemSubtotal;

                    return [
                        'variant' => $variant,
                        'quantity' => $quantity,
                        'unit_price' => $unitPrice,
                        'subtotal' => $itemSubtotal,
                    ];
                });

                $shippingCost = 0;

                $total =
                    $subtotal + $shippingCost;

                $order = Order::create([
                    'user_id' => $request->user()->id,

                    'status' => 'pending',

                    'subtotal' => $subtotal,
                    'shipping_cost' => $shippingCost,
                    'total' => $total,

                    'shipping_name' =>
                        $validated['shipping_name'],

                    'shipping_phone' =>
                        $validated['shipping_phone'],

                    'shipping_address' =>
                        $validated['shipping_address'],

                    'shipping_city' =>
                        $validated['shipping_city'],

                    'shipping_state' =>
                        $validated['shipping_state'],

                    'shipping_postal_code' =>
                        $validated['shipping_postal_code'],

                    'notes' =>
                        $validated['notes'] ?? null,
                ]);

                foreach ($validatedItems as $validatedItem) {
                    $variant =
                        $validatedItem['variant'];

                    $order->items()->create([
                        'product_variant_id' =>
                            $variant->id,

                        'product_name' =>
                            $variant->product->name,

                        'sku' =>
                            $variant->sku,

                        'size' =>
                            $variant->size,

                        'color' =>
                            $variant->color,

                        'unit_price' =>
                            $validatedItem['unit_price'],

                        'quantity' =>
                            $validatedItem['quantity'],

                        'subtotal' =>
                            $validatedItem['subtotal'],
                    ]);

                    $variant->decrement(
                        'stock',
                        $validatedItem['quantity'],
                    );
                }

                return $order->load([
                    'items',
                    'user:id,name,last_name,email',
                ]);
            });

            return response()->json([
                'message' =>
                    'Pedido creado correctamente.',

                'order' => $order,
            ], 201);
        } catch (ValidationException $exception) {
            throw $exception;
        } catch (Throwable $exception) {
            report($exception);

            return response()->json([
                'message' =>
                    'No fue posible crear el pedido.',
            ], 500);
        }
    }

    public function index(): JsonResponse
    {
        $orders = Order::query()
            ->where('user_id', request()->user()->id)
            ->with([
                'items',
            ])
            ->latest()
            ->paginate(10);

        return response()->json($orders);
    }

    public function show(Order $order): JsonResponse
    {
        if ($order->user_id !== request()->user()->id) {
            abort(403);
        }

        $order->load([
            'items',
            'user:id,name,last_name,email',
        ]);

        return response()->json([
            'order' => $order,
        ]);
    }
}