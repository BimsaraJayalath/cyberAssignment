import Image from "next/image";

export default function SubNavButton({ imagePath, text, alt = "Button Icon" }) {
    return (
        <button className="flex items-center gap-2 px-4 py-2 my-2 hover:bg-gray-600 transition-colors rounded-2xl cursor-pointer">
            {imagePath && (
                <Image
                    src={imagePath}
                    alt={alt}
                    width={24}
                    height={24}
                    className="brightness-0 saturate-100"
                    style={{ 
                        filter: 'brightness(0) saturate(100%) invert(60%) sepia(4%) saturate(1857%) hue-rotate(180deg) brightness(94%) contrast(90%)'
                    }}
                />
            )}
            <span className="text-[#969696] font-medium">{text}</span>
        </button>
    );
}