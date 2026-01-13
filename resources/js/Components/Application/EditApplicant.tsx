import { JobProps } from "@/types/customTypes";
import { Edit3 } from "lucide-react";

const EditJob = ({ id }: { id: number }) => {
    return (
        <div>
            <a
                href={route("applications.edit", id)}
                className="mr-3 dark:hover:text-black font-bold dark:hover:bg-blue-300 items-center flex gap-x-3 rounded-md border px-3 py-2 dark:bg-slate-950 dark:text-white"
            >
                <Edit3 size={17} />
                <span>Edit</span>
            </a>
        </div>
    );
};

export default EditJob;
