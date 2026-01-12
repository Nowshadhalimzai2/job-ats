import ApplicationList from "@/Components/Application/ApplicationList";
import JobList from "@/Components/Job/JobList";
import Nav from "@/Components/Nav";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { ApplicationProps, JobProps } from "@/types/customTypes";
import { Head } from "@inertiajs/react";
import { useState } from "react";

export default function Index({
    jobs,
    applications,
}: {
    jobs: JobProps[];
    applications: ApplicationProps[];
}) {
    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between space-x-5">
                    <h2 className="text-xl font-semibold leading-tight dark:text-white text-gray-800 ">
                        Jobs
                    </h2>
                    <div className="flex space-x-8">
                        <a
                            href={route("jobs.index")}
                            className={`text-xl hover:text-gray-500 font-bold dark:text-white text-black leading-tight  `}
                        >
                            Jobs
                        </a>
                        <a
                            href={route("applications.index")}
                            className="text-xl hover:text-gray-500 font-bold dark:text-white text-black leading-tight  "
                        >
                            Applications
                        </a>
                    </div>
                </div>
            }
        >
            <Head title="Jobs" />

            {/* <Nav jobs={jobs} selectedTab={selectedTab} /> */}

            <div className="py-12 ">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6  text-gray-900 dark:bg-slate-950 dark:text-gray-100">
                            <JobList allJobs={jobs} />
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
