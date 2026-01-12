<?php

use App\Http\Controllers\ApplicationController;
use App\Http\Controllers\MyJobController;
use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

// Route::middleware(['auth', 'verified'])->prefix('jobs')->group(function () {
//     Route::get('/', [MyJobController::class, 'index'])->name('jobs.index');
//     Route::get('/job',[MyJobController::class,'show'])->name('jobs.show');
//     Route::get('/job/edit',[MyJobController::class,'edit'])->name('jobs.edit');

// });

Route::middleware(['auth', 'web'])->resource('jobs', MyJobController::class);
Route::middleware(['auth', 'web'])->resource('applications', ApplicationController::class);

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');


Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});



require __DIR__ . '/auth.php';
