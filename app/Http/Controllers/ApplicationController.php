<?php

namespace App\Http\Controllers;

use App\Models\Application;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ApplicationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $apps = Application::all();

        return Inertia::render("Application/Index", ["applications" => $apps]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        return Inertia::render("Application/Show", ['applicant' => Application::with('myJob:id,title')->find($id)]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        return Inertia::render("Application/Edit", ['applicant' => Application::find($id)]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $data = $request->validate([
            'applicant_name' => "min:3|string|required",
            'applicant_email' => "required |email",
            'status' => "required| string",
            'resume_path' => "required | string| url",
        ]);
        $app = Application::create($data);

        return redirect(route('applications.show', ['application' => $app]));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        Application::destroy($id);
        return redirect(route('applications.index'));
    }
}
