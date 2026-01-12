import { ApplicationProps } from "@/types/customTypes";
import { MdDescription } from "react-icons/md";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import DeleteApplicant from "@/Components/Application/DeleteApplicant";
import EditApplicant from "@/Components/Application/EditApplicant";
const Show = ({ applicant }: { applicant: ApplicationProps }) => {
    return (
        <div className="min-h-screen pb-12">
            <AuthenticatedLayout
                header={
                    <h2 className="text-black dark:text-white">
                        Show Applicant
                    </h2>
                }
            >
                <div className="max-w-2xl mx-auto m-4 dark:bg-slate-900">
                    <div className="Card rounded-md shadow-md border px-4 py-5 dark:bg-slate-950 text-gray-400">
                        <div className="flex justify-between items-start px-2 mb-4">
                            <div className="flex gap-x-3 w-full">
                                <h1 className="">Name</h1>
                                <div className=" flex items-center w-full justify-between">
                                    <span className="text-gray-800 dark:text-white font-bold text-2xl">
                                        {applicant.applicant_name}
                                    </span>
                                    {/* <div className="flex flex-col">
                                        <span className="text-5xl text-amber-950 dark:text-white font-extrabold">
                                            45
                                        </span>
                                        <span className="text-sm">
                                            Applications
                                        </span>
                                    </div> */}
                                </div>
                            </div>
                        </div>
                        <div className=" flex flex-col divide-y-2 mt-8 gap-y-4 px-4">
                            <span className="flex gap-x-4 items-center">
                                <span className="text-gray-200">Email</span>

                                {applicant.applicant_email}
                            </span>
                            <span className="flex gap-x-4 items-center ">
                                <span className="text-gray-200">Status</span>
                                {applicant.status}
                            </span>
                            <span className="flex gap-x-4  items-center ">
                                <span className="text-gray-200">CV URL</span>
                                {applicant.resume_path}
                            </span>

                            {/* 0000 */}
                            <span className="flex gap-x-4 py-8">
                                <span className="text-gray-200">
                                    Applied For
                                </span>
                                <a
                                    href={route(
                                        "jobs.show",
                                        applicant.my_job.id
                                    )}
                                >
                                    {applicant.my_job.title}
                                </a>
                            </span>
                        </div>
                    </div>
                </div>
                <div className="flex items-center justify-center gap-x-4 pb-8">
                    <EditApplicant id={applicant.id} />
                    <DeleteApplicant id={applicant.id} />
                </div>
            </AuthenticatedLayout>
        </div>
    );
};

export default Show;
