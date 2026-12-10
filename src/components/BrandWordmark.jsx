export function BrandWordmark({ tone = 'dark' }) {
  const isLight = tone === 'light';

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.625rem',
        color: isLight ? 'var(--color-ivory)' : 'var(--color-forest)',
      }}
    >
      <svg
        width="22"
        height="18"
        viewBox="0 0 24 20"
        fill="none"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <path
          d="M12 2.5C14.1 6 14.1 10.5 12 14C9.9 10.5 9.9 6 12 2.5Z"
          stroke="var(--color-gold)"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M12 14C8.4 13.2 5.4 10.6 4.2 7.2C7.4 7.3 10.2 9.4 12 14Z"
          stroke="var(--color-gold)"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M12 14C15.6 13.2 18.6 10.6 19.8 7.2C16.6 7.3 13.8 9.4 12 14Z"
          stroke="var(--color-gold)"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <line
          x1="5"
          y1="17"
          x2="19"
          y2="17"
          stroke="var(--color-gold)"
          strokeWidth="1"
        />
      </svg>
      <span
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: '1.45rem',
          fontWeight: 600,
          letterSpacing: '0.03em',
          lineHeight: 1,
        }}
      >
        Rishika Gold
      </span>
    </span>
  );
}
