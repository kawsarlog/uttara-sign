// CSS-only illustrations of each signage category. Used where genuine
// Uttara Sign project photos are not available yet; they are clearly
// illustrative and carry no third-party image rights.

const wall =
  "absolute inset-0 bg-[#1b1b1d] [background-image:radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.08),transparent_60%),linear-gradient(180deg,rgba(255,255,255,0.03),rgba(0,0,0,0.35))]";

function ThreeDLetters({ text }) {
  return (
    <>
      <div className={wall} />
      <div
        className="relative text-[clamp(30px,9cqw,52px)] font-black tracking-tight text-[#f4f4f4]"
        style={{
          textShadow:
            "1px 1px 0 #c9c9c9,2px 2px 0 #b3b3b3,3px 3px 0 #9d9d9d,4px 4px 0 #878787,5px 5px 0 #717171,6px 6px 0 #5b5b5b,10px 14px 18px rgba(0,0,0,0.6)",
        }}
      >
        {text}
      </div>
      <div className="absolute bottom-[22%] left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
    </>
  );
}

function LedNeon({ text }) {
  return (
    <>
      <div className="absolute inset-0 bg-[#0b0b10] [background-image:radial-gradient(circle_at_50%_45%,rgba(230,57,70,0.25),transparent_62%)]" />
      <div
        className="relative rounded-2xl border-2 border-[#ff4d5a] px-6 py-4 text-[clamp(26px,8cqw,46px)] font-extrabold tracking-[0.08em] text-[#ffe9eb]"
        style={{
          textShadow: "0 0 6px #ff4d5a,0 0 16px #ff4d5a,0 0 32px #e63946,0 0 56px #e63946",
          boxShadow: "0 0 14px #ff4d5a,0 0 34px rgba(230,57,70,0.6),inset 0 0 14px rgba(255,77,90,0.5)",
        }}
      >
        {text}
      </div>
    </>
  );
}

function Acrylic({ text }) {
  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-br from-[#d9dde3] via-[#eef0f3] to-[#c7ccd3]" />
      <div className="absolute inset-x-0 top-0 h-1/2 bg-[repeating-linear-gradient(90deg,rgba(0,0,0,0.035)_0_2px,transparent_2px_60px)]" />
      <div className="relative w-[74%] rounded-xl border border-white/80 bg-white/40 px-5 py-7 text-center shadow-[0_24px_40px_-12px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md">
        <span className="absolute left-3 top-3 h-2.5 w-2.5 rounded-full bg-gradient-to-br from-white to-[#9aa0a8] shadow" />
        <span className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-gradient-to-br from-white to-[#9aa0a8] shadow" />
        <span className="absolute bottom-3 left-3 h-2.5 w-2.5 rounded-full bg-gradient-to-br from-white to-[#9aa0a8] shadow" />
        <span className="absolute bottom-3 right-3 h-2.5 w-2.5 rounded-full bg-gradient-to-br from-white to-[#9aa0a8] shadow" />
        <span className="text-[clamp(22px,6.5cqw,36px)] font-extrabold tracking-tight text-[#1D1D1D]">
          {text}
        </span>
        <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.3em] text-[#E63946]">
          Reception
        </span>
      </div>
    </>
  );
}

function Metal({ text }) {
  return (
    <>
      <div className="absolute inset-0 bg-[#2a2622] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.025)_0_1px,transparent_1px_7px),radial-gradient(circle_at_50%_40%,rgba(255,220,170,0.12),transparent_60%)]" />
      <div
        className="relative bg-clip-text text-[clamp(30px,9cqw,52px)] font-black tracking-[0.04em] text-transparent"
        style={{
          backgroundImage:
            "linear-gradient(180deg,#fff 0%,#d8d8d8 30%,#8d8d8d 50%,#e9e9e9 70%,#9c9c9c 100%)",
          filter: "drop-shadow(3px 5px 4px rgba(0,0,0,0.55))",
        }}
      >
        {text}
      </div>
    </>
  );
}

function Shopfront({ text }) {
  return (
    <>
      <div className="absolute inset-0 bg-[#d7d2cb]" />
      <div className="absolute inset-x-[8%] top-[16%] flex h-[24%] items-center justify-center rounded-sm bg-[#1D1D1D] shadow-xl">
        <span className="text-[clamp(18px,6cqw,30px)] font-black tracking-[0.14em] text-white">
          {text}
        </span>
        <span className="absolute bottom-0 left-0 h-1 w-full bg-[#E63946]" />
      </div>
      <div className="absolute inset-x-[8%] bottom-0 top-[44%] grid grid-cols-3 gap-1.5 bg-[#2b2b2b] p-1.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="bg-gradient-to-b from-[#f4d9a8] via-[#d9b27a] to-[#8a6a43] opacity-90"
          />
        ))}
      </div>
    </>
  );
}

function Office({ text }) {
  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-b from-[#f2f0ec] to-[#dcd8d1]" />
      <div className="absolute inset-x-0 top-0 h-[68%] bg-[repeating-linear-gradient(90deg,#c9a77c_0_22px,#bb9669_22px_24px)] opacity-90" />
      <div className="relative -mt-[18%] flex flex-col items-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1D1D1D] text-2xl font-black text-white shadow-lg">
          {text.charAt(0)}
        </span>
        <span
          className="mt-3 text-[clamp(20px,6cqw,32px)] font-extrabold tracking-[0.12em] text-[#1D1D1D]"
          style={{ textShadow: "0 2px 2px rgba(0,0,0,0.25)" }}
        >
          {text}
        </span>
      </div>
      <div className="absolute bottom-0 left-1/2 h-[22%] w-2/3 -translate-x-1/2 rounded-t-lg bg-[#1D1D1D]" />
    </>
  );
}

function Pylon({ text }) {
  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-b from-[#7fb0d8] via-[#b9d4e8] to-[#e8e0d0]" />
      <div className="absolute inset-x-0 bottom-0 h-[14%] bg-[#6b6b6b]" />
      <div className="relative mt-[6%] flex h-[78%] w-[34%] flex-col overflow-hidden rounded-t-md bg-[#1D1D1D] shadow-2xl">
        <div className="flex h-[30%] items-center justify-center bg-[#E63946]">
          <span className="text-[clamp(11px,3.2cqw,16px)] font-black tracking-[0.12em] text-white">
            {text}
          </span>
        </div>
        {[0, 1, 2].map((i) => (
          <div key={i} className="mx-2 mt-2 h-[12%] rounded-sm bg-white/90" />
        ))}
      </div>
    </>
  );
}

function Printing({ text }) {
  return (
    <>
      <div className="absolute inset-0 bg-[#ece9e4]" />
      <div className="relative w-[80%] rotate-[-3deg] rounded-sm bg-white p-5 shadow-[0_22px_40px_-14px_rgba(0,0,0,0.45)]">
        {["left-2 top-2", "right-2 top-2", "left-2 bottom-2", "right-2 bottom-2"].map((pos) => (
          <span
            key={pos}
            className={`absolute ${pos} h-2.5 w-2.5 rounded-full border-2 border-[#9a9a9a] bg-[#e5e5e5]`}
          />
        ))}
        <div className="rounded-sm bg-gradient-to-r from-[#E63946] to-[#b71d2a] px-4 py-5 text-center">
          <span className="block text-[clamp(18px,5.5cqw,28px)] font-black tracking-tight text-white">
            {text}
          </span>
          <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.3em] text-white/85">
            Grand Opening
          </span>
        </div>
      </div>
    </>
  );
}

const variants = {
  "3d-letters": ThreeDLetters,
  led: LedNeon,
  acrylic: Acrylic,
  metal: Metal,
  shopfront: Shopfront,
  office: Office,
  outdoor: Pylon,
  printing: Printing,
};

export default function SignMockup({ variant, text = "YOUR BRAND", className = "" }) {
  const Variant = variants[variant] || ThreeDLetters;
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 flex items-center justify-center overflow-hidden [container-type:inline-size] ${className}`}
    >
      <Variant text={text} />
    </div>
  );
}
