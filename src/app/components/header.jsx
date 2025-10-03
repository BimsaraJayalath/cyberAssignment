'use client'
import LogoDark from "./logoDark"
import Image from "next/image";
import SubNavButton from "./subnavButton";
import SubNavDivider from "./subnavDivider";
import ProductAdBanner from "@/app/components/productAdBanner";
export default function Header(){

    return(
        <>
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
            <div className="flex-row bg-[#2E2E2E] items-center justify-center hidden md:flex">
                <SubNavButton
                    imagePath="/Phones.svg"
                    text="Phones"
                    alt="Phone Icon"
                />
                <SubNavDivider />
                <SubNavButton
                    imagePath="/Computers.svg"
                    text="Computers"
                    alt="Computer Icon"
                />
                <SubNavDivider />
                <SubNavButton
                    imagePath="/Smart Watches.svg"
                    text="Smart Watches"
                    alt="Smart Watch Icon"
                />
                <SubNavDivider />
                <SubNavButton
                    imagePath="/Cameras.svg"
                    text="Cameras"
                    alt="Camera Icon"
                />
                <SubNavDivider />
                <SubNavButton
                    imagePath="/Headphones.svg"
                    text="Headphones"
                    alt="Headphone Icon"
                />
                <SubNavDivider />
                <SubNavButton
                    imagePath="/Gaming.svg"
                    text="Gaming"
                    alt="Gaming Icon"
                />
            </div>
        </header>
        <main>
            <div className={"grid grid-cols-2 h-[300px]"}>
                <div className={'grid grid-cols-1'}>
                    <ProductAdBanner/>
                    <div className={'grid grid-cols-2'}>
                        <ProductAdBanner
                        title={"Apple AirPods Max"}
                        desc={"Computational audio. Listen, it's powerful"}
                        imagePath={"/AirPods Max.png"}
                        />
                        <ProductAdBanner
                        title={"Apple Vision Pro"}
                        desc={"An immersive way to experience entertainment"}
                        imagePath={"/Apple Vision Pro.png"}
                        />
                    </div>
                </div>
                <ProductAdBanner
                    title={"Macbook Air"}
                    desc={"The new 15-inch Macbook Air makes room for more of what you love with a spacious Liquid Retina display"}
                    imagePath={"/Macbook Pro 14.png"}
                    isImageLeft={false}/>
                Product Component Goes here
            </div>

        </main>
        </>

    );
}