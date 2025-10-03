'use client'
import LogoDark from "./logoDark"
import Image from "next/image";
import SubNavButton from "./subnavButton";
export default function Header(){

    return(
        <header className="flex flex-col">
            {/* Main Header */}
            <div  className="flex justify-between md:justify-center p-4 bg-[#FFFFFF] text-black">
                {/* Logo div */}
                <div className="mr-8 flex items-center">
                    <LogoDark/>
                </div>
                {/* Desktop Header Box */}
                <div className="flex-1 hidden md:flex items-center space-x-6 justify-center">
                    {/* Search Box */}
                    <div className="flex flex-1 items-center bg-[#F5F5F5] max-w-[433px] h-[56px] px-4 rounded-xl ">
                        <Image
                            src = "/SearchIcon.png"
                            alt = "Search Icon"
                            width={24}
                            height={24}
                        />
                        <span className="ml-2 text-lg text-[#656565] font-normal">Search</span>
                    </div>
                    {/* Buttons Nav */}
                    <div className="flex m-4">
                        <button className={"headerBtn"}> Home </button>
                        <button className={"headerBtn"}> About </button>
                        <button className={"headerBtn"}> Contact Us </button>
                        <button className={"headerBtn"}> Blog </button>
                    </div>
                    {/* Buttons Fav*/}
                    <div className="flex justify-around items-center max-w-[144px] h-[32px] m-4">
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
                {/* Mobile Hamburger Button */}
                <button className="md:hidden text-3xl">
                    ☰
                </button>
            </div>
            {/* Sub Nav Header */}
            <div className="flex flex-row bg-gray-700 h-[81px] items-center justify-center">
                <SubNavButton
                image="/globe.svg"
                text="Computers"
                alt="Computers Icon"
                />
                <SubNavButton
                    image="/globe.svg"
                    text="Computers"
                    alt="Computers Icon"
                />
            </div>
        </header>
    );
}