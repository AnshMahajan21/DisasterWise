export const Logo = ({ className }: { className?: string }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Disaster Wise Logo"
    >
      <defs>
        <clipPath id="shieldClip">
          <path d="M50 0 L95 15 L95 55 C95 85 50 100 50 100 C50 100 5 85 5 55 L5 15 Z" />
        </clipPath>
      </defs>

      <g clipPath="url(#shieldClip)">
        {/* Saffron part */}
        <rect x="0" y="0" width="100" height="33.3" fill="#FF9933" />
        {/* White part */}
        <rect x="0" y="33.3" width="100" height="33.4" fill="#FFFFFF" />
        {/* Green part */}
        <rect x="0" y="66.7" width="100" height="33.3" fill="#138808" />

        {/* Lightning Bolt */}
        <path
          d="M55 5 L45 20 L52 20 L42 30"
          stroke="#FFFFFF"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Book */}
        <g transform="translate(40, 40) scale(0.2)">
          <path
            d="M80 90 A20 20 0 0 1 60 70 L60 10 A20 20 0 0 1 80 30 L80 90"
            fill="#EFEFEF"
            stroke="#000080"
            strokeWidth="5"
          />
          <path
            d="M20 90 A20 20 0 0 0 40 70 L40 10 A20 20 0 0 0 20 30 L20 90"
            fill="#FFFFFF"
            stroke="#000080"
            strokeWidth="5"
          />
          <line x1="40" y1="15" x2="60" y2="15" stroke="#000080" strokeWidth="4" />
          <line x1="40" y1="25" x2="60" y2="25" stroke="#000080" strokeWidth="4" />
           <line x1="40" y1="35" x2="60" y2="35" stroke="#000080" strokeWidth="4" />
        </g>
        
        {/* Flooded House */}
        <g transform="translate(38, 70)" fill="#FFFFFF">
            <path d="M2 12 L12 2 L22 12 L22 25 L2 25 Z" />
            <path d="M 0 27 Q 12 22 24 27 T 0 27" />
             <path d="M 0 30 Q 12 25 24 30 T 0 30" />
        </g>

      </g>
      
      {/* Shield Border */}
      <path
        d="M50 0 L95 15 L95 55 C95 85 50 100 50 100 C50 100 5 85 5 55 L5 15 Z"
        fill="none"
        stroke="#000080"
        strokeWidth="3"
      />
    </svg>
  );
};
