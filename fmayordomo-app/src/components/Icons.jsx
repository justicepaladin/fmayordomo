// Íconos inline: sin dependencias externas y heredan el color del texto.

const strokeProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
};

export function ShieldIcon(props) {
  return (
    <svg {...strokeProps} {...props}>
      <path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.4 7.5 9.5 4.4-1.1 7.5-4.9 7.5-9.5V6L12 3Z" />
      <path d="m8.75 12 2.25 2.25 4.25-4.5" />
    </svg>
  );
}

export function PipelineIcon(props) {
  return (
    <svg {...strokeProps} {...props}>
      <circle cx="6" cy="6" r="2.25" />
      <circle cx="6" cy="18" r="2.25" />
      <circle cx="18" cy="12" r="2.25" />
      <path d="M6 8.25v7.5" />
      <path d="M8.25 6H12a3.75 3.75 0 0 1 3.75 3.75v.25" />
    </svg>
  );
}

export function ServerIcon(props) {
  return (
    <svg {...strokeProps} {...props}>
      <rect x="3.5" y="4" width="17" height="6.5" rx="1.75" />
      <rect x="3.5" y="13.5" width="17" height="6.5" rx="1.75" />
      <path d="M7 7.25h.01M7 16.75h.01M11 7.25h6M11 16.75h6" />
    </svg>
  );
}

export function ExternalIcon(props) {
  return (
    <svg {...strokeProps} strokeWidth={2} {...props}>
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

export function LinkedInIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}
