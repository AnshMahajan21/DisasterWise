export const Logo = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="48"
    height="48"
    viewBox="0 0 100 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M50 0L5 15V65C5 85 50 110 50 110C50 110 95 85 95 65V15L50 0Z"
      className="fill-primary"
    />
    <path
      d="M50 4.5L10 18V65C10 83 50 104.5 50 104.5C50 104.5 90 83 90 65V18L50 4.5Z"
      fill="white"
      stroke="#0B4F6C"
      strokeWidth="2"
    />
    <path
      d="M10 18V37H90V18L50 4.5L10 18Z"
      fill="#FF9933"
    />
    <path
      d="M10 56V65C10 83 50 104.5 50 104.5C50 104.5 90 83 90 65V56H10Z"
      fill="#138808"
    />
    <circle cx="50" cy="46" r="12" fill="#0B4F6C" />
    <circle cx="50" cy="46" r="8" fill="white" />
     <path
      d="M50 38 L50 54"
      stroke="#0B4F6C"
      strokeWidth="2"
    />
     <path
      d="M42 46 L58 46"
      stroke="#0B4F6C"
      strokeWidth="2"
    />
  </svg>
);
