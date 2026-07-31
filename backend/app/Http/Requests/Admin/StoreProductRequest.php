<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class StoreProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => [
                'required',
                'string',
                'max:150',
            ],

            'description' => [
                'nullable',
                'string',
            ],

            'brand_id' => [
                'required',
                'integer',
                'exists:brands,id',
            ],

            'category_id' => [
                'required',
                'integer',
                'exists:categories,id',
            ],

            'is_active' => [
                'required',
                'boolean',
            ],

            'is_featured' => [
                'required',
                'boolean',
            ],

            'variants' => [
                'required',
                'array',
                'min:1',
            ],

            'variants.*.sku' => [
                'required',
                'string',
                'max:100',
                'distinct',
                'unique:product_variants,sku',
            ],

            'variants.*.size' => [
                'required',
                'string',
                'max:50',
            ],

            'variants.*.color' => [
                'required',
                'string',
                'max:80',
            ],

            'variants.*.price' => [
                'required',
                'numeric',
                'min:0',
            ],

            'variants.*.stock' => [
                'required',
                'integer',
                'min:0',
            ],

            'variants.*.is_active' => [
                'required',
                'boolean',
            ],

            'images' => [
                'nullable',
                'array',
                'max:8',
            ],

            'images.*' => [
                'file',
                'image',
                'mimes:jpg,jpeg,png,webp',
                'max:20480',
            ],

            'primary_image_index' => [
                'nullable',
                'integer',
                'min:0',
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'El nombre del producto es obligatorio.',
            'name.max' => 'El nombre no puede superar los 150 caracteres.',

            'brand_id.required' => 'Selecciona una marca.',
            'brand_id.exists' => 'La marca seleccionada no existe.',

            'category_id.required' => 'Selecciona una categoría.',
            'category_id.exists' => 'La categoría seleccionada no existe.',

            'variants.required' => 'Debes agregar al menos una variante.',
            'variants.min' => 'Debes agregar al menos una variante.',

            'variants.*.sku.required' => 'El SKU es obligatorio.',
            'variants.*.sku.distinct' => 'No puedes repetir el mismo SKU.',
            'variants.*.sku.unique' => 'Uno de los SKU ya está registrado.',

            'variants.*.size.required' => 'La talla es obligatoria.',
            'variants.*.color.required' => 'El color es obligatorio.',

            'variants.*.price.required' => 'El precio es obligatorio.',
            'variants.*.price.numeric' => 'El precio debe ser numérico.',
            'variants.*.price.min' => 'El precio no puede ser negativo.',

            'variants.*.stock.required' => 'El stock es obligatorio.',
            'variants.*.stock.integer' => 'El stock debe ser un número entero.',
            'variants.*.stock.min' => 'El stock no puede ser negativo.',

            'images.array' => 'Las imágenes deben enviarse como una lista.',
            'images.max' => 'Solo puedes subir un máximo de 8 imágenes.',
            'images.*.image' => 'Uno de los archivos seleccionados no es una imagen válida.',
            'images.*.mimes' => 'Las imágenes deben ser JPG, JPEG, PNG o WebP.',
            'images.*.max' => 'Cada imagen debe pesar como máximo 5 MB.',
            'primary_image_index.integer' => 'La imagen principal seleccionada no es válida.',
        ];
    }
}