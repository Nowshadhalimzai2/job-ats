import { JobProps } from "@/types/customTypes";
import { FilterIcon } from "lucide-react";
import { useEffect, useState } from "react";
interface Props {
    setJobs: React.Dispatch<React.SetStateAction<JobProps[]>>;
    jobs: JobProps[];
    className?: string;
}

const Filter = ({ jobs, setJobs, className }: Props) => {
    const [filterBasedOn, setFilterBasedOn] = useState<string>("");
    // const [sortOption, setSortOption] = useState<string>("");
    const allJobs: JobProps[] = jobs;
    const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        console.log("entered");

        const value = e.target.value;
        setFilterBasedOn(value);

        if (value === "salary") {
            const sorted = [...jobs].sort(
                (a, b) => Number(a.salary) - Number(b.salary)
            );
            setJobs(sorted);
        } else if (value === "open") {
            const filtered = jobs.filter((job) => job.status === "open");
            setJobs(filtered);
        } else {
            setJobs(allJobs); // reset to original order
        }
    };

    // 00000000000000000000000000000000000000000000

    // 00000000000000000000000000000000000000000000

    return (
        <div className={className}>
            <div className="FilterSection max-w-4xl  py-6 rounded-md mx-auto">
                <div className="">
                    <FilterIcon className="dark:text-white" />
                    <select
                        value={filterBasedOn}
                        onChange={(e) => handleSortChange(e)}
                        className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-700 
             bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 
             shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                    >
                        <option value="">All Jobs</option>
                        <option value="open">Active</option>
                        <option value="salary">Salary</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default Filter;
