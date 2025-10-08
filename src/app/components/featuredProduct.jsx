import Image from "next/image";

export default function FeaturedProduct({
                                            imgPath = "/FP iPhone14Pro.png",
                                            imgAlt = "Image of iPhone",
                                            desc = "Apple iPhone 14 Pro Max 128GB Deep Purple (M!TSGTW)",
                                            price = 900
                                        }) {
    return (
        <div className={"flex flex-col bg-[#dedede] rounded-xl h-[352]"}>
            <div className={"place-items-end"}>
                <button className={"cursor-pointer hover:scale-110"}><Image
                    src={"/Favorites.png"}
                    alt={"Like Item"}
                    width={32}
                    height={32}/>
                </button>
            </div>
            <div className={"flex flex-col items-center"}>
                <Image
                    src={imgPath}
                    alt={imgAlt}
                    width={104}
                    height={104}/>
                <span className={"text-black text-2xl text-center line-clamp-2 w-[75%]"}>{desc}</span>
                <span className={"text-black text-3xl py-3 font-bold"}>${price}</span>
                <button className={"cursor-pointer bg-black rounded-xl text-white py-4 px-8 hover:bg-gray-500"}>Buy Now
                </button>
            </div>
        </div>
    )
}