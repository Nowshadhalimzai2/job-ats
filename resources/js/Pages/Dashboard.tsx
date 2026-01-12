import Authenticated from "@/Layouts/AuthenticatedLayout";
import React, { useState } from "react";

const Dashboard = () => {
    const [selectedTab, setSelectedTab] = useState<"Jobs" | "Applications">(
        "Jobs"
    );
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
                <h1 className="text-2xl">Dashbaord</h1>
            </Authenticated>
        </>
    );
};

export default Dashboard;
