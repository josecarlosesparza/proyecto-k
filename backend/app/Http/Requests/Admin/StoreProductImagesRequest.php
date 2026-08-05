<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class StoreProductImagesRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'images' => [
                'required',
                'array',
                'min:1',
                'max:8',
            ],

            'images.*' => [
                'required',
                'file',
                'image',
                'mimes:jpg,jpeg,png,webp',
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
            'images.required' => 'Selecciona al menos una imagen.',
            'images.array' => 'Las imágenes deben enviarse como una lista.',
            'images.min' => 'Selecciona al menos una imagen.',
            'images.max' => 'Solo puedes subir un máximo de 8 imágenes por operación.',

            'images.*.required' => 'Una de las imágenes no fue enviada correctamente.',
            'images.*.file' => 'Uno de los elementos seleccionados no es un archivo.',
            'images.*.image' => 'Uno de los archivos no es una imagen válida.',
            'images.*.mimes' => 'Las imágenes deben ser JPG, JPEG, PNG o WebP.',

            'primary_image_index.integer' => 'La imagen principal seleccionada no es válida.',
            'primary_image_index.min' => 'La imagen principal seleccionada no es válida.',
        ];
    }

    protected function prepareForValidation(): void
    {
        if ($this->has('primary_image_index')) {
            $this->merge([
                'primary_image_index' => (int) $this->input(
                    'primary_image_index'
                ),
            ]);
        }
    }
}