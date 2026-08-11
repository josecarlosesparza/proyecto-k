<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Auth\Events\PasswordReset;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password as PasswordRule;

class PasswordResetController extends Controller
{
    public function sendResetLink(
        Request $request
    ): JsonResponse {
        $validated = $request->validate([
            'email' => [
                'required',
                'email',
            ],
        ]);

        $status = Password::sendResetLink([
            'email' => $validated['email'],
        ]);

        if ($status !== Password::RESET_LINK_SENT) {
            return response()->json([
                'message' =>
                    'No fue posible enviar el enlace de recuperación.',
            ], 422);
        }

        return response()->json([
            'message' =>
                'Te enviamos un enlace para restablecer tu contraseña.',
        ]);
    }

    public function resetPassword(
        Request $request
    ): JsonResponse {
        $validated = $request->validate([
            'token' => [
                'required',
                'string',
            ],

            'email' => [
                'required',
                'email',
            ],

            'password' => [
                'required',
                'confirmed',
                PasswordRule::min(8)
                    ->letters()
                    ->numbers(),
            ],
        ]);

        $status = Password::reset(
            [
                'email' =>
                    $validated['email'],

                'password' =>
                    $validated['password'],

                'password_confirmation' =>
                    $request->input(
                        'password_confirmation'
                    ),

                'token' =>
                    $validated['token'],
            ],
            function (
                User $user,
                string $password
            ) {
                $user->forceFill([
                    'password' =>
                        Hash::make($password),

                    'remember_token' =>
                        Str::random(60),
                ])->save();

                $user->tokens()->delete();

                event(
                    new PasswordReset($user)
                );
            }
        );

        if (
            $status !== Password::PASSWORD_RESET
        ) {
            return response()->json([
                'message' =>
                    'El enlace de recuperación es inválido o ha expirado.',
            ], 422);
        }

        return response()->json([
            'message' =>
                'Contraseña restablecida correctamente. Ya puedes iniciar sesión.',
        ]);
    }
}