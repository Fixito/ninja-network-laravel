<?php

namespace App\Http\Controllers;

use App\Models\Ninja;
// use Illuminate\Http\Request;
use Inertia\Inertia;

class NinjaController extends Controller
{
    public function index() {
        $ninjas = Ninja::with('dojo')->orderBy('created_at', 'desc')->paginate(10);

        return Inertia::render('ninjas/index', [
        'ninjas' => $ninjas
    ]);
    }

    public function show($id) {
        $ninja = Ninja::with('dojo')->findOrFail($id);
        
        return Inertia::render('ninjas/show', ['ninja' => $ninja]);
    }

    function create() {
        return Inertia::render('ninjas/create');
    }
}
