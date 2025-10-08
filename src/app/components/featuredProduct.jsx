import Image from "next/image";

export default function FeaturedProduct({
                                            imgPath = "/FP iPhone14Pro.png",
                                            imgAlt = "Image of iPhone",
                                            desc = "Apple iPhone 14 Pro Max 128GB",
                                            price = 900
                                        }) {
    return (
        <div className={"flex flex-col"}>
            <Image
                src={"/Favorites.png"}
                alt={"Like Item"}
                width={32}
                height={32}/>
            <Image
                src={imgPath}
                alt={imgAlt}
                width={104}
                height={104}/>
            <span className={"text-black"}>{desc}</span>
            <span className={"text-black"}>${price}</span>
            <button className={"cursor-pointer bg-black rounded-xl text-white"}>Buy Now</button>
        </div>
    )
}