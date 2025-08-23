<?php

namespace App\Http\Controllers;

use App\Models\Dojo;
use App\Models\Ninja;
use Illuminate\Http\Request;
use Inertia\Inertia;

class NinjaController extends Controller
{
    public function index() {
        $ninjas = Ninja::with('dojo')->orderBy('created_at', 'desc')->paginate(10);

        return Inertia::render('ninjas/index', [
            'ninjas' => $ninjas,
            'flash' => [
                'success' => session('success'),
            ]
        ]);
    }

    public function show($id) {
        $ninja = Ninja::with('dojo')->findOrFail($id);
        
        return Inertia::render('ninjas/show', ['ninja' => $ninja]);
    }

    public function create() {
        $dojos = Dojo::all();

        return Inertia::render('ninjas/create', [
            'dojos' => $dojos
        ]);
    }

    public function store(Request $request) {
        $validated = $request->validate([
            'name' => 'required|string|min:2|max:255',
            'skill' => 'required|integer|min:0|max:100',
            'bio' => 'nullable|string|max:1000',
            'dojo_id' => 'required|exists:dojos,id',
        ]);

        Ninja::create($validated);

        return redirect()->route('ninjas.index')->with('success', 'Ninja créé avec succès !');
    }

    public function destroy($id) {
        $ninja = Ninja::findOrFail($id);
        $ninja->delete();

        return redirect()->route('ninjas.index')->with('success', 'Ninja supprimé avec succès !');
    }
}
