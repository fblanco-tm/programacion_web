<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;

class GaleriaController extends Controller
{
    /**
     * GET /api/galeria
     * Lista las imágenes de la galería 
     */
    public function index(): JsonResponse
    {
        return response()->json(config('galeria.fotos'));
    }
}
