import Image from "next/image";
import ShopNowButton from "./shopNowButton";

export default function ProductAdBanner({
                                            bgColor = "#FFFFFF",
                                            imagePath = "/PlayStation.png",
                                            mobileImagePath = null,
                                            isImageLeft = true,
                                            isShopNowButton = false,
                                            isShopNowButtonDark = false,
                                            titleBoldSuffix = "",
                                            titleFontColor = "#000000",
                                            descFontColor = "#7a777c",
                                            alt = "Image of Playstation 5",
                                            title = "Playstation 5",
                                            desc = "Incredibly powerful CPUs, GPUs, and an SSD with \n integrated I/O " +
                                            "will redefine your PlayStation experience."
                                        }) {

    return (
        <div
            className={`flex flex-col items-center ${isImageLeft ? "md:flex-row" : "md:flex-row-reverse"} bg-gray-300 w-full md:h-max-300`}
            style={{backgroundColor: bgColor}}
        >
            <div className={"flex"}>
                {/* Mobile Image - Hidden on medium screens and up */}
                {mobileImagePath && (
                    <Image
                        src={mobileImagePath}
                        alt={alt}
                        height={300}
                        width={300}
                        className={"object-cover md:hidden"}
                    />
                )}

                {/* Desktop Image - Hidden on mobile, shown on medium screens and up */}
                <Image
                    src={imagePath}
                    alt={alt}
                    height={300}
                    width={300}
                    className={`object-contain ${mobileImagePath ? 'hidden md:block' : ''}`}
                />
            </div>
            <div className="flex flex-col justify-center items-center md:items-start p-8 text-black">
                <div className={"flex flex-row"}>
                    <h1 className="mr-2 text-2xl" style={{color: titleFontColor}}>{title}</h1>
                    <h1 className="font-bold text-2xl align-bottom"
                        style={{color: titleFontColor}}>{titleBoldSuffix}</h1>
                </div>
                <p className="mt-2 mb-4 text-center md:text-start"
                   style={{color: descFontColor, fontSize: '0.75rem'}}>{desc}</p>
                {isShopNowButton && <ShopNowButton isDark={isShopNowButtonDark}/>}
            </div>
        </div>
    )
}