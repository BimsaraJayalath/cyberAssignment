import Image from "next/image";
export default function ProductAdMain({bgColor = "#211C24", isImageLeft=true}){
    return(
        <div
            className={`flex ${isImageLeft ? "flex-row": "flex-row-reverse"} bg-gray-300 items-center`}
        style={{backgroundColor: bgColor}}
        >
            <div className={"flex"}>
                <Image
                    src={"/Iphone Image.png"}
                    alt={"Image"}
                    height={300}
                    width={300}
                />
            </div>
            <div className="flex flex-col justify-center p-6 text-white">
                <h1 className="text-4xl font-bold">iPhone 14</h1>
                <p className="text-lg mt-2">Experience the latest technology.</p>
            </div>
        </div>
    )
}