/**
 * Clean vector icons for technologies in the Skills section.
 */
export default function TechIcon({ id, className = 'h-7 w-7' }) {
  switch (id) {
    case 'javascript':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="2" y="2" width="28" height="28" rx="4" fill="#F0DB4F" />
          <text
            x="16.5"
            y="24"
            textAnchor="middle"
            fill="#1D1D1B"
            fontFamily="Inter, sans-serif"
            fontWeight="800"
            fontSize="13"
          >
            JS
          </text>
        </svg>
      );
    case 'php':
      return (
        <svg viewBox="0 0 36 32" className={className} aria-hidden="true">
          <rect x="1" y="5" width="34" height="22" rx="6" fill="#777BB3" />
          <text
            x="18"
            y="19.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Inter, sans-serif"
            fontWeight="700"
            fontSize="10.5"
          >
            PHP
          </text>
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            d="M13.5 18.5c-2.5.6-1.5 1.9 1.8 2.1 2.6.1 4.6-.3 5.8-.9M12.2 21.8c-2.8.7-1.2 2.2 2.5 2.3 3.1.1 5.6-.4 6.8-1.1"
            stroke="#5382A1"
            strokeWidth="1.9"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M9.5 25.4c3.2 1.2 9.8 1.2 13 0"
            stroke="#5382A1"
            strokeWidth="1.9"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M17.2 5.5c2 2-1.8 3.9-1.8 6.1 0 1.5 1.4 2.6 2.6 3.7M13.4 8.2c1.5 1.7-1.4 3.2-1.4 5 0 1.2 1 2 1.8 2.8"
            stroke="#E76F00"
            strokeWidth="1.9"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            d="M15.8 4C11.3 4 11.6 6 11.6 6v2.6h4.4v1H9.6S6 9.2 6 13.8s3.1 4.4 3.1 4.4h1.9v-2.4s-.1-2.8 2.8-2.8h4.8s2.6.1 2.6-2.5V6.6S21.6 4 15.8 4z"
            fill="#3776AB"
          />
          <circle cx="13.2" cy="6.6" r="0.9" fill="#FFFFFF" />
          <path
            d="M16.2 28c4.5 0 4.2-2 4.2-2v-2.6H16v-1h6.4S26 22.8 26 18.2s-3.1-4.4-3.1-4.4H21v2.4s.1 2.8-2.8 2.8h-4.8s-2.6-.1-2.6 2.5v3.9S10.4 28 16.2 28z"
            fill="#FFD43B"
          />
          <circle cx="18.8" cy="25.4" r="0.9" fill="#1D1D1B" />
        </svg>
      );
    case 'c':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <polygon
            points="16,3 27.5,9.5 27.5,22.5 16,29 4.5,22.5 4.5,9.5"
            fill="#5C6BC0"
          />
          <path
            d="M20.2 19.3A5.5 5.5 0 1 1 20.2 12.7"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="2.3" fill="#38BDF8" />
          <ellipse
            cx="16"
            cy="16"
            rx="11"
            ry="4.3"
            stroke="#38BDF8"
            strokeWidth="1.5"
            fill="none"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="11"
            ry="4.3"
            transform="rotate(60 16 16)"
            stroke="#38BDF8"
            strokeWidth="1.5"
            fill="none"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="11"
            ry="4.3"
            transform="rotate(120 16 16)"
            stroke="#38BDF8"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>
      );
    case 'html5':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M6 4l1.8 20.4L16 27l8.2-2.6L26 4H6z" fill="#E44D26" />
          <text
            x="16"
            y="21"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Inter, sans-serif"
            fontWeight="800"
            fontSize="13"
          >
            5
          </text>
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M6 4l1.8 20.4L16 27l8.2-2.6L26 4H6z" fill="#264DE4" />
          <text
            x="16"
            y="21"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Inter, sans-serif"
            fontWeight="800"
            fontSize="13"
          >
            3
          </text>
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            d="M16 9c-3.5 0-5.7 1.8-6.5 5.3 1.3-1.8 2.8-2.4 4.6-2 1 .2 1.7 1 2.5 1.8 1.3 1.3 2.8 2.9 6.1 2.9 3.5 0 5.7-1.8 6.5-5.3-1.3 1.8-2.8 2.4-4.6 2-1-.2-1.7-1-2.5-1.8C20.8 10.6 19.3 9 16 9zM9.3 17c-3.5 0-5.7 1.8-6.5 5.3 1.3-1.8 2.8-2.4 4.6-2 1 .2 1.7 1 2.5 1.8 1.3 1.3 2.8 2.9 6.1 2.9 3.5 0 5.7-1.8 6.5-5.3-1.3 1.8-2.8 2.4-4.6 2-1-.2-1.7-1-2.5-1.8C14.1 18.6 12.6 17 9.3 17z"
            fill="#06B6D4"
          />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <polygon
            points="16,3 27,9.5 27,22.5 16,29 5,22.5 5,9.5"
            fill="#5FA04E"
          />
          <text
            x="16"
            y="19.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Inter, sans-serif"
            fontWeight="700"
            fontSize="9.5"
          >
            JS
          </text>
        </svg>
      );
    case 'express':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#25272C" />
          <text
            x="16"
            y="19.5"
            textAnchor="middle"
            fill="#F5F5F5"
            fontFamily="Inter, sans-serif"
            fontWeight="600"
            fontSize="11"
          >
            ex
          </text>
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            d="M16 3C16 3 9.5 9.6 9.5 17.2c0 5.4 4.2 8.7 6 9.6l.5 2.2.5-2.2c1.8-.9 6-4.2 6-9.6C22.5 9.6 16 3 16 3z"
            fill="#47A248"
          />
          <line
            x1="16"
            y1="8"
            x2="16"
            y2="27"
            stroke="#B8E0B9"
            strokeWidth="1.2"
          />
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 36 32" className={className} aria-hidden="true">
          <path
            d="M25.5 12c-1.8-3.8-5.9-5.8-9.2-5-2.5.6-4.2 2.7-4.8 5.2"
            stroke="#00758F"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
          <text
            x="18"
            y="23"
            textAnchor="middle"
            fill="#00758F"
            fontFamily="Inter, sans-serif"
            fontWeight="800"
            fontSize="9.2"
          >
            MySQL
          </text>
          <circle cx="27" cy="14" r="1.4" fill="#F29111" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect
            x="7"
            y="7"
            width="18"
            height="18"
            rx="3"
            transform="rotate(45 16 16)"
            fill="#F05032"
          />
          <line x1="12.5" y1="10.5" x2="19.5" y2="17.5" stroke="#FFF" strokeWidth="1.8" />
          <line x1="16" y1="14" x2="16" y2="21" stroke="#FFF" strokeWidth="1.8" />
          <circle cx="16" cy="14" r="2" fill="#FFF" />
          <circle cx="19.5" cy="17.5" r="2" fill="#FFF" />
          <circle cx="16" cy="21" r="2" fill="#FFF" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 4C9.37 4 4 9.37 4 16c0 5.3 3.44 9.8 8.2 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58A12.01 12.01 0 0 0 28 16c0-6.63-5.37-12-12-12z"
            className="fill-primary"
          />
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            d="M22.8 4.4L12.1 14.5 6.4 10.1 4 11.4v9.2l2.4 1.3 5.7-4.4 10.7 10.1 5.2-2.5V6.9l-5.2-2.5zm0 16.9L15.6 16l7.2-5.3v10.6z"
            fill="#007ACC"
          />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="6" y="13" width="3.5" height="3.2" rx="0.5" fill="#2496ED" />
          <rect x="10.2" y="13" width="3.5" height="3.2" rx="0.5" fill="#2496ED" />
          <rect x="14.4" y="13" width="3.5" height="3.2" rx="0.5" fill="#2496ED" />
          <rect x="10.2" y="9.2" width="3.5" height="3.2" rx="0.5" fill="#2496ED" />
          <rect x="14.4" y="9.2" width="3.5" height="3.2" rx="0.5" fill="#2496ED" />
          <rect x="18.6" y="13" width="3.5" height="3.2" rx="0.5" fill="#2496ED" />
          <path
            d="M4 17.2h19.8c1.2 0 2.3-.5 3.1-1.4.8.7 1.7.9 2.7.7-.4 1.7-1.4 2.8-2.9 3.2-1.1 3.7-4.7 6.3-10.7 6.3-5.8 0-10.2-2.7-12-8.8z"
            fill="#2496ED"
          />
        </svg>
      );
    case 'aws':
      return (
        <svg viewBox="0 0 36 32" className={className} aria-hidden="true">
          <text
            x="18"
            y="18"
            textAnchor="middle"
            className="fill-primary"
            fontFamily="Inter, sans-serif"
            fontWeight="800"
            fontSize="11.5"
          >
            aws
          </text>
          <path
            d="M8 22c5.5 3.4 14.2 3.4 19.8 0"
            stroke="#FF9900"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M26 20.8l2.5.8-.7 2.5"
            stroke="#FF9900"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );
    default:
      return (
        <span className="flex h-7 w-7 items-center justify-center rounded bg-surface-muted font-mono text-xs font-semibold text-primary">
          {id.slice(0, 2).toUpperCase()}
        </span>
      );
  }
}
