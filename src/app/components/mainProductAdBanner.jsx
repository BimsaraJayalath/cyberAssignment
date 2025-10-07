import Image from "next/image";
import ShopNowButton from "./shopNowButton";

export default function MainProductAdBanner({
                                                bgColor = "#FFFFFF",
                                                imagePath = "/PlayStation.png",
                                                isImageLeft = true,
                                                alt = "Image of Playstation 5",
                                                title = "Playstation 5",
                                                titleBoldSuffix = "Pro",
                                                preHeader = "Pro.Beyond.",
                                                titleFontColor = "#FFFFFF",
                                                descFontColor = "#7a777c",
                                                preHeaderFontColor = "#7a777c",
                                                desc = "Incredibly powerful CPUs, GPUs, and an SSD with \n integrated I/O " +
                                                "will redefine your PlayStation experience."
                                            }) {

    return (
        <div
            className={`flex flex-col-reverse ${isImageLeft ? "md:flex-row" : "md:flex-row-reverse"} bg-gray-300 w-full h-full justify-center`}
            style={{backgroundColor: bgColor}}
        >
            <div className={"flex justify-center"}>
                <Image
                    src={imagePath}
                    alt={alt}
                    height={300}
                    width={300}
                    className={"object-cover"}
                />
            </div>
            <div className="flex flex-col justify-center align-top md:items-start md:align-middle p-8">
                <h3
                    className="text-2xl"
                    style={{
                        color: preHeaderFontColor,
                        fontFamily: 'var(--font-inter)'
                    }}
                >
                    {preHeader}
                </h3>
                <div className="flex flex-row gap-2">
                    <span
                        className="font-normal"
                        style={{
                            fontSize: '3rem',
                            color: titleFontColor,
                            fontFamily: 'var(--font-figtree)'
                        }}
                    >
                        {title}
                    </span>
                    <span
                        className="font-bold"
                        style={{
                            fontSize: '3rem',
                            color: titleFontColor,
                            fontFamily: 'var(--font-roboto)'
                        }}
                    >
                        {titleBoldSuffix}
                    </span>
                </div>
                <p
                    className="mb-4"
                    style={{
                        fontSize: '1rem',
                        color: descFontColor,
                        fontFamily: 'var(--font-inter)'
                    }}
                >
                    {desc}
                </p>
                <ShopNowButton
                    isDark={true}/>
            </div>
        </div>
    )
}