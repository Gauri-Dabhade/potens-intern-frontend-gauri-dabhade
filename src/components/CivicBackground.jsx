import {
  StreetlightIcon,
  WaterIcon,
  TreeIcon,
  PotholeIcon,
} from "./icons";

export default function CivicBackground() {
  return (
    <>
      <div
        className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        {/* Background */}

        <div
          className="absolute inset-0"
          style={{
            background: `
            radial-gradient(circle at 15% 10%, rgba(40,80,140,.10), transparent 35%),
            radial-gradient(circle at 90% 10%, rgba(255,188,70,.12), transparent 35%),
            linear-gradient(180deg,#fcfdff 0%,#f7f9fc 45%,#edf3f8 100%)
          `,
          }}
        />

        {/* Clouds */}

        <div
          className="absolute top-16 left-20 w-40 h-14 rounded-full"
          style={{
            background: "rgba(255,255,255,.55)",
            filter: "blur(8px)",
          }}
        />

        <div
          className="absolute top-24 right-24 w-52 h-16 rounded-full"
          style={{
            background: "rgba(255,255,255,.45)",
            filter: "blur(10px)",
          }}
        />

        {/* Left Decoration */}

        <div className="absolute left-8 top-44 opacity-10">
          <TreeIcon
            className="w-10 h-10"
            style={{ color: "#2F6E4F" }}
          />
        </div>

        <div className="absolute left-10 bottom-56 opacity-10">
          <StreetlightIcon
            className="w-10 h-10"
            style={{ color: "#234A78" }}
          />
        </div>

        <div className="absolute left-8 bottom-96 opacity-10">
          <PotholeIcon
            className="w-10 h-10"
            style={{ color: "#B98024" }}
          />
        </div>

        {/* Right Decoration */}

        <div className="absolute right-8 top-52 opacity-10">
          <TreeIcon
            className="w-10 h-10"
            style={{ color: "#2F6E4F" }}
          />
        </div>

        <div className="absolute right-10 bottom-60 opacity-10">
          <WaterIcon
            className="w-10 h-10"
            style={{ color: "#1C78C0" }}
          />
        </div>

        <div className="absolute right-12 bottom-96 opacity-10">
          <StreetlightIcon
            className="w-10 h-10"
            style={{ color: "#234A78" }}
          />
        </div>

        {/* =============================
              KEEP CENTER EMPTY
        ============================== */}

        {/* Bottom Road */}

        <svg
          className="absolute bottom-0 left-0 w-full h-[230px]"
          viewBox="0 0 1600 240"
          preserveAspectRatio="none"
        >
          <path
            d="
            M0 170
            C200 150 420 190 700 150
            C960 112 1180 180 1600 135
          "
            fill="none"
            stroke="#d9e3ef"
            strokeWidth="24"
          />

          <path
            d="
            M0 170
            C200 150 420 190 700 150
            C960 112 1180 180 1600 135
          "
            fill="none"
            stroke="#ffffff"
            strokeWidth="3"
            strokeDasharray="16 18"
          />
                    {/* Road Edge */}
          <path
            d="
            M0 188
            C220 170 430 205 720 170
            C980 135 1210 195 1600 155
          "
            fill="none"
            stroke="#cfd9e5"
            strokeWidth="3"
          />
        </svg>

        {/* ===========================
            SMART CITY (BOTTOM ONLY)
        ============================ */}

        <div className="absolute bottom-5 left-0 w-full flex justify-center items-end gap-12 opacity-[0.12]">

          {/* Left Building */}
          <div className="relative">
            <div
              className="w-20 h-28 rounded-t-lg"
              style={{
                background:
                  "linear-gradient(180deg,#9DB6D8,#45638B)"
              }}
            />
            <div className="absolute inset-3 grid grid-cols-3 gap-1">
              {Array.from({ length: 15 }).map((_, i) => (
                <span
                  key={i}
                  className="rounded-sm bg-yellow-200/70"
                />
              ))}
            </div>
          </div>

          {/* Tree */}
          <TreeIcon
            className="w-9 h-9 mb-3"
            style={{ color: "#2E7D50" }}
          />

          {/* Government Building */}

          <div className="relative">

            <svg width="120" height="110">

              <polygon
                points="60,5 15,35 105,35"
                fill="#C89229"
              />

              <rect
                x="20"
                y="35"
                width="80"
                height="60"
                rx="3"
                fill="#234A78"
              />

              <rect
                x="52"
                y="62"
                width="16"
                height="33"
                fill="white"
              />

              {[0, 1, 2, 3].map((r) =>
                [0, 1].map((c) => (
                  <rect
                    key={`${r}${c}`}
                    x={34 + c * 34}
                    y={45 + r * 10}
                    width="8"
                    height="6"
                    fill="#FFD86B"
                  />
                ))
              )}
            </svg>

          </div>

          {/* Tree */}

          <TreeIcon
            className="w-9 h-9 mb-3"
            style={{ color: "#2E7D50" }}
          />

          {/* Right Building */}

          <div className="relative">
            <div
              className="w-20 h-24 rounded-t-lg"
              style={{
                background:
                  "linear-gradient(180deg,#A8C6B0,#3F745E)"
              }}
            />

            <div className="absolute inset-3 grid grid-cols-3 gap-1">
              {Array.from({ length: 12 }).map((_, i) => (
                <span
                  key={i}
                  className="rounded-sm bg-yellow-200/70"
                />
              ))}
            </div>
          </div>

        </div>

        {/* Small Cars */}

        <div
          className="absolute bottom-[122px] left-[22%] w-8 h-3 rounded-full opacity-10"
          style={{ background: "#234A78" }}
        />

        <div
          className="absolute bottom-[118px] right-[24%] w-10 h-3 rounded-full opacity-10"
          style={{ background: "#C89229" }}
        />

        {/* Trees Across Bottom */}

        {[8, 18, 30, 70, 82, 92].map((x) => (
          <div
            key={x}
            className="absolute bottom-2 opacity-[0.12]"
            style={{ left: `${x}%` }}
          >
            <TreeIcon
              className="w-8 h-8"
              style={{ color: "#2E7D50" }}
            />
          </div>
        ))

        }

        {/* Motto */}

        <div
          className="absolute top-44 right-8 hidden xl:block opacity-[20]"
        >
          <h1
            style={{
              fontSize: 46,
              fontWeight: 900,
              color: "#1F3A5F",
              lineHeight: 1,
            }}
          >
            Your City.
            <br />
            Your Voice.
          </h1>

          <div
            style={{
              marginTop: 8,
              letterSpacing: 6,
              color: "#C89229",
              fontWeight: 700,
              fontSize: 12,
            }}
          >
            REPORT • TRACK • RESOLVE
          </div>
        </div>

      </div>
    </>
  );
}