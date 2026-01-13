import { ApplicationProps } from "@/types/customTypes";
import {
    MdAlternateEmail,
    MdAttachEmail,
    MdDescription,
    MdEmail,
} from "react-icons/md";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import DeleteApplicant from "@/Components/Application/DeleteApplicant";
import EditApplicant from "@/Components/Application/EditApplicant";
import { TfiEmail } from "react-icons/tfi";
import { RxResume } from "react-icons/rx";
import { GrResume } from "react-icons/gr";
const Show = ({ applicant }: { applicant: ApplicationProps }) => {
    return (
        <div className="min-h-screen pb-12">
            <AuthenticatedLayout
                header={
                    <div className="flex justify-between space-x-5">
                        <h2 className="text-xl font-semibold leading-tight dark:text-white text-gray-800 ">
                            {applicant.applicant_name}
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
                <div className="max-w-2xl mx-auto m-4 dark:bg-slate-900">
                    <div className="Card rounded-md shadow-md border px-4 py-5 dark:bg-slate-950 text-gray-400">
                        <div className=" flex flex-col divide-y-2 mt-8 gap-y-4 px-4">
                            <span className="flex dark:text-gray-200 text-slate-900 gap-x-4 items-center">
                                <span className="dark:text-gray-200 ">
                                    <MdEmail size={25} />
                                </span>

                                {applicant.applicant_email}
                            </span>
                            <span className="flex dark:text-gray-200 text-slate-900 gap-x-4 items-center ">
                                <span className="dark:text-gray-200 ">
                                    Status
                                </span>
                                {applicant.status}
                            </span>
                            <span className="flex dark:text-gray-200 text-slate-900 gap-x-4  items-center ">
                                <span className="dark:text-gray-200 ">
                                    CV URL
                                </span>
                                {applicant.resume_path}
                            </span>

                            {/* 0000 */}
                            <span className="flex dark:text-gray-200 text-slate-900 gap-x-4 py-8">
                                <span className="dark:text-gray-200 ">
                                    Applied For
                                </span>
                                <a
                                    href={route(
                                        "jobs.show",
                                        applicant.my_job.id
                                    )}
                                    className="hover:text-blue-500 text-blue-300 font-bold text-lg"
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
