import { JobProps } from "@/types/customTypes";
import { useState } from "react";

const Search = ({ jobs }: { jobs: JobProps }) => {
    const [searchTerm, setSearchTerm] = useState<string>("");
    return <div></div>;
};

export default Search;
