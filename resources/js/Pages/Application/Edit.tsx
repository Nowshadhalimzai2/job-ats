import Authenticated from "@/Layouts/AuthenticatedLayout";
import { ApplicationProps } from "@/types/customTypes";
import { useForm } from "@inertiajs/react";
type Status = "applied" | "shortlisted" | "interviewed" | "hired" | "rejected";
const edit = ({ applicant }: { applicant: ApplicationProps }) => {
    const { data, setData, errors, put, processing } = useForm({
        name: applicant.applicant_name,
        email: applicant.applicant_email,
        status: applicant.status,
        resume_path: applicant.resume_path,
    });
    return (
        <div>
            <Authenticated>
                <div className="py-6">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="bg-white dark:bg-slate-950 shadow sm:rounded-lg p-6">
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    put(
                                        route(
                                            "applications.update",
                                            applicant.id
                                        )
                                    );
                                }}
                                className="space-y-6"
                            >
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Applicant Name
                                        </label>
                                        <input
                                            type="text"
                                            value={data.name}
                                            onChange={(e) =>
                                                setData("name", e.target.value)
                                            }
                                            className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                        />
                                        {errors?.name && (
                                            <p className="mt-1 text-sm text-red-600">
                                                {errors.name}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Email
                                        </label>
                                        <input
                                            type="text"
                                            value={data.email}
                                            onChange={(e) =>
                                                setData("email", e.target.value)
                                            }
                                            className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                        />
                                        {errors?.email && (
                                            <p className="mt-1 text-sm text-red-600">
                                                {errors.email}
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
                                        >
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
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Description
                                    </label>
                                    <textarea
                                        value={data.resume_path}
                                        onChange={(e) =>
                                            setData(
                                                "resume_path",
                                                e.target.value
                                            )
                                        }
                                        rows={6}
                                        className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                    />
                                    {errors?.resume_path && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.resume_path}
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
                                        href={route(
                                            "applications.show",
                                            applicant.id
                                        )}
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
