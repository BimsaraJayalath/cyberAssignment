import Image from "next/image";

export default function CarouselButton({isSelected = false}) {
    return (
        <button className={`cursor-pointer ${!isSelected ? 'carouselButton1' : ''} hover:carouselButton1`}>
            <Image
                src={isSelected ? "/CarouselButton1.svg" : "/CarouselButton2.svg"}
                alt={"Carousel Button"}
                width={8}
                height={8}/>
        </button>
    )
}