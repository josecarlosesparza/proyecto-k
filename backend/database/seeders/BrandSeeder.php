<?php

namespace Database\Seeders;

use App\Models\Brand;
use Illuminate\Database\Seeder;

class BrandSeeder extends Seeder
{
    public function run(): void
    {
        $brands = [
            [
                'name' => 'Gucci',
                'slug' => 'gucci',
                'description' => 'Marca italiana de moda y artículos de lujo.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Prada',
                'slug' => 'prada',
                'description' => 'Casa italiana especializada en moda de lujo.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Dior',
                'slug' => 'dior',
                'description' => 'Casa francesa de alta costura y moda.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Versace',
                'slug' => 'versace',
                'description' => 'Marca italiana reconocida por sus diseños exclusivos.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Louis Vuitton',
                'slug' => 'louis-vuitton',
                'description' => 'Marca francesa especializada en moda y artículos de lujo.',
                'logo' => null,
                'is_active' => true,
            ],
        ];

        foreach ($brands as $brand) {
            Brand::updateOrCreate(
                ['slug' => $brand['slug']],
                $brand
            );
        }
    }
}