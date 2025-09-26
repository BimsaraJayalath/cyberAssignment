import LogoDark from "./logoDark"
import Image from "next/image";

export default function Header(){
    return(
        <header className="flex justify-center items-center p-4 bg-[#FFFFFF] text-black">
            <div className="mr-8">
                <LogoDark/>
            </div>

            <div className="flex flex-row items-center bg-[#F5F5F5] w-[433px] h-[56px] px-4 rounded-xl">
                <Image
                    src = "/SearchIcon.png"
                    alt = "Search Icon"
                    width={24}
                    height={24}
                />
                <span className="ml-2 text-lg text-[#656565] font-normal">Search</span>
            </div>
            <div className="flex flex-row items-center w-[351px] h-[19px]">
                <button> Home </button>
                <button> About </button>
            </div>
        </header>
    )
}