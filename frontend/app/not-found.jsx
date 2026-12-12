import Link from "next/link";

export const metadata = {
  title: "Page not found | H & C Limited",
};

const css = `
  .nf-jaw-top, .nf-jaw-bottom {
    transform-box: view-box;
    transform-origin: 20px 20px;
  }
  .nf-jaw-top { animation: nf-chomp-top 0.5s ease-in-out infinite alternate; }
  .nf-jaw-bottom { animation: nf-chomp-bottom 0.5s ease-in-out infinite alternate; }
  .nf-dot {
    position: absolute;
    top: 50%;
    left: 44px;
    width: 10px;
    height: 10px;
    margin-top: -5px;
    border-radius: 9999px;
    background: #013486;
    opacity: 0;
    animation: nf-eat 2s linear infinite;
  }
  @keyframes nf-chomp-top { from { transform: rotate(0deg); } to { transform: rotate(-32deg); } }
  @keyframes nf-chomp-bottom { from { transform: rotate(0deg); } to { transform: rotate(32deg); } }
  @keyframes nf-eat {
    0% { transform: translateX(170px); opacity: 1; }
    90% { transform: translateX(0); opacity: 1; }
    100% { transform: translateX(-4px); opacity: 0; }
  }
  @media (prefers-reduced-motion: reduce) {
    .nf-jaw-top, .nf-jaw-bottom, .nf-dot { animation: none; }
    .nf-dot { opacity: 1; }
  }
`;

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center">
      <style>{css}</style>

      <p className="text-lg font-bold text-[#013486]">H &amp; C Limited</p>

      {/* Little character munching its way through the dots */}
      <div className="relative mt-8 h-10 w-56" aria-hidden="true">
        <svg viewBox="0 0 40 40" className="absolute left-0 top-0 h-10 w-10">
          <path
            className="nf-jaw-top"
            d="M0 20 A20 20 0 0 1 40 20 Z"
            fill="#013486"
          />
          <path
            className="nf-jaw-bottom"
            d="M0 20 A20 20 0 0 0 40 20 Z"
            fill="#013486"
          />
          <circle cx="22" cy="10" r="2.5" fill="#fff" />
        </svg>
        <span className="nf-dot" style={{ animationDelay: "0s" }} />
        <span className="nf-dot" style={{ animationDelay: "0.5s" }} />
        <span className="nf-dot" style={{ animationDelay: "1s" }} />
        <span className="nf-dot" style={{ animationDelay: "1.5s" }} />
      </div>

      <p className="mt-6 text-6xl font-bold text-[#013486]">404</p>
      <h1 className="mt-3 text-2xl font-semibold text-slate-800">
        Page not found
      </h1>
      <p className="mt-2 max-w-md text-sm text-slate-600">
        We looked everywhere and ate all the clues. This page does not exist or
        may have been moved.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-md bg-[#013486] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
      >
        Back to home
      </Link>
    </main>
  );
}
