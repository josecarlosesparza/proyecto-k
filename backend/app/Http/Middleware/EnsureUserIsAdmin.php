<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureUserIsAdmin
{
    public function handle(Request $request, Closure $next): Response|JsonResponse
    {
        $user = $request->user();

        if (!$user || $user->role?->name !== 'Administrador') {
            return response()->json([
                'message' => 'No tienes permisos para acceder a esta sección.',
            ], 403);
        }

        return $next($request);
    }
}