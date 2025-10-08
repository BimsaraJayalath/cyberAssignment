import Image from "next/image";
import ShopNowButton from "./shopNowButton";
import CarouselButton from "./carouselButton";

export default function MiddleProductAdBanner(imgPath = "/iPad Pro.png", title = "Ipad Pro", desc = "iPad combines a magnificient 10.2-inch Retina display, incredible performance, multitasking and ease of use.") {
    return (
        <div className={"flex flex-col text-black items-center"}>
            <Image
                src={"/iPad Pro.png"}
                alt={"image of iPad Pro"}
                width={360}
                height={360}
            />
            <span className={"my-2"} style={{fontSize: '3.5rem'}}>{title}</span>
            <span className={"text-[#909090] text-xl w-[80%] mb-8"}>{desc}</span>
            <ShopNowButton
                isDark={false}/>
            <div id={"Carousel Buttons"} className={"flex flex-row gap-2 m-4"}>
                <CarouselButton
                    isSelected={false}/>
                <CarouselButton
                    isSelected={false}/>
                <CarouselButton
                    isSelected={true}/>
                <CarouselButton/>
            </div>
        </div>
    )
}