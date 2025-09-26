import Image from "next/image";

export default function LogoDark() {
    return (
        <div>
            {/*Light mode logo*/}
            <Image
                src = "/LogoLight.png"
                alt = "My Shop Logo"
                width={96}
                height={32}
                priority
                />
        </div>
    )
}