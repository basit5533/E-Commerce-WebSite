<?php

use Illuminate\Support\Facades\Route;

// Serve React app for all routes (React Router will handle routing)
Route::get('/{any}', function () {
    return view('app');
})->where('any', '.*');

