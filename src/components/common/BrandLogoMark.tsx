import React from "react";

interface BrandLogoMarkProps {
  brandId: string;
  className?: string;
}

/**
 * Renders a crisp, recognizable SVG brand logo wordmark for top Indian plywood,
 * laminate, adhesive, board, and architectural hardware brands.
 */
export function BrandLogoMark({
  brandId,
  className = "h-10 w-auto",
}: BrandLogoMarkProps) {
  switch (brandId) {
    case "centuryply":
      return (
        <svg
          viewBox="0 0 180 40"
          fill="none"
          aria-label="CenturyPly"
          className={className}
        >
          <rect x="2" y="6" width="28" height="28" rx="6" fill="#C8102E" />
          <path
            d="M19 13.5C15.5 13.5 12.5 16.4 12.5 20C12.5 23.6 15.5 26.5 19 26.5C20.8 26.5 22.3 25.8 23.4 24.6"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <text
            x="38"
            y="25.5"
            fill="#121317"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="16"
            fontWeight="800"
            letterSpacing="0.03em"
          >
            CENTURY<tspan fill="#C8102E">PLY</tspan>
          </text>
        </svg>
      );

    case "greenply":
      return (
        <svg
          viewBox="0 0 165 40"
          fill="none"
          aria-label="Greenply"
          className={className}
        >
          <rect x="2" y="6" width="28" height="28" rx="6" fill="#15803D" />
          <path
            d="M10 24C10 17.5 14.5 13 21.5 13C21.5 20 17 24.5 10 24Z"
            fill="#FFFFFF"
          />
          <text
            x="38"
            y="25.5"
            fill="#121317"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="16.5"
            fontWeight="800"
            letterSpacing="0.02em"
          >
            GREEN<tspan fill="#15803D">PLY</tspan>
          </text>
        </svg>
      );

    case "merino":
      return (
        <svg
          viewBox="0 0 155 40"
          fill="none"
          aria-label="Merino Laminates"
          className={className}
        >
          <path d="M4 30V10H10L16 20L22 10H28V30H23V18L16 29L9 18V30H4Z" fill="#0F766E" />
          <text
            x="36"
            y="25"
            fill="#121317"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="17"
            fontWeight="700"
            letterSpacing="0.06em"
          >
            merino
          </text>
        </svg>
      );

    case "fevicol":
      return (
        <svg
          viewBox="0 0 160 40"
          fill="none"
          aria-label="Fevicol"
          className={className}
        >
          <rect x="2" y="6" width="28" height="28" rx="6" fill="#00529B" />
          <path
            d="M11 13H22V17H15V19.5H20.5V23H15V28H11V13Z"
            fill="#FACC15"
          />
          <text
            x="38"
            y="25.5"
            fill="#00529B"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="17.5"
            fontWeight="900"
            letterSpacing="0.03em"
          >
            FEVICOL
          </text>
        </svg>
      );

    case "action-tesa":
      return (
        <svg
          viewBox="0 0 175 40"
          fill="none"
          aria-label="Action TESA"
          className={className}
        >
          <rect x="2" y="8" width="26" height="24" rx="4" fill="#DC2626" />
          <path
            d="M8 25L15 13L22 25H18.5L15 18.8L11.5 25H8Z"
            fill="#FFFFFF"
          />
          <text
            x="36"
            y="25.5"
            fill="#121317"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="15.5"
            fontWeight="800"
            letterSpacing="0.02em"
          >
            ACTION <tspan fill="#DC2626">TESA</tspan>
          </text>
        </svg>
      );

    case "hettich":
      return (
        <svg
          viewBox="0 0 148 40"
          fill="none"
          aria-label="Hettich"
          className={className}
        >
          <rect x="2" y="7" width="26" height="26" rx="3" fill="#121317" />
          <path
            d="M9 13V27M21 13V27M9 20H21"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="square"
          />
          <rect x="22" y="7" width="6" height="6" fill="#E11D48" />
          <text
            x="36"
            y="25.5"
            fill="#121317"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="17.5"
            fontWeight="700"
            letterSpacing="0.01em"
          >
            Hettich
          </text>
        </svg>
      );

    case "ebco":
      return (
        <svg
          viewBox="0 0 130 40"
          fill="none"
          aria-label="Ebco"
          className={className}
        >
          <circle cx="16" cy="20" r="13" fill="#1D4ED8" />
          <path
            d="M11 20H21M11 15.5H20M11 24.5H20"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <text
            x="37"
            y="26"
            fill="#1D4ED8"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="19"
            fontWeight="800"
            letterSpacing="0.02em"
          >
            ebco
          </text>
        </svg>
      );

    case "royal-touche":
    default:
      return (
        <svg
          viewBox="0 0 185 40"
          fill="none"
          aria-label="Royal Touché"
          className={className}
        >
          <rect x="2" y="7" width="26" height="26" rx="5" fill="#121317" />
          <path
            d="M9 24L11.5 15L15 19L18.5 15L21 24H9Z"
            fill="#D4AF37"
          />
          <text
            x="36"
            y="25"
            fill="#121317"
            fontFamily="Georgia, serif"
            fontSize="16"
            fontWeight="700"
            letterSpacing="0.02em"
          >
            Royal Touché
          </text>
        </svg>
      );
  }
}
