import { useLang } from "../context/LangContext";
import { ClipboardIcon, ChevronLeftIcon } from "./icons";

export default function TopBar({
  onOpenSubmissions,
  submissionsCount = 0,
  showBack = false,
  onBack,
}) {
  const { t, toggleLang } = useLang();

  return (
    <header
      className="relative overflow-hidden shadow-xl"
      style={{
        background:
          "linear-gradient(135deg,#123B69 0%,#1F4F88 45%,#2F6FA8 75%,#E2A43A 100%)",
      }}
    >
      {/* Decorative Glow */}

      <div
        className="absolute -top-16 -left-20 w-72 h-72 rounded-full"
        style={{
          background: "rgba(255,255,255,.08)",
          filter: "blur(90px)",
        }}
      />

      <div
        className="absolute -bottom-24 right-0 w-72 h-72 rounded-full"
        style={{
          background: "rgba(255,196,77,.18)",
          filter: "blur(100px)",
        }}
      />

      {/* Bottom Wave */}

      <svg
        className="absolute bottom-0 left-0 w-full h-10 opacity-20"
        viewBox="0 0 1200 100"
        preserveAspectRatio="none"
      >
        <path
          fill="white"
          d="
            M0,60
            C150,95
            350,15
            550,50

            C760,85
            950,10
            1200,60

            L1200,100
            L0,100
            Z
          "
        />
      </svg>

      <div className="relative px-6 py-5 flex justify-between items-center">

        {/* Left */}

        <div className="flex items-center gap-4">

          {showBack && (
            <button
              onClick={onBack}
              className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-md hover:bg-white/25 transition flex items-center justify-center"
            >
              <ChevronLeftIcon className="w-6 h-6 text-white" />
            </button>
          )}

          <div>

            <h1 className="text-white text-3xl font-extrabold tracking-tight">
              🏛 {t.appName}
            </h1>

            {!showBack && (
              <>
                <p className="text-white/90 text-base mt-1 font-medium">
                  Smart Civic Reporting Platform
                </p>

                <p className="text-white/70 text-sm mt-1 tracking-wide">
                  Making Every Citizen's Voice Count
                </p>
              </>
            )}
          </div>

        </div>

        {/* Right */}

        <div className="flex gap-3 items-center">

          {!showBack && onOpenSubmissions && (
            <button
              onClick={onOpenSubmissions}
              className="relative flex items-center gap-2 rounded-2xl
              px-5 py-3
              bg-white/15
              backdrop-blur-xl
              border border-white/20
              hover:bg-white/25
              transition-all
              hover:scale-105"
            >
              <ClipboardIcon className="w-5 h-5 text-white" />

              <span className="text-white font-semibold">
                {t.viewSubmissions}
              </span>

              {submissionsCount > 0 && (
                <span
                  className="
                  absolute
                  -top-2
                  -right-2
                  bg-yellow-400
                  text-[#123B69]
                  rounded-full
                  min-w-[22px]
                  h-[22px]
                  flex
                  items-center
                  justify-center
                  text-xs
                  font-bold
                "
                >
                  {submissionsCount}
                </span>
              )}
            </button>
          )}

          <button
            onClick={toggleLang}
            className="
            rounded-2xl
            px-5
            py-3
            bg-white/15
            backdrop-blur-xl
            border
            border-white/20
            text-white
            font-semibold
            hover:bg-white/25
            transition-all
            hover:scale-105
          "
          >
            {t.langToggleLabel}
          </button>

        </div>
      </div>
    </header>
  );
}