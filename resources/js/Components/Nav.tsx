import React from "react";
import JobList from "./Job/JobList";
import { JobProps } from "@/types/customTypes";
import ApplicationList from "./Application/ApplicationList";

const Nav = (
    { jobs }: { jobs: JobProps[] },
    { selectedTab }: { selectedTab: "Jobs" | "Applications" }
) => {
    return (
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
    );
};

export default Nav;
