const plate = (
  <svg
    viewBox="0 0 440 540"
    role="img"
    aria-label="Illustrated folio plate of a book, branch, and sun"
    className="h-auto w-full"
  >
    <ellipse cx="132" cy="168" rx="118" ry="96" fill="#e8b5a4" />
    <ellipse cx="286" cy="248" rx="132" ry="108" fill="#a9cbbd" />
    <ellipse cx="196" cy="392" rx="124" ry="86" fill="#c5d6e4" />
    <ellipse cx="86" cy="390" rx="62" ry="46" fill="#efd3a4" />

    <circle cx="78" cy="92" r="30" fill="#f2d48a" />
    <circle cx="78" cy="92" r="18" fill="none" stroke="#2a241c" strokeWidth="1.2" />
    <path
      d="M78 54v8M78 122v8M40 92h8M108 92h8M51 65l6 6M99 113l6 6M105 65l-6 6M57 113l-6 6"
      fill="none"
      stroke="#2a241c"
      strokeWidth="1.1"
      strokeLinecap="round"
    />

    <path
      d="M48 250c52-18 92-46 146-48 58-2 104 22 156 16"
      fill="none"
      stroke="#2a241c"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M118 214c-18 10-22 28-8 40 16 4 28-8 30-22-10-8-16-14-22-18z"
      fill="#fff8ef"
      stroke="#2a241c"
      strokeWidth="1.2"
    />
    <path
      d="M168 198c8-20 28-26 42-12 4 16-8 28-24 30-10 0-16-8-18-18z"
      fill="#c4623a"
      stroke="#2a241c"
      strokeWidth="1.2"
    />
    <path
      d="M236 214c20-6 36 8 32 26-12 8-28 2-34-12-2-8-2-12 2-14z"
      fill="#fff8ef"
      stroke="#2a241c"
      strokeWidth="1.2"
    />
    <path
      d="M300 230c-6-22 14-36 32-26 12 14 4 32-14 36-10 2-16-2-18-10z"
      fill="#3d6e86"
      stroke="#2a241c"
      strokeWidth="1.2"
    />
    <path
      d="M348 214c16-8 34 2 34 20 0 14-14 20-28 14-10-6-12-18-6-34z"
      fill="#fff8ef"
      stroke="#2a241c"
      strokeWidth="1.2"
    />

    <path
      d="M108 348h96c10 22 10 48 0 70H108c-8-22-8-48 0-70z"
      fill="#fff8ef"
      stroke="#2a241c"
      strokeWidth="1.4"
    />
    <path
      d="M204 348h96c8 22 8 48 0 70H204c-10-22-10-48 0-70z"
      fill="#fff8ef"
      stroke="#2a241c"
      strokeWidth="1.4"
    />
    <path d="M204 348v70" stroke="#2a241c" strokeWidth="1.2" />
    <path
      d="M126 372h62M126 388h54M126 404h58M220 372h62M220 388h50M220 404h58"
      fill="none"
      stroke="#2a241c"
      strokeWidth="0.8"
      opacity="0.55"
    />

    <path
      d="M300 360c28-36 62-20 70 8 8 28-10 48-36 42"
      fill="none"
      stroke="#2a241c"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    <circle cx="338" cy="392" r="5" fill="#c4623a" />

    <rect x="28" y="28" width="384" height="484" rx="18" fill="none" stroke="#2a241c" strokeWidth="1.25" />
    <rect x="40" y="40" width="360" height="460" rx="10" fill="none" stroke="#2a241c" strokeWidth="0.6" />

    <text
      x="220"
      y="478"
      textAnchor="middle"
      fill="#2a241c"
      fontFamily="Fraunces, Georgia, serif"
      fontSize="15"
      fontStyle="italic"
    >
      plate i — the folio
    </text>
  </svg>
);

export default function IllustratedPlate() {
  return <div className="vic-plate p-4 sm:p-6">{plate}</div>;
}
