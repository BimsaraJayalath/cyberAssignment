import Image from "next/image";

export default function LogoDark() {
    return (
        <div>
            <button className={"cursor-pointer"}>
                {/*Light mode logo*/}
                <Image
                    src = "/LogoBlack.png"
                    alt = "My Shop Logo"
                    width={96}
                    height={32}
                    priority
                />
            </button>

        </div>
    )
}