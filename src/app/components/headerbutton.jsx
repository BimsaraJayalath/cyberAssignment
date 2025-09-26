export default function headerButton({children, onClick, className}) {
    return (
        <button onClick={onClick}
                className={"text-black ${className}"}>
            {children}
        </button>
    );
}