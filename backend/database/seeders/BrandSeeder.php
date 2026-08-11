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
            [
                'name' => 'Balenciaga',
                'slug' => 'balenciaga',
                'description' => 'Casa de moda de lujo reconocida por su diseño contemporáneo.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Saint Laurent',
                'slug' => 'saint-laurent',
                'description' => 'Casa francesa de moda de lujo y alta costura.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Bottega Veneta',
                'slug' => 'bottega-veneta',
                'description' => 'Casa italiana reconocida por su marroquinería y diseño de lujo.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Fendi',
                'slug' => 'fendi',
                'description' => 'Casa italiana de moda de lujo reconocida por sus prendas y accesorios.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Burberry',
                'slug' => 'burberry',
                'description' => 'Casa británica de moda de lujo reconocida por su diseño clásico.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Valentino Garavani',
                'slug' => 'valentino-garavani',
                'description' => 'Marca italiana de lujo reconocida por su calzado, bolsos y accesorios.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Dolce & Gabbana',
                'slug' => 'dolce-gabbana',
                'description' => 'Casa italiana de moda caracterizada por sus diseños de lujo.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Givenchy',
                'slug' => 'givenchy',
                'description' => 'Casa francesa de moda de lujo y alta costura.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Alexander McQueen',
                'slug' => 'alexander-mcqueen',
                'description' => 'Casa británica reconocida por sus diseños vanguardistas.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Loewe',
                'slug' => 'loewe',
                'description' => 'Casa española de lujo especializada en moda y marroquinería.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Miu Miu',
                'slug' => 'miu-miu',
                'description' => 'Marca italiana de moda de lujo y diseño contemporáneo.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Jacquemus',
                'slug' => 'jacquemus',
                'description' => 'Marca francesa contemporánea reconocida por su diseño minimalista.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Moncler',
                'slug' => 'moncler',
                'description' => 'Marca de lujo reconocida especialmente por sus prendas de abrigo.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Off-White',
                'slug' => 'off-white',
                'description' => 'Marca de moda contemporánea que combina lujo y streetwear.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Balmain',
                'slug' => 'balmain',
                'description' => 'Casa francesa de moda de lujo y alta costura.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Ferragamo',
                'slug' => 'ferragamo',
                'description' => 'Casa italiana especializada en calzado, accesorios y moda de lujo.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Chloé',
                'slug' => 'chloe',
                'description' => 'Casa francesa de moda reconocida por su estilo elegante y contemporáneo.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Maison Margiela',
                'slug' => 'maison-margiela',
                'description' => 'Casa de moda reconocida por su enfoque conceptual y vanguardista.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Rick Owens',
                'slug' => 'rick-owens',
                'description' => 'Marca de diseñador reconocida por su estética vanguardista.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Tom Ford',
                'slug' => 'tom-ford',
                'description' => 'Marca de lujo especializada en moda y diseño contemporáneo.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Amiri',
                'slug' => 'amiri',
                'description' => 'Marca estadounidense de lujo con influencia del streetwear.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Palm Angels',
                'slug' => 'palm-angels',
                'description' => 'Marca de moda contemporánea inspirada en la cultura urbana.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Acne Studios',
                'slug' => 'acne-studios',
                'description' => 'Casa sueca de moda contemporánea y diseño minimalista.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'AMI Paris',
                'slug' => 'ami-paris',
                'description' => 'Marca francesa de moda contemporánea fundada en París.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Alaïa',
                'slug' => 'alaia',
                'description' => 'Casa de moda de lujo reconocida por sus diseños sofisticados.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Alexander Wang',
                'slug' => 'alexander-wang',
                'description' => 'Marca de moda contemporánea reconocida por su estética urbana.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Stella McCartney',
                'slug' => 'stella-mccartney',
                'description' => 'Casa británica de moda contemporánea y lujo.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Marc Jacobs',
                'slug' => 'marc-jacobs',
                'description' => 'Marca estadounidense de moda y accesorios de diseñador.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Zimmermann',
                'slug' => 'zimmermann',
                'description' => 'Marca australiana reconocida por sus vestidos y moda femenina.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Ganni',
                'slug' => 'ganni',
                'description' => 'Marca danesa de moda contemporánea.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Isabel Marant',
                'slug' => 'isabel-marant',
                'description' => 'Marca francesa de moda contemporánea.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Pucci',
                'slug' => 'pucci',
                'description' => 'Casa italiana reconocida por sus estampados y diseños distintivos.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Khaite',
                'slug' => 'khaite',
                'description' => 'Marca estadounidense de moda femenina contemporánea.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Tory Burch',
                'slug' => 'tory-burch',
                'description' => 'Marca estadounidense de moda, calzado y accesorios.',
                'logo' => null,
                'is_active' => true,
            ],
            [
                'name' => 'Diesel',
                'slug' => 'diesel',
                'description' => 'Marca italiana reconocida por su denim y moda contemporánea.',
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