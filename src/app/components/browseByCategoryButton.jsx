import Image from "next/image";

export default function BrowseByCategoryButton({
                                                   iconPath = "/Gaming.svg"
                                                   , name = "Gaming"
                                               }) {
    return (
        <button>
            <div
                className={"h-[128px] w-[163px] rounded-xl bg-[#EDEDED] flex flex-col justify-center items-center cursor-pointer hover:bg-gray-500"}>
                <Image src={iconPath}
                       height={48}
                       width={48}
                       alt={name}/>
                <span className={"text-black"}>{name}</span>
            </div>
        </button>
    )
}