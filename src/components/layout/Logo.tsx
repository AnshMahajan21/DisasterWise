export const Logo = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 100 100"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M50 0 L95 10 V 55 C95 80 50 100 50 100 C50 100 5 80 5 55 V 10 Z"
      fill="none"
      stroke="#4A5568"
      strokeWidth="1"
    />
    {/* Saffron border */}
    <path
      d="M50 0 L95 10 V 25"
      fill="none"
      stroke="#FF9933"
      strokeWidth="10"
      strokeLinecap="round"
    />
    <path
      d="M50 0 L5 10 V 25"
      fill="none"
      stroke="#FF9933"
      strokeWidth="10"
      strokeLinecap="round"
    />
    {/* White border */}
    <path
      d="M5 25 V 55"
      fill="none"
      stroke="white"
      strokeWidth="10"
      strokeLinecap="round"
    />
     <path
      d="M95 25 V 55"
      fill="none"
      stroke="white"
      strokeWidth="10"
      strokeLinecap="round"
    />
    {/* Green border */}
    <path
      d="M5 55 C 5 80 50 100 50 100"
      fill="none"
      stroke="#138808"
      strokeWidth="10"
      strokeLinecap="round"
    />
     <path
      d="M95 55 C 95 80 50 100 50 100"
      fill="none"
      stroke="#138808"
      strokeWidth="10"
      strokeLinecap="round"
    />

    {/* Inner shield sections */}
    <path
      d="M50 10 L 50 50 L 15 50"
      fill="#0033A0"
    />
    <path
      d="M50 10 L 85 50 L 50 50"
      fill="#F2B200"
    />
    <path
      d="M15 50 L 50 90 L 85 50 L 50 50 Z"
      fill="#5091CD"
    />

    {/* Icons */}
    {/* Earthquake */}
    <path d="M40 20 L30 30 L40 30 L30 40" stroke="white" strokeWidth="3" fill="none" />

    {/* Flood */}
    <path d="M60 40 L80 40 M65 45 L75 45" stroke="white" strokeWidth="3" strokeLinecap="round" />
    <path d="M60 35 L70 25 L80 35 Z" stroke="white" strokeWidth="3" fill="none" />


    {/* Book */}
    <path d="M40 65 L 60 65 L 60 80 L 40 80 Z M 50 67 V 78" stroke="white" strokeWidth="3" fill="none" />
     <path d="M42 67 L 50 72 L 58 67" stroke="white" strokeWidth="2" fill="none" />
  </svg>
);
