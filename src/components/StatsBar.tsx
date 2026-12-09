"use client";

const row1 = [
  { number: "500+", label: "Threats Blocked Daily" },
  { number: "99.9%", label: "Uptime Guaranteed" },
  { number: "24/7", label: "SOC Coverage" },
  { number: "10+", label: "Businesses Protected" },
  { number: "< 15min", label: "Mean Response Time" },
  { number: "500+", label: "Threats Blocked Daily" },
  { number: "99.9%", label: "Uptime Guaranteed" },
  { number: "24/7", label: "SOC Coverage" },
  { number: "10+", label: "Businesses Protected" },
  { number: "< 15min", label: "Mean Response Time" },
];

const row2 = [
  { number: "AI-Powered", label: "Threat Detection" },
  { number: "Karachi", label: "Based, Global Reach" },
  { number: "Zero", label: "Tolerance for Breaches" },
  { number: "Full", label: "Forensic Trail Included" },
  { number: "Instant", label: "Automated Response" },
  { number: "AI-Powered", label: "Threat Detection" },
  { number: "Karachi", label: "Based, Global Reach" },
  { number: "Zero", label: "Tolerance for Breaches" },
  { number: "Full", label: "Forensic Trail Included" },
  { number: "Instant", label: "Automated Response" },
];

const StatsBar = () => {
  return (
    <section className="home-stats-bar">
      <div className="home-stats-bar__row home-stats-bar__row--first">
        <div style={{
          display: "flex",
          width: "max-content",
          animation: "marquee-left 30s linear infinite",
        }}>
          {row1.map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "32px", paddingRight: "64px" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
                <span style={{ fontFamily: "Space Grotesk", fontWeight: 800, fontSize: "clamp(22px, 2.5vw, 32px)", color: "#00C2FF", whiteSpace: "nowrap" }}>
                  {item.number}
                </span>
                <span style={{ fontFamily: "Inter", fontSize: "13px", color: "rgba(232,237,245,0.45)", whiteSpace: "nowrap", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  {item.label}
                </span>
              </div>
              <div style={{ width: "4px", height: "4px", borderRadius: "50%", background: "rgba(0,194,255,0.4)", flexShrink: 0 }} />
            </div>
          ))}
        </div>
      </div>
      <div className="home-stats-bar__row">
        <div style={{
          display: "flex",
          width: "max-content",
          animation: "marquee-right 35s linear infinite",
        }}>
          {row2.map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "32px", paddingRight: "64px" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
                <span style={{ fontFamily: "Space Grotesk", fontWeight: 800, fontSize: "clamp(22px, 2.5vw, 32px)", color: "rgba(232,237,245,0.9)", whiteSpace: "nowrap" }}>
                  {item.number}
                </span>
                <span style={{ fontFamily: "Inter", fontSize: "13px", color: "rgba(232,237,245,0.35)", whiteSpace: "nowrap", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  {item.label}
                </span>
              </div>
              <div style={{ width: "4px", height: "4px", borderRadius: "50%", background: "rgba(232,237,245,0.15)", flexShrink: 0 }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsBar;
