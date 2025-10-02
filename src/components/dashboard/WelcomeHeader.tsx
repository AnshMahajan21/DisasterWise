"use client";

function WelcomeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      width="80"
      height="80"
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M66.6667 15.625L40 5L13.3333 15.625V30.4167C13.3333 50.8333 24.5833 63.3333 40 75C55.4167 63.3333 66.6667 50.8333 66.6667 30.4167V15.625Z"
        className="fill-blue-500"
      />
      <path
        d="M35 45L55 25"
        stroke="white"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25 35L35 45"
        stroke="white"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}


export default function WelcomeHeader() {
  return (
    <div className="bg-white dark:bg-card rounded-lg shadow-sm p-8 flex items-center gap-8">
       <div className="hidden sm:block">
            <WelcomeIcon />
        </div>
      <div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground font-headline">
          Welcome to Disaster Wise
        </h1>
        <p className="mt-2 text-lg text-foreground/70">
          Stay informed, stay safe. Your journey to becoming prepared for any disaster starts here. Learn, practice, and plan for a safer future.
        </p>
      </div>
    </div>
  );
}
