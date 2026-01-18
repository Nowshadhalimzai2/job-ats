import { FilterIcon } from "lucide-react";
interface Props {
    statusFilter: string;
    setStatusFilter: React.Dispatch<React.SetStateAction<string>>;
    className?: string;
}

const Filter = ({ className, statusFilter, setStatusFilter }: Props) => {
    return (
        <div className={className}>
            <div className="FilterSection max-w-4xl  py-6 rounded-md mx-auto">
                <div className="">
                    <FilterIcon className="dark:text-white" />
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-700 
             bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 
             shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                    >
                        <option value="">All statuses</option>
                        <option value="applied">Applied</option>
                        <option value="shortlisted">Shortlisted</option>
                        <option value="interviewed">Interviewed</option>
                        <option value="hired">Hired</option>
                        <option value="rejected">Rejected</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default Filter;
