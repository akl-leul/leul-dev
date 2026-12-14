/** Decorative scientific drawing, not a logo or a simulation. */
const NuclearSchematic = () => (
  <div aria-hidden="true" className="pointer-events-none absolute -inset-x-[25%] top-[5%] bottom-0 text-nuclear">
    <svg viewBox="0 0 400 360" fill="none" className="absolute inset-x-0 top-[15%] w-full opacity-70" stroke="currentColor" strokeWidth="1.5">
      <path d="M22 122c-16-15-13-37 6-47-2-25 26-39 48-29 12-31 53-40 76-21 25-29 72-27 92 1 30-18 68-7 74 25 30-7 59 14 56 39 23 5 30 26 18 42-6 11-21 17-39 17H63c-20 0-37-8-41-27Z" className="fill-nuclear/10" />
      <path d="M156 150c19 38 17 75-9 123m92-123c-19 38-17 75 9 123M126 275h145M139 287h119M113 301h169" />
      <path d="M48 105c18-9 38-8 53 3m16-46c18-9 36-8 50 5m58-16c20-9 42-2 52 13m33 36c13-6 25-3 36 4M71 134h257M171 187h56M174 213h49M166 246h65" opacity="0.5" />
      <path d="M12 325h376M200 10v310" strokeDasharray="3 7" opacity="0.25" />
      <path d="M15 50v235m-5-230 5-5 5 5m-10 225 5 5 5-5" opacity="0.65" />
      <text x="200" y="348" fill="currentColor" stroke="none" textAnchor="middle" fontFamily="monospace" fontSize="9" letterSpacing="3">FIG. 02 / ATOMIC STUDIES</text>
    </svg>
    <svg viewBox="0 0 180 145" fill="none" className="absolute -right-2 -top-5 w-28 sm:w-36" stroke="currentColor" strokeWidth="1">
      <circle cx="90" cy="72" r="64" strokeDasharray="2 6" opacity="0.4" />
      <path d="M14 72h152M90 0v144" opacity="0.25" />
      <ellipse cx="90" cy="72" rx="48" ry="17" transform="rotate(-35 90 72)" opacity="0.65" />
      <ellipse cx="90" cy="72" rx="48" ry="17" transform="rotate(35 90 72)" opacity="0.65" />
      <ellipse cx="90" cy="72" rx="17" ry="48" opacity="0.65" />
      <circle cx="90" cy="72" r="4" fill="currentColor" />
    </svg>
  </div>
);

export default NuclearSchematic;
