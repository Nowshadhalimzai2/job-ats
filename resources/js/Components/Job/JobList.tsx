import { JobProps } from "@/types/customTypes";
import { Clock, LocateIcon, Search } from "lucide-react";
import React, { useEffect, useState } from "react";
import { BsCash } from "react-icons/bs";
import { MdDescription } from "react-icons/md";
import JobFilter from "./JobFilter";
import TextInput from "../TextInput";
import Filter from "../Filter";
import FilterOption from "./FilterOption";

const JobList = ({ allJobs }: { allJobs: JobProps[] }) => {
    const [jobs, setJobs] = useState<JobProps[]>(() => allJobs);
    const [searchTerm, setSearchTerm] = useState<string>("");

    useEffect(() => {
        if (searchTerm === "") {
            setJobs(allJobs);
        } else {
            const filteredJobs = jobs.filter(
                (job) =>
                    job.title
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase()) ||
                    job.location
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase())
            );
            setJobs(filteredJobs);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchTerm]);

    return (
        <div>
            {/* ================ PAGE TITLE */}
            <section className="flex items-center justify-center my-12 pb-10">
                <h1 className="text-center flex-1 text-3xl ml8 font-semibold">
                    All Available Jobs
                </h1>
            </section>

            <div className="JobButton flex justify-end pb-5 mr-40 rounded-sm">
                <a
                    href={route("jobs.create")}
                    className="px-3 py-2 rounded-sm border  max-w-[100px] hover:bg-white/5"
                >
                    {" "}
                    Post Job
                </a>
            </div>

            {/*==================== job search section =================*/}
            <section className=" flex flex-col max-w-4xl mx-auto  z-0">
                <div className="FilterSection">
                    <JobFilter jobs={jobs} setJobs={setJobs} />
                </div>
                <div className="relative">
                    <Search className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-gray-400 " />
                    <TextInput
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            setSearchTerm(e.target.value)
                        }
                        className="h-12 w-full px-3 pl-10 dark:bg-white/15 rounded-md"
                        placeholder="Search Jobs based on Title,Location"
                        tabIndex={1}
                    />
                </div>
            </section>

            {/* ==================  JOB LIST ===================== */}
            <div className="mt-6 gap-y-3 max-w-4xl mx-auto">
                {jobs.map((job) => (
                    <a
                        href={route("jobs.show", job.id)}
                        key={job.id}
                        className=""
                    >
                        <div className="bg-white space-y-3 dark:bg-slate-950 border dark:border-gray-400 dark:hover:shadow-white shadow-md hover:shadow-gray-900 rounded-lg mb-3 p-4">
                            <h2 className="text-xl font-bold dark:text-white text-gray-800 pb-3">
                                {job.title}
                            </h2>
                            <div className="text-gray-600 items-center flex gap-x-4 dark:text-gray-300">
                                <LocateIcon size={20} />
                                {job.location}
                            </div>
                            <div className="text-gray-600 flex gap-x-4 items-center dark:text-gray-300">
                                <BsCash size={20} className="text-green-500" />
                                {job.salary} AFG
                            </div>
                            <div className="text-gray-600 flex items-start gap-x-4 dark:text-gray-300">
                                <MdDescription size={20} />{" "}
                                <div>
                                    {job.description.slice(0, 80)}
                                    <span className="underline text-blue-500">
                                        see more...
                                    </span>
                                </div>
                            </div>
                            <div className="text-gray-600 flex items-center gap-x-4 dark:text-gray-300">
                                <Clock size={20} />
                                Closing Date: {job.closing_date}
                            </div>
                        </div>
                    </a>
                ))}
            </div>
        </div>
    );
};

export default JobList;
