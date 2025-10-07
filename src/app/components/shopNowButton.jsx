export default function ShopNowButton({isDark = true}) {
    return (
        <button
            className={`cursor-pointer border-2 px-8 py-4 font-1xl ${
                isDark
                    ? 'border-white text-white hover:border-black hover:text-black hover:bg-white'
                    : 'border-black text-black hover:border-white hover:text-white hover:bg-black'
            }`}
            style={{
                fontSize: '1rem',
                borderRadius: '0.5rem',
            }}
        >
            Shop Now
        </button>
    )
}