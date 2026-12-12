<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;

class InstitucionController extends Controller
{
    /**
     * GET /api/institucion
     * Devuelve la misión, la visión, la historia del instituto.
     */
    public function show(): JsonResponse
    {
        return response()->json(config('institucion'));
    }
}
