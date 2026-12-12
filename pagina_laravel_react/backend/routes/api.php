<?php

use App\Http\Controllers\CarreraController;
use App\Http\Controllers\GaleriaController;
use App\Http\Controllers\InstitucionController;
use App\Http\Controllers\InstitutoController;
use Illuminate\Support\Facades\Route;

// GET /api/instituto
Route::get('instituto', [InstitutoController::class, 'show']);

// GET /api/institucion
Route::get('institucion', [InstitucionController::class, 'show']);

// GET /api/carreras
Route::get('carreras', [CarreraController::class, 'index']);


// GET /api/galeria
Route::get('galeria', [GaleriaController::class, 'index']);
