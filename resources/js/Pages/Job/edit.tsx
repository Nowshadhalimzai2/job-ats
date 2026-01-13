import { JobProps } from "@/types/customTypes";
import Authenticated from "@/Layouts/AuthenticatedLayout";
import React from "react";
import { useForm } from "@inertiajs/react";
const edit = ({ job }: { job: JobProps }) => {
    const { data, setData, errors, put, processing } = useForm({
        title: job.title,
        location: job.location,
        description: job.description,
        salary: job.salary,
    });
    return (
        <div>
            <Authenticated
                header={
                    <div className="flex justify-between space-x-5">
                        <h2 className="text-xl font-semibold leading-tight dark:text-white text-gray-800 ">
                            Edit: {job.title}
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
                <div className="py-6">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="bg-white dark:bg-slate-950 shadow sm:rounded-lg p-6">
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    put(route("jobs.update", job.id));
                                }}
                                className="space-y-6"
                            >
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Title
                                        </label>
                                        <input
                                            type="text"
                                            value={data.title ?? job.title}
                                            onChange={(e) =>
                                                setData("title", e.target.value)
                                            }
                                            className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                        />
                                        {errors?.title && (
                                            <p className="mt-1 text-sm text-red-600">
                                                {errors.title}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Location
                                        </label>
                                        <input
                                            type="text"
                                            value={
                                                data.location ?? job.location
                                            }
                                            onChange={(e) =>
                                                setData(
                                                    "location",
                                                    e.target.value
                                                )
                                            }
                                            className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                        />
                                        {errors?.location && (
                                            <p className="mt-1 text-sm text-red-600">
                                                {errors.location}
                                            </p>
                                        )}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Salary
                                        </label>
                                        <input
                                            type="text"
                                            value={data.salary ?? job.salary}
                                            onChange={(e) =>
                                                setData(
                                                    "salary",
                                                    e.target.value
                                                )
                                            }
                                            className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                        />
                                        {errors?.salary && (
                                            <p className="mt-1 text-sm text-red-600">
                                                {errors.salary}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Description
                                    </label>
                                    <textarea
                                        value={
                                            data.description ?? job.description
                                        }
                                        onChange={(e) =>
                                            setData(
                                                "description",
                                                e.target.value
                                            )
                                        }
                                        rows={6}
                                        className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                    />
                                    {errors?.description && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.description}
                                        </p>
                                    )}
                                </div>

                                <div className="flex items-center justify-between">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="inline-flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                                    >
                                        Save
                                    </button>
                                    <a
                                        href={route("jobs.show", job.id)}
                                        className="text-sm text-gray-600 dark:text-gray-300 hover:underline"
                                    >
                                        Cancel
                                    </a>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </Authenticated>
        </div>
    );
};

export default edit;
