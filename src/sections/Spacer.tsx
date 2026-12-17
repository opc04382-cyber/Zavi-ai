export function Spacer() {
  return (
    <div className="inset-0 bg-[#050508] fixed z-[-1] bg-[rgb(5_5_8/var(--tw-bg-opacity,1))] [inset:0px]">
      <div className="absolute inset-0 pointer-events-none [position:absolute] z-2 bg-[radial-gradient(circle,rgba(5,5,12,0),rgba(0,0,0,0.7))] [inset:0px]" />
      <div className="absolute blur-[140px] rounded-full pointer-events-none [position:absolute] left-[25%] top-[-10%] z-0 bg-[rgba(186,230,253,0.25)] mix-blend-screen rounded-[9999px] size-[700px] focus-visible:rounded-md" />
      <div className="absolute blur-[100px] rounded-full pointer-events-none [position:absolute] left-[28%] top-[-5%] z-0 bg-[rgba(255,255,255,0.3)] mix-blend-screen rounded-[9999px] size-[300px] focus-visible:rounded-md" />
      <div className="absolute -translate-x-1/2 -translate-y-1/2 blur-[180px] rounded-full pointer-events-none [position:absolute] left-[50%] top-[50%] z-0 h-[90vh] w-[90vw] bg-[rgba(212,168,83,0.1)] rounded-[9999px] focus-visible:rounded-md" />
      <div className="absolute blur-[180px] rounded-full pointer-events-none [position:absolute] right-0 top-0 z-0 h-[60vh] w-[60vw] bg-[rgba(30,64,175,0.15)] rounded-[9999px] focus-visible:rounded-md" />
      <div className="absolute blur-[180px] rounded-full pointer-events-none [position:absolute] bottom-0 left-0 z-0 h-[50vh] w-[50vw] bg-[rgba(55,48,163,0.15)] rounded-[9999px] focus-visible:rounded-md" />
      <div className="absolute inset-0 [position:absolute] opacity-[0.9] [inset:0px]">
        <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", pointerEvents: "auto" }}>
          <div style={{ width: "100%", height: "100%" }}>
            <img src="https://c.animaapp.com/G0RbcNMVWNijjyBLyloJQQ/assets/inline-24.png" style={{ display: "block", width: "1280px", height: "1000px" }} width="1280" height="1000" />
          </div>
        </div>
      </div>
    </div>
  );
}
