import { Balloon, Handbag, User } from "lucide-react";
import React from "react";
import { IconType } from "react-icons";
import { BiHappy } from "react-icons/bi";
import { CgShortcut } from "react-icons/cg";
import { FaDiagramSuccessor, FaStoreSlash } from "react-icons/fa6";
import { FcCancel } from "react-icons/fc";
import { MdAppShortcut } from "react-icons/md";
import { RiEjectFill } from "react-icons/ri";
import { TbCancel } from "react-icons/tb";
interface Props {
    value: string | number;
    text: string;
}
const Card = ({ value, text }: Props) => {
    return (
        <div className=" bg-slate-300 hover:scale-100 dark:bg-white/5 dark:border-gray-600 ">
            <div className="border rounded-md flex flex-col items-center px-6 gap-y-3 py-16 hover:bg-black/5 ">
                <span className="text-4xl font-semibold dark:text-white">
                    {value}
                </span>
                <div className="flex flex-col justify-center items-center gap-y-2">
                    <span className="text-lg dark:text-white">{text}</span>

                    <span className="dark:text-yellow-900">
                        {text == "Hired" ? (
                            <BiHappy size={30} />
                        ) : text == "Rejected" ? (
                            <TbCancel size={30} />
                        ) : text == "Total Applications" ? (
                            <User />
                        ) : (
                            <Handbag size={30} />
                        )}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default Card;
