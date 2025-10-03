export const Logo = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 100 100"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Outer border with Indian flag colors */}
    {/* Saffron */}
    <path
      d="M50 0 L95 10 V 30"
      fill="none"
      stroke="#FF9933"
      strokeWidth="8"
    />
    <path
      d="M50 0 L5 10 V 30"
      fill="none"
      stroke="#FF9933"
      strokeWidth="8"
    />
    {/* White */}
    <path
      d="M5 30 V 60"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="8"
    />
    <path
      d="M95 30 V 60"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="8"
    />
    {/* Green */}
     <path
      d="M5 60 C 5 85 50 100 50 100"
      fill="none"
      stroke="#138808"
      strokeWidth="8"
    />
     <path
      d="M95 60 C 95 85 50 100 50 100"
      fill="none"
      stroke="#138808"
      strokeWidth="8"
    />

    {/* Inner shield background */}
    <path
      d="M50 8 L90 17 V 55 C 90 78 50 92 50 92 C 50 92 10 78 10 55 V 17 Z"
      fill="#F0F0F0" 
      stroke="#E0E0E0"
      strokeWidth="1"
    />

    {/* Shield Sections */}
    {/* Top Left - Yellow (Warning/Electricity) */}
    <path d="M50 8 L10 17 V 50 L50 50 Z" fill="#FFEB3B" />
    {/* Top Right - Blue (Flood/Water) */}
    <path d="M50 8 L90 17 V 50 L50 50 Z" fill="#42A5F5" />
    {/* Bottom - Red (Knowledge/Emergency) */}
    <path d="M10 50 L50 92 L90 50 L10 50 Z" fill="#EF5350" />

    {/* Icons with white fill and dark stroke */}
    {/* Lightning bolt */}
    <path d="M40 20 L30 32 L38 32 L28 45" stroke="white" strokeWidth="3" fill="none" strokeLinejoin="round" strokeLinecap="round" />

    {/* Flood Icon (House and Waves) */}
    <path d="M65 30 L75 22 L85 30 V 40 H65 Z" fill="white" stroke="#333" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="M62 43 C 68 38, 72 48, 78 43" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M72 46 C 78 41, 82 51, 88 46" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
    
    {/* Book Icon */}
    <path d="M35 65 H65 V 80 H35 Z" fill="white" stroke="#333" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M50 65 V 80" stroke="#333" strokeWidth="1.5" />
  </svg>
);
