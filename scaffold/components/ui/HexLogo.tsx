type Props = {
  className?: string;
  size?: number;
};

export function HexLogo({ className, size = 22 }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id="hex-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="50%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <path
        d="M12 1.5 22.392 7.5v9L12 22.5 1.608 16.5v-9L12 1.5Z"
        stroke="url(#hex-grad)"
        strokeWidth="1.4"
        strokeLinejoin="round"
        fill="rgba(59,130,246,0.06)"
      />
      <path
        d="M12 7 17.196 10v6L12 19l-5.196-3v-6L12 7Z"
        stroke="url(#hex-grad)"
        strokeWidth="1"
        strokeLinejoin="round"
        opacity="0.65"
      />
      <circle cx="12" cy="13" r="1.4" fill="url(#hex-grad)" />
    </svg>
  );
}
