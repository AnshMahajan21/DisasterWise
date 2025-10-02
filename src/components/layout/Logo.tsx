export const Logo = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="32"
    height="32"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6 10C6 8.89543 6.89543 8 8 8H40C41.1046 8 42 8.89543 42 10V38C42 39.1046 41.1046 40 40 40H8C6.89543 40 6 39.1046 6 38V10Z"
      className="fill-primary/20"
    />
    <path
      d="M14 16H34V20H14V16ZM14 24H34V28H14V24Z"
      className="fill-primary"
    />
    <path
      d="M22 32H34V36H22V32Z"
      className="fill-primary"
    />
  </svg>
);
