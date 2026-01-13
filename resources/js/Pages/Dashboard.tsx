import Authenticated from "@/Layouts/AuthenticatedLayout";
import React, { useState } from "react";
import Card from "./Card";
import { GiHandBag } from "react-icons/gi";
import { usePage } from "@inertiajs/react";

const Dashboard = () => {
    const data = usePage().props.statuses as { status: string; total: number };
    const totalJobs = usePage().props.totalJobs as number;
    const totalApplicants = usePage().props.totalApplicants as number;
    console.log("data: ", data);

    return (
        <>
            <Authenticated
                header={
                    <div className="flex justify-between space-x-5">
                        <h2 className="text-xl font-semibold leading-tight dark:text-white text-gray-800 ">
                            Jobs
                        </h2>
                        <div className="flex space-x-8">
                            <a
                                href={route("jobs.index")}
                                className={`text-xl leading-tight font-bold dark:text-gray-500 text-black dark:hover:text-white`}
                            >
                                Jobs
                            </a>
                            <a
                                href={route("applications.index")}
                                className={`text-xl leading-tight font-bold dark:text-gray-500 text-black dark:hover:text-white`}
                            >
                                Applications
                            </a>
                        </div>
                    </div>
                }
            >
                <main>
                    <div className="grid  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 p-6">
                        {/* total jobs */}
                        <Card text="Total Jobs" value={totalJobs}></Card>

                        {/* total applications */}
                        <Card
                            text="Total Applications"
                            value={totalApplicants}
                        ></Card>

                        {/* shortlisted */}
                        <Card
                            text={data[4].status}
                            value={data[4].total}
                        ></Card>

                        {/* interviewed */}
                        <Card
                            text={data[2].status}
                            value={data[2].total}
                        ></Card>

                        {/* hired */}
                        <Card
                            text={data[1].status}
                            value={data[1].total}
                        ></Card>

                        {/* rejected */}
                        <Card
                            text={data[3].status}
                            value={data[3].total}
                        ></Card>
                    </div>
                </main>
            </Authenticated>
        </>
    );
};

export default Dashboard;
