<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Brand;
use App\Models\Category;
use Illuminate\Http\JsonResponse;

class CatalogOptionController extends Controller
{
    public function brands(): JsonResponse
    {
        $brands = Brand::query()
            ->select(['id', 'name'])
            ->orderBy('name')
            ->get();

        return response()->json($brands);
    }

    public function categories(): JsonResponse
    {
        $categories = Category::query()
            ->select(['id', 'name'])
            ->orderBy('name')
            ->get();

        return response()->json($categories);
    }
}