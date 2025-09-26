'use client'
import LogoDark from "./logoDark"
import Image from "next/image";
import { useState } from "react";
export default function Header(){

    const [mobileOpen, setMobileOpen] = useState(false);

    return(
        <header className="flex justify-center items-center p-4 bg-[#FFFFFF] text-black">
            <div className="mr-8">
                <LogoDark/>
            </div>

            <div className="hidden md:flex flex-row items-center space-x-6">
                <div className="flex flex-row items-center bg-[#F5F5F5] w-[433px] h-[56px] px-4 rounded-xl">
                    <Image
                        src = "/SearchIcon.png"
                        alt = "Search Icon"
                        width={24}
                        height={24}
                    />
                    <span className="ml-2 text-lg text-[#656565] font-normal">Search</span>
                </div>
                <div className="hidden md:flex flex-row items-center w-[351px] h-[19px] m-4">
                    <button className={"headerBtn"}> Home </button>
                    <button className={"headerBtn"}> About </button>
                    <button className={"headerBtn"}> Contact Us </button>
                    <button className={"headerBtn"}> Blog </button>
                </div>
                <div className="flex justify-around flex-row items-center w-[144px] h-[32px] m-4">
                    <button>
                        <Image
                            src = "/Favorites.png"
                            alt = "Favorites Icon"
                            width={32}
                            height={32}
                        />
                    </button>
                    <button>
                        <Image
                            src = "/Cart.png"
                            alt = "Favorites Icon"
                            width={32}
                            height={32}
                        />
                    </button>
                    <button>
                        <Image
                            src = "/User.png"
                            alt = "Favorites Icon"
                            width={32}
                            height={32}
                        />
                    </button>
                </div>
            </div>
            <button className="flex md:hidden text-3xl"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    >
                ☰
            </button>
        </header>
    )
}