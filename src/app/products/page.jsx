import Header from "../components/header";
import ProductAdBanner from "@/app/components/productAdBanner";
import MainProductAdBanner from "@/app/components/mainProductAdBanner"
import BrowseByCategoryButton from "@/app/components/browseByCategoryButton";
import Image from "next/image";
import FeaturedProductsHeaderButton from "@/app/components/FeaturedProductsHeaderButton";
import FeaturedProduct from "@/app/components/featuredProduct";
import MiddleProductAdBanner from "@/app/components/middleProductAdBanner";

export default function ProductsPage() {
    return (
        <div>
            <Header/>
            <main className={"bg-white"}>
                <div id="MainHeroAd" className={""}>
                    <MainProductAdBanner
                        bgColor={"#211c24"}
                        title={"IPhone 14"}
                        titleBoldSuffix={"Pro"}
                        desc={"Created to change everything for the better. For everyone"}
                        imagePath={"/Iphone Image.png"}
                        isImageLeft={false}/>
                </div>
                <div id="SecondaryHeroAd" className={"grid grid-cols-1 md:grid-cols-2 md:max-h-300"}>
                    <div id="SecondaryHeroAdLeft" className={'flex flex-col'}>
                        <ProductAdBanner
                            mobileImagePath={"/Playstation Mobile.png"}/>
                        <div className={'grid grid-cols-1 md:grid-cols-2'}>
                            <ProductAdBanner
                                title={"Apple AirPods"}
                                titleBoldSuffix={"Max"}
                                desc={"Computational audio. Listen, it's powerful"}
                                mobileImagePath={"/AirPods Max Mobile.png"}
                                imagePath={"/AirPods Max.png"}
                            />
                            <ProductAdBanner
                                title={"Apple Vision"}
                                titleBoldSuffix={"Pro"}
                                titleFontColor={"#FFFFFF"}
                                mobileImagePath={"/Apple Vision Pro Mobile.png"}
                                bgColor={"#353535"}
                                desc={"An immersive way to experience entertainment"}
                                imagePath={"/Apple Vision Pro.png"}
                            />
                        </div>
                    </div>
                    <ProductAdBanner
                        title={"Macbook"}
                        titleBoldSuffix={"Air"}
                        desc={"The new 15-inch Macbook Air makes room for more of what you love with a spacious Liquid Retina display"}
                        imagePath={"/Macbook Pro 14.png"}
                        bgColor={"#ededed"}
                        mobileImagePath={"/Macbook Pro 14 Mobile.png"}
                        isShopNowButton={true}
                        isShopNowButtonDark={false}
                        isImageLeft={false}/>
                </div>
                <div id="BBCSection" className={"bg-white flex flex-col"}>
                    <div className="flex flex-row justify-around h-[100px] bg-white items-center">
                        <span className="text-black text-2xl font-bold"> Browse By Category </span>
                        <div className="flex gap-4">
                            <button className="px-4 py-2 text-black cursor-pointer hover:scale-120">
                                <Image
                                    src={"/Arrow.svg"}
                                    alt={"Left Arrow"}
                                    width={32}
                                    height={32}
                                />
                            </button>
                            <button
                                className="px-4 py-2 text-black -scale-x-100 cursor-pointer hover:scale-x-[-1.2] hover:scale-y-120">
                                <Image
                                    src={"/Arrow.svg"}
                                    alt={"Right Arrow"}
                                    width={32}
                                    height={32}
                                />
                            </button>
                        </div>
                    </div>
                    <div className={"grid grid-cols-2 gap-y-3 justify-items-center px-8"}>
                        <BrowseByCategoryButton
                            iconPath={"/Phones.svg"}
                            name="Phones"/>
                        <BrowseByCategoryButton
                            iconPath={"/Smart Watches.svg"}
                            name="Smart Watches"/>
                        <BrowseByCategoryButton
                            iconPath={"/Cameras.svg"}
                            name="Cameras"/>
                        <BrowseByCategoryButton
                            iconPath={"/Headphones.svg"}
                            name="Headphones"/>
                        <BrowseByCategoryButton
                            iconPath={"/Computers.svg"}
                            name="Computers"/>
                        <BrowseByCategoryButton
                            iconPath={"/Gaming.svg"}
                            name="Gaming"/>
                    </div>
                </div>
                <div id="FeaturedProductsSection" className={"mt-16 bg-white mb-4"}>
                    <div className={"bg-white flex flex-row justify-around gap-x-2 px-3 mb-8"}>
                        <FeaturedProductsHeaderButton
                            name={"New Arrival"}/>
                        <FeaturedProductsHeaderButton
                            name={"Bestseller"}/>
                        <FeaturedProductsHeaderButton
                            name={"Featured Products"}/>

                    </div>
                    <div className={"grid grid-cols-2 px-4 py-4 gap-4"}>
                        <FeaturedProduct/>
                        <FeaturedProduct
                            desc={"Blackmagic Pocket Cinema Camera 6k 4K 200FPS"}
                            price={2535}
                            imgPath={"/FP Blackmagic Pocket.png"}/>
                        <FeaturedProduct
                            price={399}
                            imgPath={"/FP Apple Watch Series 9.png"}
                            desc={"Apple Watch Series 9 GPS 41mm Starlight Start Bright I wish I was"}/>
                        <FeaturedProduct
                            price={549}
                            imgPath={"/FP AirPods max Silver.png"}
                            desc={"AirPods Max Silver"}/>
                        <FeaturedProduct
                            price={369}
                            desc={"Samsung Galaxy Watch 6 Classic 4.0"}
                            imgPath={"/FP Samsung Galaxy Watch 6 Classic.png"}/>
                        <FeaturedProduct
                            price={1799}
                            imgPath={"/FP Galaxy Z Fold 5.png"}
                            desc={"Galazy Z Fold 5 Unlocked | 256GB Next Saturn"}/>
                        <FeaturedProduct
                            desc={"Galaxy Buds FE Graphite"}
                            imgPath={"/FP Galaxy Buds FE.png"}
                            price={99.99}/>
                        <FeaturedProduct
                            imgPath={"/FP Apple iPad 9.png"}
                            desc={"Apple iPad 9 10.2' 64GB Wi-Fi Silver"}
                            price={398}/>
                    </div>

                </div>
                <div id={"MiddleCarouselBanner"} className={"mt-16"}>
                    <MiddleProductAdBanner/>
                </div>
            </main>


        </div>
    );
}