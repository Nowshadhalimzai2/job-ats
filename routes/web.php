<?php

use App\Http\Controllers\ApplicationController;
use App\Http\Controllers\MyJobController;
use App\Http\Controllers\ProfileController;
use App\Models\Application as ModelsApplication;
use App\Models\MyJob;
use Illuminate\Container\Attributes\DB;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\DB as FacadesDB;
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
Route::middleware(['auth', 'web'])->resource('applications', ApplicationController::class)->except('create');
Route::middleware(['auth', 'web'])->get('applicatins/{job}/create', [ApplicationController::class, 'create'])->name('applications.create');

Route::get('/dashboard', function () {
    $statuses = ModelsApplication::select("status", FacadesDB::raw('count(*) as total'))->groupBy('status')->get();
    $totalJobs = MyJob::count();
    $totalApplicants = ModelsApplication::count();
    return Inertia::render('Dashboard', ['statuses' => $statuses, 'totalJobs' => $totalJobs, 'totalApplicants' => $totalApplicants]);
})->middleware(['auth', 'verified'])->name('dashboard');


Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});



require __DIR__ . '/auth.php';
