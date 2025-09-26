import Image from "next/image";

export default function LogoLight() {
    return (
        <div className="flex items-center">
            {/*Light mode logo*/}
            <Image
                src = "/LogoDark.png"
                alt = "My Shop Logo"
                width={96}
                height={32}
                priority
                />
        </div>
    )
}