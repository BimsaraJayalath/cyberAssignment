import Header from "../components/header";
import ProductAdBanner from "@/app/components/productAdBanner";
import MainProductAdBanner from "@/app/components/mainProductAdBanner";

export default function ProductsPage() {
    return (
        <main>
            <Header/>
            <main>
                <div className={""}>
                    <MainProductAdBanner
                        bgColor={"#211c24"}
                        title={"IPhone 14"}
                        titleBoldSuffix={"Pro"}
                        desc={"Created to change everything for the better. For everyone"}
                        imagePath={"/Iphone Image.png"}
                        isImageLeft={false}/>
                </div>
                <div className={"grid grid-cols-1 md:grid-cols-2 md:h-[300px]"}>
                    <div className={'grid grid-cols-1'}>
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
                    Product Component Goes here
                </div>

            </main>
        </main>
    );
}