export default function FeaturedProductsHeaderButton({name = "New Arrival"}) {
    return (
        <button
            className={"text-[#8B8B8B] border-b-white border-b-4 hover:text-black hover:border-b-black text-2xl cursor-pointer"}>
            <span>{name}</span>
        </button>
    )
}