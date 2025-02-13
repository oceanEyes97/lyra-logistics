"use client";

export default function LoadingSpiner() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-white dark:bg-darkPurple">
      <div
        role="status"
        className="max-w-sm animate-pulse rounded-2xl border-2 border-neonYellow bg-darkPurple p-4 shadow dark:border-2 dark:border-darkYellow md:p-6"
      >
        <div className="mb-4 flex h-48 items-center justify-center rounded-2xl bg-neonYellow dark:border dark:border-darkYellow dark:bg-darkPurple">
          <svg
            className="h-20 w-20 text-darkPurple dark:text-darkYellow"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 4020 4167"
            fill="currentColor"
          >
            <g transform="matrix(1,0,0,1,-4831,-4741)">
              <g
                id="Artboard1"
                transform="matrix(0.920988,0,0,1,381.544,-0.37931)"
              >
                <rect
                  x="4831.18"
                  y="4741.38"
                  width="4364.22"
                  height="4166.67"
                  style={{ fill: "none" }}
                />
                <g transform="matrix(-11.0568,-10.1588,-11.0303,10.1832,6542.23,6119.34)">
                  <path
                    d="M-56.29,-79.927L-33.268,-79.927L-33.053,23.28L-56.074,23.276L-56.29,-79.927Z"
                    style={{ fill: "currentColor", fillRule: "nonzero" }}
                  />
                </g>
                <g transform="matrix(15.618,0,0,14.384,8809.97,7860.69)">
                  <path
                    d="M0,-154.15L-121.995,-32.516L-170.033,-80.437L-186.332,-64.177L-121.995,0L16.246,-137.89L0,-154.15Z"
                    style={{ fill: "currentColor", fillRule: "nonzero" }}
                  />
                </g>
                <g transform="matrix(11.0577,10.158,11.0295,-10.184,5330.42,6628.61)">
                  <rect
                    x="-5.147"
                    y="-35.471"
                    width="90.937"
                    height="23.023"
                    style={{ fill: "currentColor" }}
                  />
                </g>
              </g>
            </g>
          </svg>
        </div>
        <div className="mb-4 h-2.5 w-48 rounded-full bg-wersiriusPurple dark:bg-wersiriusPurple" />
        <div className="mb-2.5 h-2 rounded-full bg-wersiriusPurple dark:bg-wersiriusPurple" />
        <div className="mb-2.5 h-2 rounded-full bg-wersiriusPurple dark:bg-wersiriusPurple" />
        <div className="h-2 rounded-full bg-wersiriusPurple dark:bg-wersiriusPurple" />
        <div className="mt-4 flex items-center">
          <svg
            className="me-3 h-10 w-10 text-neonYellow dark:text-darkYellow"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M10 0a10 10 0 1 0 10 10A10.011 10.011 0 0 0 10 0Zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm0 13a8.949 8.949 0 0 1-4.951-1.488A3.987 3.987 0 0 1 9 13h2a3.987 3.987 0 0 1 3.951 3.512A8.949 8.949 0 0 1 10 18Z" />
          </svg>
          <div>
            <div className="mb-2 h-2.5 w-32 rounded-full bg-wersiriusPurple dark:bg-wersiriusPurple" />
            <div className="h-2 w-48 rounded-full bg-wersiriusPurple dark:bg-wersiriusPurple" />
          </div>
        </div>
        <span className="sr-only">Loading...</span>
      </div>
    </section>
  );
}
