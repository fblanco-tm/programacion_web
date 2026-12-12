<?php

namespace App\Http\Controllers;
use Illuminate\Http\JsonResponse;

class CarreraController extends Controller
{
    /**
     * GET /api/carreras
     * Lista todas las carreras 
     */
    public function index(): JsonResponse
    {
        return response()->json(config('oferta.carreras'));
    }

}
