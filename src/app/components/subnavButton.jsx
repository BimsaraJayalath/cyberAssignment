import Image from "next/image";

export default function SubNavButton({ image, text, alt = "Button Icon" }) {
    return (
        <button className="flex items-center gap-2 px-4 py-4 hover:bg-gray-600 transition-colors">
            {image && (
                <Image
                    src={image}
                    alt={alt}
                    width={24}
                    height={24}
                />
            )}
            <span className="text-white font-medium">{text}</span>
        </button>
    );
}