import { SVGProps } from "react";

/**
 * SBH body-contour symbol — refined feminine silhouette inspired by the brand mark.
 * Use as decorative watermark; color follows currentColor.
 */
export const BodySymbol = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 200 320"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    stroke="currentColor"
    strokeWidth="1.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    {...props}
  >
    {/* Crescent / mirror arc */}
    <path d="M40 50 C 18 110, 18 210, 60 280" opacity="0.55" />
    {/* Head */}
    <circle cx="108" cy="42" r="14" />
    <path d="M104 26 C 100 18, 116 16, 118 26" opacity="0.85" />
    {/* Neck + shoulders */}
    <path d="M104 56 C 100 64, 92 70, 84 78" />
    <path d="M112 56 C 116 64, 126 70, 134 78" />
    {/* Torso left */}
    <path d="M84 78 C 76 110, 78 138, 90 158 C 96 168, 96 184, 88 200 C 80 218, 80 240, 92 262" />
    {/* Torso right */}
    <path d="M134 78 C 144 110, 142 142, 128 162 C 122 172, 124 188, 132 204 C 138 220, 138 244, 124 268" />
    {/* Waist suggestion */}
    <path d="M96 160 C 108 166, 116 166, 124 160" opacity="0.55" />
    {/* Hip curve */}
    <path d="M88 210 C 108 220, 120 220, 132 210" opacity="0.5" />
  </svg>
);