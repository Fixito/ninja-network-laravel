<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::get("/ninjas", function () {
    $ninjas = [
        [
            'id' => '1',
            'name' => 'Donatello',
            'skill' => 85,
        ],
        [
            'id' => '2',
            'name' => 'Michelangelo',
            'skill' => 65,
        ],
        [
            'id' => '3',
            'name' => 'Leonardo',
            'skill' => 95,
        ],
        [
            'id' => '4',
            'name' => 'Raphael',
            'skill' => 55,
        ],
    ];

    return Inertia::render('ninjas/index', [
        'ninjas' => $ninjas
    ]);
})->name('ninjas');

Route::get('/ninjas/create', function () {
    return Inertia::render('ninjas/create');
})->name('ninjas.create');

Route::get('/ninjas/{id}', function ($id) {
    $ninjas = [
        [
            'id' => '1',
            'name' => 'Donatello',
            'skill' => 85,
        ],
        [
            'id' => '2',
            'name' => 'Michelangelo',
            'skill' => 65,
        ],
        [
            'id' => '3',
            'name' => 'Leonardo',
            'skill' => 95,
        ],
        [
            'id' => '4',
            'name' => 'Raphael',
            'skill' => 55,
        ],
    ];

    $ninja = collect($ninjas)->firstWhere('id', $id);

    if (!$ninja) {
        abort(404);
    }

    return Inertia::render('ninjas/show', ['ninja' => $ninja]);
})->name('ninjas.show');

Route::get('dashboard', function () {
    return Inertia::render('dashboard');
})->name('dashboard');

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
