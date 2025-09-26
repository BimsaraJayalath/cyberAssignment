'use client'
import LogoDark from "./logoDark"
import Image from "next/image";
import {useState, useEffect} from "react";
export default function Header(){

    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        handleResize();
        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return(
        <header className="flex items-center p-4 bg-[#FFFFFF] text-black">
            <div className="mr-8">
                <LogoDark/>
            </div>

            {!isMobile && (
                <div className="hidden md:flex flex-row items-center space-x-6">
                    <div className="flex flex-row items-center bg-[#F5F5F5] max-w-[433px] h-[56px] px-4 rounded-xl flex-1 ">
                        <Image
                            src = "/SearchIcon.png"
                            alt = "Search Icon"
                            width={24}
                            height={24}
                        />
                        <span className="ml-2 text-lg text-[#656565] font-normal">Search</span>
                    </div>
                    <div className="hidden md:flex flex-row items-center flex-1 max-w-[351px] h-[19px] m-4">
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
            )}
            {isMobile && (
                <button className="md:hidden text-3xl">
                    ☰
                </button>
            )}
        </header>
    );
}