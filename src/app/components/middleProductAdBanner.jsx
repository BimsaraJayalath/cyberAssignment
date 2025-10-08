import Image from "next/image";
import ShopNowButton from "./shopNowButton";

export default function MiddleProductAdBanner(imgPath = "/iPad Pro.png", title = "Ipad Pro", desc = "iPad combines a magnificient 10.2-inch Retina display, incredible performance, multitasking and ease of use.") {
    return (
        <div className={"flex flex-col text-black items-center"}>
            <Image
                src={"/iPad Pro.png"}
                alt={"image of iPad Pro"}
                width={360}
                height={360}
            />
            <span>{title}</span>
            <span>{desc}</span>
            <ShopNowButton
                isDark={false}/>
            <div id={"Carousel Buttons"}>
                <button>-</button>
            </div>
        </div>
    )
}