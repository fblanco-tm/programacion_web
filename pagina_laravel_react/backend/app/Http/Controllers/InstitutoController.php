<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;

class InstitutoController extends Controller
{
    //Los valores de la configuracion se definen en config/instituto.php
    public function show(): JsonResponse
    {
        return response()->json(config('instituto'));
    }
}
