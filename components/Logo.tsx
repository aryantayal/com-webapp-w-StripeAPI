type LogoProps = {
  className?: string;
  size?: number;
};

const Logo = ({ className, size = 28 }: LogoProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <circle cx="16" cy="16" r="15" fill="currentColor" opacity="0.08" />
    <path
      d="M8 20 Q 10 13, 14 15 T 20 14 T 24 12"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      fill="none"
    />
    <circle cx="24" cy="12" r="1.8" fill="currentColor" />
  </svg>
);

export default Logo;
