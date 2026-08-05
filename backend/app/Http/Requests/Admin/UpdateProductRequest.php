<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class UpdateProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => [
                'sometimes',
                'required',
                'string',
                'max:150',
            ],

            'description' => [
                'sometimes',
                'nullable',
                'string',
            ],

            'brand_id' => [
                'sometimes',
                'required',
                'integer',
                'exists:brands,id',
            ],

            'category_id' => [
                'sometimes',
                'required',
                'integer',
                'exists:categories,id',
            ],

            'is_active' => [
                'sometimes',
                'required',
                'boolean',
            ],

            'is_featured' => [
                'sometimes',
                'required',
                'boolean',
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

            'is_active.boolean' => 'El estado activo debe ser verdadero o falso.',
            'is_featured.boolean' => 'El estado destacado debe ser verdadero o falso.',
        ];
    }
}