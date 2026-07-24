<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Camisas',
                'slug' => 'camisas',
                'description' => 'Camisas de distintas marcas, diseños y materiales.',
                'is_active' => true,
            ],
            [
                'name' => 'Pantalones',
                'slug' => 'pantalones',
                'description' => 'Pantalones de alta costura para diferentes estilos.',
                'is_active' => true,
            ],
            [
                'name' => 'Vestidos',
                'slug' => 'vestidos',
                'description' => 'Vestidos exclusivos para distintas ocasiones.',
                'is_active' => true,
            ],
            [
                'name' => 'Calzado',
                'slug' => 'calzado',
                'description' => 'Zapatos, tenis y calzado de marcas reconocidas.',
                'is_active' => true,
            ],
            [
                'name' => 'Accesorios',
                'slug' => 'accesorios',
                'description' => 'Bolsos, cinturones, lentes y otros accesorios.',
                'is_active' => true,
            ],
        ];

        foreach ($categories as $category) {
            Category::updateOrCreate(
                ['slug' => $category['slug']],
                $category
            );
        }
    }
}