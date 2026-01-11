import { JobProps } from "@/types/customTypes";
import React from "react";
interface Props {
    setJobs: React.Dispatch<React.SetStateAction<JobProps[]>>;
    jobs: JobProps[];
}
const FilterOption = ({ jobs, setJobs }: Props) => {
    let allJobs = jobs;
    const filter = (el: HTMLInputElement | null) => {
        if (!el) return;
        if ((el as any).__filterInit) return ((el as any).__filterInit = true);
        const radios = document.getElementsByName(
            "filter"
        ) as NodeListOf<HTMLInputElement>;
        const getSalary = (j: any) =>
            +(
                j.salary ??
                j.salary_min ??
                j.salaryMin ??
                j.minSalary ??
                j.salaryRange?.min ??
                j.salaryRange?.from ??
                0
            );
        const handler = (ev: Event) => {
            const target = ev.currentTarget as HTMLInputElement;
            if (!target.checked) return;
            if (target.value === "salary") {
                setJobs([...jobs].sort((a, b) => getSalary(b) - getSalary(a)));
            } else if (target.value === "active") {
                setJobs(jobs.filter((j: any) => j.status === "open"));
            }
        };
        radios.forEach((r) => r.addEventListener("change", handler));
    };

    return (
        <div className="absolute  divide-y-2 space-y-4 rounded-md  bg-gray-100 top-5 right-14 border border-gray-400 dark:bg-gray-800  p-6">
            <div className="flex items-center gap-x-3">
                <label htmlFor="filter-salary" className="text-sm">
                    Salary
                </label>
                <input
                    type="radio"
                    id="filter-salary"
                    name="filter"
                    value="salary"
                    className="TopSalary"
                    ref={filter}
                />
            </div>
            <div className="flex items-center gap-x-3">
                <label htmlFor="filter-active" className="text-sm">
                    Active
                </label>
                <input
                    type="radio"
                    id="filter-active"
                    name="filter"
                    value="active"
                    className="ActiveJobs"
                />
            </div>
        </div>
    );
};
export default FilterOption;
