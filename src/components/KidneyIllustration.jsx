export default function KidneyIllustration({ className = "", decorative = true }) {
  return (
    <svg
      className={className}
      viewBox="0 0 250 205"
      aria-hidden={decorative ? "true" : undefined}
      aria-label={decorative ? undefined : "किडनी का चित्र"}
      role={decorative ? undefined : "img"}
    >
      <path d="M92 25C60 7 27 26 25 68c-2 40 18 70 47 69 22-1 31-19 23-38-6-14-18-21-15-36 3-14 15-20 25-14" />
      <path d="M158 25c32-18 65 1 67 43 2 40-18 70-47 69-22-1-31-19-23-38 6-14 18-21 15-36-3-14-15-20-25-14" />
      <path d="M92 101c3 31 10 43 23 55m43-55c-3 31-10 43-23 55m-20-2v27m40-27v27" />
    </svg>
  );
}
