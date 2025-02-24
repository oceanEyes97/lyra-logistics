"use client";

export default function LoadingSpiner() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-oxfordBlue">
      <div
        role="status"
        className="max-w-sm animate-pulse rounded-2xl border-2 border-orangeWeb bg-oxfordBlue p-4 shadow md:p-6"
      >
        <div className="mb-4 flex h-48 items-center justify-center rounded-2xl border-orangeWeb bg-orangeWeb">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            xmlSpace="preserve"
            fillRule="evenodd"
            strokeLinejoin="round"
            strokeMiterlimit="2"
            clipRule="evenodd"
            viewBox="0 0 27138 10559"
            className="h-40 w-40"
          >
            <g fill="#101b32" fillRule="nonzero">
              <path d="m13939.7 7172.29 1157.53 2004.93 2004.93-1157.53 10024.6-5787.71-1157.57-2004.91-10024.6 5787.71L12471.95.03l-2004.91 1157.53 3472.62 6014.75-.004-.016ZM9177.21 5912.04l2315.07 4009.84 2004.93-1157.53-3472.6-6014.79L.01 8537.27l1157.53 2004.93 8019.71-4630.17-.013.013Z"></path>
            </g>
          </svg>
        </div>
        <div className="mb-4 h-2.5 w-48 rounded-full bg-blueGray" />
        <div className="mb-2.5 h-2 rounded-full bg-blueGray" />
        <div className="mb-2.5 h-2 rounded-full bg-blueGray" />
        <div className="h-2 rounded-full bg-blueGray" />
        <div className="mt-4 flex items-center">
          <svg
            className="me-3 h-10 w-10 text-orangeWeb"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M10 0a10 10 0 1 0 10 10A10.011 10.011 0 0 0 10 0Zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm0 13a8.949 8.949 0 0 1-4.951-1.488A3.987 3.987 0 0 1 9 13h2a3.987 3.987 0 0 1 3.951 3.512A8.949 8.949 0 0 1 10 18Z" />
          </svg>
          <div>
            <div className="mb-2 h-2.5 w-32 rounded-full bg-blueGray" />
            <div className="h-2 w-48 rounded-full bg-blueGray" />
          </div>
        </div>
        <span className="sr-only">Loading...</span>
      </div>
    </section>
  );
}
