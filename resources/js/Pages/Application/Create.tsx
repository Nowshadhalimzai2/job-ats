import Authenticated from "@/Layouts/AuthenticatedLayout";
import { JobProps } from "@/types/customTypes";
import { useForm } from "@inertiajs/react";

type Status = "applied" | "shortlisted" | "interviewed" | "hired" | "rejected";

const Create = ({ job }: { job: JobProps }) => {
    const { data, setData, errors, post, processing } = useForm({
        applicant_name: "",
        applicant_email: "",
        status: "applied",
        resume_path: "",
        my_job_id: job.id,
    });
    return (
        <div>
            <Authenticated
                header={
                    <div className="flex justify-between space-x-5">
                        <h2 className="text-xl font-semibold leading-tight dark:text-white text-gray-800 ">
                            {job.title}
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

                                    post(route("applications.store"));
                                }}
                                className="space-y-6"
                            >
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            value={data.applicant_name}
                                            onChange={(e) =>
                                                setData(
                                                    "applicant_name",
                                                    e.target.value
                                                )
                                            }
                                            placeholder="Applicant's Name"
                                            className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                        />
                                        {errors?.applicant_name && (
                                            <p className="mt-1 text-sm text-red-600">
                                                {errors.applicant_name}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Email
                                        </label>
                                        <input
                                            type="text"
                                            value={data.applicant_email}
                                            onChange={(e) =>
                                                setData(
                                                    "applicant_email",
                                                    e.target.value
                                                )
                                            }
                                            placeholder="Applicant's Email"
                                            className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                        />
                                        {errors?.applicant_email && (
                                            <p className="mt-1 text-sm text-red-600">
                                                {errors.applicant_email}
                                            </p>
                                        )}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Status
                                        </label>
                                        <select
                                            name="status"
                                            id="status"
                                            value={data.status}
                                            onChange={(e) =>
                                                setData(
                                                    "status",
                                                    e.target.value as Status
                                                )
                                            }
                                            className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                        >
                                            <option
                                                className="text-gray-400"
                                                value="none"
                                            >
                                                Select...
                                            </option>
                                            <option value="applied">
                                                Applied
                                            </option>
                                            <option value="shortlisted">
                                                Shortlisted
                                            </option>
                                            <option value="interviewed">
                                                Interviewed
                                            </option>
                                            <option value="hired">Hired</option>
                                            <option value="rejected">
                                                Rejected
                                            </option>
                                        </select>
                                        {errors?.status && (
                                            <p className="mt-1 text-sm text-red-600">
                                                {errors["status.0"]}
                                            </p>
                                        )}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Upload Resume
                                        </label>

                                        <input
                                            type="text"
                                            value={data.resume_path}
                                            onChange={(e) =>
                                                setData(
                                                    "resume_path",
                                                    e.target.value
                                                )
                                            }
                                            placeholder="URL to applicant's resume"
                                            className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                        />
                                        {errors?.resume_path && (
                                            <p className="mt-1 text-sm text-red-600">
                                                {errors.resume_path}
                                            </p>
                                        )}
                                    </div>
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
                                        href={route("jobs.index")}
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

export default Create;
