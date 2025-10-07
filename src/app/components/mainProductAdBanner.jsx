import Image from "next/image";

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
                                                preHeaderFontColor = "8264e4",
                                                desc = "Incredibly powerful CPUs, GPUs, and an SSD with \n integrated I/O " +
                                                "will redefine your PlayStation experience."
                                            }) {

    return (
        <div
            className={`flex ${isImageLeft ? "flex-row" : "flex-row-reverse"} bg-gray-300 w-full h-full justify-center`}
            style={{backgroundColor: bgColor}}
        >
            <div className={"flex"}>
                <Image
                    src={imagePath}
                    alt={alt}
                    height={300}
                    width={300}
                    className={"object-cover"}
                />
            </div>
            <div className="flex flex-col justify-center p-8">
                <h3 className="text-2xl" style={{color: preHeaderFontColor}}> {preHeader} </h3>
                <div className="flex flex-row gap-2">
                    <span className="font-normal" style={{fontSize: '3rem', color: titleFontColor}}>{title}</span>
                    <span className="font-bold" style={{fontSize: '3rem', color: titleFontColor}}>{titleBoldSuffix}</span>
                </div>
                <p className="text-lg mt-2" style={{color: descFontColor}}>{desc}</p>
            </div>
        </div>
    )
}