import ApplicationList from "@/Components/Application/ApplicationList";
import JobList from "@/Components/Job/JobList";
import Nav from "@/Components/Nav";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { JobProps } from "@/types/customTypes";
import { Head } from "@inertiajs/react";
import { useState } from "react";

export default function Index({ jobs }: { jobs: JobProps[] }) {
    const [selectedTab, setSelectedTab] = useState<"Jobs" | "Applications">(
        "Jobs"
    );
    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between space-x-5">
                    <h2 className="text-xl font-semibold leading-tight dark:text-white text-gray-800 ">
                        Jobs
                    </h2>
                    <div className="flex space-x-8">
                        <button
                            onClick={() => setSelectedTab("Jobs")}
                            className={`text-xl ${
                                selectedTab === "Jobs"
                                    ? "font-bold dark:text-white text-black"
                                    : "text-gray-500 "
                            } leading-tight  `}
                        >
                            Jobs
                        </button>
                        <button
                            onClick={() => setSelectedTab("Applications")}
                            className={`text-xl ${
                                selectedTab === "Applications"
                                    ? "font-bold dark:text-white text-black"
                                    : "text-gray-500 "
                            } leading-tight  `}
                        >
                            Applications
                        </button>
                    </div>
                </div>
            }
        >
            <Head title="Dashboard" />

            {/* <Nav jobs={jobs} selectedTab={selectedTab} /> */}

            <div className="py-12 ">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6  text-gray-900 dark:bg-slate-950 dark:text-gray-100">
                            {selectedTab === "Jobs" ? (
                                <JobList allJobs={jobs} />
                            ) : (
                                <ApplicationList />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
