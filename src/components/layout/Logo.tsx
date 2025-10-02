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
      fill="#0B4F6C"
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
    <g fill="#0B4F6C">
      <path d="M35 50V75H65V50H35ZM60 70H40V55H60V70Z" />
      <path d="M50 30L25 45L50 52.5L75 45L50 30ZM50 57.5L45 55.5V45L50 47.5V57.5Z" />
      <path d="M22.5 42.5H77.5V47.5H22.5V42.5Z" transform="rotate(-30 50 45)" />
    </g>
  </svg>
);
