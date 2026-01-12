import { ApplicationProps } from "@/types/customTypes";
import { Clock, LocateIcon } from "lucide-react";
import { BsCash } from "react-icons/bs";
import { CgPathCrop } from "react-icons/cg";
import { MdDescription, MdEmail } from "react-icons/md";

const ApplicationList = ({
    applications,
}: {
    applications: ApplicationProps[];
}) => {
    return (
        <div>
            <div className="mt-6 gap-y-3 max-w-4xl mx-auto">
                {applications.map((application) => (
                    <a
                        href={route("applications.show", application.id)}
                        key={application.id}
                        className=""
                    >
                        <div className="bg-white space-y-3 dark:bg-slate-950 border dark:border-gray-400 dark:hover:shadow-white shadow-md hover:shadow-gray-900 rounded-lg mb-3 p-4">
                            <h2 className="text-xl font-bold dark:text-white text-gray-800 pb-3">
                                {application.applicant_name}
                            </h2>
                            <p className="text-gray-600 items-center flex gap-x-4 dark:text-gray-300">
                                <MdEmail size={20} />
                                {application.applicant_email}
                            </p>
                            <p className="text-gray-600 flex gap-x-4 items-center dark:text-gray-300">
                                <CgPathCrop
                                    size={20}
                                    className="text-green-500"
                                />
                                {application.resume_path}
                            </p>
                            <p className="text-gray-600 flex items-start gap-x-4 dark:text-gray-300">
                                <MdDescription size={20} />{" "}
                                <p>{application.status}</p>
                            </p>
                            <div className="text-gray-600 flex items-center gap-x-4 dark:text-gray-300">
                                <Clock size={20} />
                                Closing Date: {application.my_job_id}
                            </div>
                        </div>
                    </a>
                ))}
            </div>
        </div>
    );
};

export default ApplicationList;
