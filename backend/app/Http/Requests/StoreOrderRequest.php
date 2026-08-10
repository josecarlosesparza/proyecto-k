<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreOrderRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'shipping_name' => [
                'required',
                'string',
                'max:150',
            ],

            'shipping_phone' => [
                'required',
                'string',
                'max:20',
            ],

            'shipping_address' => [
                'required',
                'string',
                'max:255',
            ],

            'shipping_city' => [
                'required',
                'string',
                'max:100',
            ],

            'shipping_state' => [
                'required',
                'string',
                'max:100',
            ],

            'shipping_postal_code' => [
                'required',
                'string',
                'max:20',
            ],

            'notes' => [
                'nullable',
                'string',
                'max:1000',
            ],

            'items' => [
                'required',
                'array',
                'min:1',
            ],

            'items.*.variant_id' => [
                'required',
                'integer',
                'exists:product_variants,id',
            ],

            'items.*.quantity' => [
                'required',
                'integer',
                'min:1',
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'shipping_name.required' =>
                'El nombre de envío es obligatorio.',

            'shipping_phone.required' =>
                'El teléfono es obligatorio.',

            'shipping_address.required' =>
                'La dirección es obligatoria.',

            'shipping_city.required' =>
                'La ciudad es obligatoria.',

            'shipping_state.required' =>
                'El estado es obligatorio.',

            'shipping_postal_code.required' =>
                'El código postal es obligatorio.',

            'items.required' =>
                'El pedido debe contener al menos un producto.',

            'items.min' =>
                'El pedido debe contener al menos un producto.',

            'items.*.variant_id.required' =>
                'La variante es obligatoria.',

            'items.*.variant_id.exists' =>
                'Una de las variantes seleccionadas no existe.',

            'items.*.quantity.required' =>
                'La cantidad es obligatoria.',

            'items.*.quantity.min' =>
                'La cantidad debe ser al menos 1.',
        ];
    }
}