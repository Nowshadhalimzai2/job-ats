import { JobProps } from "@/types/customTypes";
import { Clock, MapPin } from "lucide-react";
import { BiMoney } from "react-icons/bi";
import { GrStatusCritical, GrStatusGood } from "react-icons/gr";
import { MdDescription } from "react-icons/md";
import { PiHandbagFill } from "react-icons/pi";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import ApplicationLogo from "@/Components/ApplicationLogo";
import EditJob from "@/Components/Job/EditJob";
import DeleteJob from "@/Components/Job/DeleteJob";

const Show = ({ job }: { job: JobProps }) => {
    console.log("job count: ", job);

    return (
        <div className="min-h-screen pb-12">
            <AuthenticatedLayout
                header={
                    <h2 className="text-black dark:text-white">Show Job</h2>
                }
            >
                <div className="mx-auto flex items-center max-w-[35rem] px-0 md:px-8 py-4 dark:bg-slate-900">
                    <div className="Card rounded-md shadow-md border px-4 py-5 dark:bg-slate-950 text-gray-400">
                        <div className="flex justify-between items-start px-2 mb-4">
                            <div className="flex gap-x-3 w-full">
                                <h1 className="text-xl ">
                                    <PiHandbagFill
                                        className="text-amber-700"
                                        size={35}
                                    />
                                </h1>
                                <div className=" flex items-center w-full justify-between">
                                    <span className="text-gray-800 dark:text-white font-bold text-2xl">
                                        {job.title}
                                    </span>
                                    <div className="flex flex-col">
                                        <span className="text-5xl text-amber-950 dark:text-white font-extrabold">
                                            {job.applications_count}
                                        </span>
                                        <span className="text-sm">
                                            Applications
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className=" flex flex-col divide-y-2 mt-8 gap-y-4 px-4">
                            <span className="flex text-slate-900 gap-x-4 items-center">
                                <MapPin className="" />

                                {job.location}
                            </span>
                            <span className="flex text-slate-900 gap-x-4 items-center ">
                                <BiMoney size={25} className="text-green-500" />
                                {job.salary}
                            </span>
                            <span className="flex text-slate-900 gap-x-4  items-center ">
                                <Clock className="" />
                                {job.closing_date}
                            </span>
                            <span className="flex text-slate-900 gap-x-4 items-center">
                                {(
                                    Array.isArray(job.status)
                                        ? job.status.includes("open")
                                        : job.status === "open"
                                ) ? (
                                    <GrStatusGood
                                        className="text-green-500"
                                        size={25}
                                    />
                                ) : (
                                    <GrStatusCritical
                                        size={25}
                                        className="text-red-500"
                                    />
                                )}

                                {Array.isArray(job.status)
                                    ? job.status.join(", ")
                                    : job.status}
                            </span>
                            {/* 0000 */}
                            <span className="flex text-slate-900 gap-x-4 py-8">
                                <MdDescription size={50} />
                                {job.description}
                            </span>
                        </div>
                    </div>
                </div>
                <div className="flex items-center justify-center gap-x-4 pb-8">
                    <EditJob jobId={job.id} />
                    <DeleteJob id={job.id} />
                </div>
            </AuthenticatedLayout>
        </div>
    );
};

export default Show;
