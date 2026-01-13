<?php

namespace App\Http\Controllers;

use App\Models\Application;
use App\Models\MyJob;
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
    public function create($jobID)
    {
        return Inertia::render("Application/Create", ['job' => MyJob::findOrFail($jobID)]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'applicant_name' => "required|string|min:3",
            'applicant_email' => "required|email",
            'status' => "required",
            'resume_path' => "required|string|url",
            'my_job_id' => "required | exists:my_jobs,id"
        ]);
        $applicant = new Application();
        $applicant->applicant_name = $request->applicant_name;
        $applicant->applicant_email = $request->applicant_email;
        $applicant->status = $request->status;
        $applicant->resume_path = $request->resume_path;
        $applicant->my_job_id = $request->my_job_id;

        $applicant->save();
        return redirect(route('jobs.show', $applicant->my_job_id));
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

        Application::findOrFail($id)->update($data);
        $app = Application::with('myJob:id,title')->findOrFail($id);
        // dd($app);
        return redirect(route('applications.show', $app->id));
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