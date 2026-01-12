<?php

namespace App\Http\Controllers;

use App\Models\Application;
use App\Models\MyJob;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MyJobController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {

        // dd($applications);
        return Inertia::render('Job/Index', ['jobs' => MyJob::all()]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Job/Create', ['jobs' => MyJob::all()]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'description' => "min:10|string|required",
            'salary' => "required ",
            'location' => "required| string",
            'title' => "required | string| min:5",
        ]);
        $job = MyJob::create($data);

        return redirect(route('jobs.show', ['job' => $job]));
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        return Inertia::render('Job/Show', ['job' => MyJob::withCount("applications")->findOrFail($id)]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        return Inertia::render('Job/edit', ['job' => MyJob::find($id)]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $request->validate([
            'description' => "min:10|string|required",
            'salary' => "required ",
            'location' => "required| string",
            'title' => "required | string| min:5",
        ]);
        $job = MyJob::find($id);
        $job->title = $request->title;
        $job->salary = $request->salary;
        $job->location = $request->location;
        $job->description = $request->description;
        $job->save();
        return redirect(route('jobs.show', ["job" => $job]));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        MyJob::find($id)->delete();
        return redirect(route('jobs.index'));
    }
}
