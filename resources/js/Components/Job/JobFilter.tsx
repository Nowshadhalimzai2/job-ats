import { Filter } from "lucide-react";
import React, { useState } from "react";
import FilterOption from "./FilterOption";
import { CgClose } from "react-icons/cg";
import { ApplicationProps, JobProps } from "@/types/customTypes";

interface Props {
    setJobs: React.Dispatch<React.SetStateAction<JobProps[]>>;
    jobs: JobProps[];
}
const JobFilter = ({ jobs, setJobs }: Props) => {
    const [showFilterOptions, setShowFilterOptions] = useState<boolean>(false);
    return (
        <div className="Filter relative px-8 z-10">
            {!showFilterOptions && (
                <Filter
                    onClick={() => setShowFilterOptions((pre) => !pre)}
                    className="hover:text-blue-500 "
                />
            )}

            {showFilterOptions && (
                <div>
                    <FilterOption jobs={jobs} setJobs={setJobs} />{" "}
                    <CgClose
                        size={30}
                        onClick={() => setShowFilterOptions((pre) => !pre)}
                        className="hover:text-blue-500 "
                    />
                </div>
            )}
        </div>
    );
};

export default JobFilter;
