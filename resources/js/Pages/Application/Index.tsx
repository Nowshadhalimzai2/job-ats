import TextInput from "@/Components/TextInput";
import Authenticated from "@/Layouts/AuthenticatedLayout";
import { ApplicationProps } from "@/types/customTypes";
import { Clock, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { CgPathCrop } from "react-icons/cg";
import { MdDescription, MdEmail } from "react-icons/md";

const Index = ({ applications }: { applications: ApplicationProps[] }) => {
    const [applicants, setApplicants] = useState<ApplicationProps[]>(
        () => applications
    );
    const [searchTerm, setSearchTerm] = useState<string>("");

    useEffect(() => {
        if (searchTerm === "") {
            setApplicants(applications);
        } else {
            const filteredJApplicants = applicants.filter(
                (applicant) =>
                    applicant.applicant_name
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase()) ||
                    applicant.applicant_email
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase())
            );
            setApplicants(filteredJApplicants);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchTerm]);

    return (
        <Authenticated
            header={
                <div className="flex justify-between space-x-5">
                    <h2 className="text-xl font-semibold leading-tight dark:text-white text-gray-800 ">
                        Applicants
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
            <div>
                {/*==================== Applicants search section =================*/}
                <section className=" flex flex-col max-w-4xl mx-auto  z-0">
                    <div className="relative">
                        <Search className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-gray-400 " />
                        <TextInput
                            onChange={(
                                e: React.ChangeEvent<HTMLInputElement>
                            ) => setSearchTerm(e.target.value)}
                            className="h-12 w-full px-3 pl-10 dark:bg-white/15 rounded-md"
                            placeholder="Search Applicants based on name and email"
                            tabIndex={1}
                        />
                    </div>
                </section>

                <div className="mt-6 gap-y-3 max-w-4xl mx-auto">
                    {applications.map((applicant) => (
                        <a
                            href={route("applications.show", applicant.id)}
                            key={applicant.id}
                            className=""
                        >
                            <div className="bg-white space-y-3 dark:bg-slate-950 border dark:border-gray-400 dark:hover:shadow-white shadow-md hover:shadow-gray-900 rounded-lg mb-3 p-4">
                                <h2 className="text-xl font-bold dark:text-white text-gray-800 pb-3">
                                    {applicant.applicant_name}
                                </h2>
                                <div className="text-gray-600 items-center flex gap-x-4 dark:text-gray-300">
                                    <MdEmail size={20} />
                                    {applicant.applicant_email}
                                </div>
                                <div className="text-gray-600 flex gap-x-4 items-center dark:text-gray-300">
                                    <CgPathCrop
                                        size={20}
                                        className="text-green-500"
                                    />
                                    {applicant.resume_path}
                                </div>
                                <div className="text-gray-600 flex items-start gap-x-4 dark:text-gray-300">
                                    <MdDescription size={20} />{" "}
                                    <div>{applicant.status}</div>
                                </div>
                                <div className="text-gray-600 flex items-center gap-x-4 dark:text-gray-300">
                                    <Clock size={20} />
                                    {/* Closing Date: {application.job.title} */}
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </Authenticated>
    );
};

export default Index;
