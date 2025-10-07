export default function SvgIcon({ type, width = 24, height = 24, color = "#969696" }) {
    // Simple SVGs defined inline - you can replace these with your actual SVG content
    const svgs = {
        phones: (
            <svg width={width} height={height} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17 2H7C5.9 2 5 2.9 5 4V20C5 21.1 5.9 22 7 22H17C18.1 22 19 21.1 19 20V4C19 2.9 18.1 2 17 2ZM17 19H7V5H17V19Z" stroke={color} strokeWidth="2" fill="none"/>
                <path d="M14 7H10V8H14V7Z" fill={color}/>
            </svg>
        ),
        computers: (
            <svg width={width} height={height} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 3H2C0.9 3 0 3.9 0 5V16C0 17.1 0.9 18 2 18H22C23.1 18 24 17.1 24 16V5C24 3.9 23.1 3 22 3ZM22 16H2V5H22V16Z" stroke={color} strokeWidth="2" fill="none"/>
                <path d="M6 20H18V21C18 21.6 17.6 22 17 22H7C6.4 22 6 21.6 6 21V20Z" fill={color}/>
            </svg>
        ),
        tablets: (
            <svg width={width} height={height} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="5" y="2" width="14" height="20" rx="2" stroke={color} strokeWidth="2" fill="none"/>
                <path d="M12 18H12.01" stroke={color} strokeWidth="2" strokeLinecap="round"/>
            </svg>
        ),
        cameras: (
            <svg width={width} height={height} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M23 19C23 20.1 22.1 21 21 21H3C1.9 21 1 20.1 1 19V8C1 6.9 1.9 6 3 6H7L9 4H15L17 6H21C22.1 6 23 6.9 23 8V19Z" stroke={color} strokeWidth="2" fill="none"/>
                <circle cx="12" cy="13" r="4" stroke={color} strokeWidth="2" fill="none"/>
            </svg>
        ),
        headphones: (
            <svg width={width} height={height} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 14V7C3 3.13 6.13 0 10 0H14C17.87 0 21 3.13 21 7V14C21 15.1 20.1 16 19 16H17V12H19V7C19 3.87 16.03 0.95 12.48 1.05C9.5 1.14 6.96 2.84 5.95 5.12C4.81 7.78 5.95 10.03 8.16 12.59L10.03 14.81C10.35 15.2 10.61 15.65 10.8 16.13C11.42 17.7 10.87 19.49 9.43 20.53C8.48 21.19 6.95 21.65 5.45 21.5C3.93 21.34 2.45 20.63 0.78 19.82C0.28 19.62 0 19.12 0 18.52V14.03C0 13.4 0.38 12.87 0.94 12.67C1.11 12.61 1.28 12.57 1.44 12.55C2.32 12.44 3.04 11.93 3.3 11.18C3.6 10.34 3.48 9.46 3 8.82V7" stroke={color} strokeWidth="2" fill="none"/>
            </svg>
        ),
        gaming: (
            <svg width={width} height={height} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 6H10V4H6V6Z" fill={color}/>
                <path d="M14 6H18V4H14V6Z" fill={color}/>
                <path d="M6 14H10V12H6V14Z" fill={color}/>
                <path d="M14 14H18V12H14V14Z" fill={color}/>
                <path d="M16 8H8C7.4 8 7 8.4 7 9V15C7 15.6 7.4 16 8 16H16C16.6 16 17 15.6 17 15V9C17 8.4 16.6 8 16 8Z" stroke={color} strokeWidth="2" fill="none"/>
            </svg>
        ),
        "smart-watches": (
            <svg width={width} height={height} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="7" y="2" width="10" height="16" rx="3" stroke={color} strokeWidth="2" fill="none"/>
                <path d="M10 18H14M12 18V20M12 22V24" stroke={color} strokeWidth="2" strokeLinecap="round"/>
                <circle cx="12" cy="10" r="3" stroke={color} strokeWidth="2" fill="none"/>
            </svg>
        )
    };

    return svgs[type] || null;
}
