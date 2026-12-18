import type { SVGProps } from 'react';

/** GitHub mark (lucide-react no longer ships brand icons). */
export function GithubIcon({ size = 16, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 .6a11.4 11.4 0 0 0-3.6 22.2c.57.1.78-.25.78-.55v-2c-3.17.7-3.84-1.36-3.84-1.36-.52-1.3-1.27-1.66-1.27-1.66-1.03-.7.08-.69.08-.69 1.15.08 1.75 1.18 1.75 1.18 1.02 1.74 2.66 1.24 3.3.95.1-.74.4-1.24.72-1.53-2.53-.29-5.2-1.27-5.2-5.63 0-1.25.45-2.26 1.18-3.06-.12-.29-.51-1.45.11-3.02 0 0 .96-.3 3.14 1.17a10.9 10.9 0 0 1 5.72 0c2.18-1.48 3.13-1.17 3.13-1.17.63 1.57.24 2.73.12 3.02.74.8 1.18 1.81 1.18 3.06 0 4.37-2.67 5.34-5.22 5.62.41.36.78 1.06.78 2.13v3.16c0 .3.2.66.79.55A11.4 11.4 0 0 0 12 .6Z" />
    </svg>
  );
}
