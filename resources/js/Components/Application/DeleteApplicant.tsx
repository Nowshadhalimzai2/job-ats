import { FiDelete } from "react-icons/fi";

const DeleteJob = ({ id }: { id: number }) => {
    const token =
        typeof document !== "undefined"
            ? (
                  document.querySelector(
                      'meta[name="csrf-token"]'
                  ) as HTMLMetaElement | null
              )?.getAttribute("content") || ""
            : "";

    return (
        <form
            action={route("applications.destroy", id)}
            method="post"
            className="mr-3 font-bold dark:hover:text-black dark:hover:bg-red-300 items-center flex gap-x-3 rounded-md border px-3 py-2 dark:bg-slate-950 dark:text-white"
        >
            <input type="hidden" name="_method" value="delete" />
            <input type="hidden" name="_token" value={token} />
            <FiDelete />
            <button type="submit">Delete</button>
        </form>
    );
};

export default DeleteJob;
