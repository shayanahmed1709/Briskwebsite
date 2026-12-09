"use client";

import { useEffect, useRef, useState } from "react";
import TextAnimate from "@/components/ui/TextAnimate";

const industries = [
  {
    id: "01",
    name: "Finance & Banking",
    tag: "HIGH RISK",
    description: "Protect payment data, banking systems, and customer trust from targeted attacks.",
    services: "SOC · PCI-DSS · Penetration Testing",
  },
  {
    id: "02",
    name: "Healthcare",
    tag: "HIPAA REGULATED",
    description: "Secure patient records and clinical systems while supporting HIPAA compliance.",
    services: "Compliance · Endpoint Protection",
  },
  {
    id: "03",
    name: "Technology & SaaS",
    tag: "FAST MOVING",
    description: "Protect cloud products, customer data, and fast-moving development teams.",
    services: "App Pentest · Cloud · SOC 2",
  },
  {
    id: "04",
    name: "Government",
    tag: "CRITICAL INFRA",
    description: "Strengthen sensitive public systems with resilient monitoring and response.",
    services: "Threat Intel · Incident Response",
  },
  {
    id: "05",
    name: "Retail & E-Commerce",
    tag: "HIGH VOLUME",
    description: "Secure checkout, POS, and customer data across digital and physical channels.",
    services: "POS Security · Bot Protection",
  },
  {
    id: "06",
    name: "Logistics",
    tag: "24/7 OPS",
    description: "Keep supply chains, endpoints, and round-the-clock operations resilient.",
    services: "SOC · Endpoint · Automation",
  },
  {
    id: "07",
    name: "Manufacturing",
    tag: "OT / IT",
    description: "Protect production networks and operational technology without slowing output.",
    services: "Network Security · Custom ERP",
  },
  {
    id: "08",
    name: "Legal & Compliance",
    tag: "PRIVILEGED DATA",
    description: "Safeguard confidential client records and maintain strict data governance.",
    services: "DLP · Secure Portals",
  },
];

export default function IndustriesFan() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    let frameId: number | null = null;
    const updateArc = () => {
      frameId = null;
      const scrollStart = carousel.scrollLeft;
      const scrollEnd = scrollStart + carousel.clientWidth;
      const center = scrollStart + carousel.clientWidth / 2;
      const radius = carousel.clientWidth / 2;
      const cards = carousel.querySelectorAll<HTMLElement>("[data-industry-card]");

      cards.forEach((card) => {
        const index = Number(card.dataset.industryIndex);
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const isVisible =
          card.offsetLeft + card.offsetWidth > scrollStart &&
          card.offsetLeft < scrollEnd;
        const distance = Math.max(-1, Math.min(1, (cardCenter - center) / radius));
        const drop = Math.pow(Math.abs(distance), 1.8) * 56;
        const rotation = distance * 14;
        const isHovered = hoveredIndex === index;

        card.style.transform = `translateY(${drop - (isHovered ? 18 : 0)}px) rotate(${rotation}deg) scale(${isHovered ? 1.025 : 1})`;
        card.style.zIndex = String(Math.round((1 - Math.abs(distance)) * 10) + (isHovered ? 20 : 0));
        card.style.opacity = isVisible ? "1" : "0";
        card.style.pointerEvents = isVisible ? "auto" : "none";
        card.tabIndex = isVisible ? 0 : -1;
        card.setAttribute("aria-hidden", String(!isVisible));
      });
    };

    const scheduleUpdate = () => {
      if (frameId === null) frameId = requestAnimationFrame(updateArc);
    };

    updateArc();
    carousel.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
      carousel.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [hoveredIndex]);

  const scrollOneCard = (direction: -1 | 1) => {
    const carousel = carouselRef.current;
    const firstCard = carousel?.querySelector<HTMLElement>("[data-industry-card]");
    if (!carousel || !firstCard) return;

    carousel.scrollBy({
      left: direction * (firstCard.offsetWidth + 12),
      behavior: "smooth",
    });
  };

  return (
    <section
      id="industries"
      className="industries-fan"
      style={{
        background: "#E8F3FB",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto 12px",
          padding: "0 24px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            marginBottom: "14px",
          }}
        >
          <div style={{ width: "40px", height: "1px", background: "#00C2FF" }} />
          <span
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "11px",
              fontWeight: 600,
              color: "#087FA5",
              letterSpacing: "0.18em",
            }}
          >
            INDUSTRIES WE SERVE
          </span>
          <div style={{ width: "40px", height: "1px", background: "#00C2FF" }} />
        </div>
        <h2
          style={{
            fontFamily: "Space Grotesk, sans-serif",
            fontWeight: 800,
            fontSize: "clamp(28px,3.5vw,46px)",
            color: "#050810",
            lineHeight: 1.1,
            marginBottom: "12px",
          }}
        >
          <TextAnimate>Built for regulated, high-stakes environments.</TextAnimate>
        </h2>
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "15px",
            color: "rgba(5,8,16,0.65)",
            maxWidth: "460px",
            margin: "0 auto",
            lineHeight: 1.65,
          }}
        >
          BRISK adapts its security controls to the specific risk profile and
          compliance requirements of your sector.
        </p>
      </div>

      <div
        ref={carouselRef}
        aria-label="Industries served carousel"
        role="region"
        style={{
          width: "100%",
          maxWidth: "1400px",
          margin: "0 auto",
          overflowX: "auto",
          overflowY: "hidden",
          scrollbarWidth: "thin",
          scrollbarColor: "rgba(0,194,255,0.5) transparent",
          scrollSnapType: "x mandatory",
          scrollPaddingInline: "clamp(28px, 5.2vw, 70px)",
          WebkitOverflowScrolling: "touch",
        }}
      >
        <div
          className="industries-fan-track"
          style={{
            position: "relative",
            display: "flex",
            alignItems: "flex-start",
            gap: "12px",
            width: "max-content",
            boxSizing: "border-box",
          }}
        >
          {industries.map((industry, index) => {
            const isHovered = hoveredIndex === index;

            return (
              <article
                key={industry.id}
                className="industries-fan-card brisk-hover-card"
                data-industry-card
                data-industry-index={index}
                aria-label={`${industry.name}: ${industry.description}`}
                tabIndex={0}
                onMouseEnter={() => {
                  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                    setHoveredIndex(index);
                  }
                }}
                onMouseLeave={() => setHoveredIndex(null)}
                onFocus={() => setHoveredIndex(index)}
                onBlur={() => setHoveredIndex(null)}
                style={{
                  position: "relative",
                  boxSizing: "border-box",
                  scrollSnapAlign: "start",
                  transformOrigin: "50% 100%",
                  transition: "transform 90ms linear, opacity 180ms ease, box-shadow 250ms ease, border-color 250ms ease",
                  background: "#050810",
                  color: "#FFFFFF",
                  border: isHovered
                    ? "1px solid rgba(0,194,255,0.8)"
                    : "1px solid rgba(0,194,255,0.2)",
                  borderRadius: "18px",
                  boxShadow: isHovered
                    ? "0 28px 56px rgba(0,0,0,0.3), 0 0 28px rgba(0,194,255,0.2)"
                    : "0 18px 40px rgba(5,8,16,0.2)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  outline: "none",
                }}
              >
                <div>
                  <div
                    className="industries-fan-card__visual"
                    aria-hidden="true"
                    style={{
                      borderRadius: "12px",
                      background:
                        "radial-gradient(circle at 72% 28%, rgba(0,194,255,0.38), transparent 34%), linear-gradient(135deg, rgba(0,194,255,0.14), rgba(255,255,255,0.02))",
                      border: "1px solid rgba(0,194,255,0.15)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      overflow: "hidden",
                    }}
                  >
                    <span
                      className="industries-fan-card__number"
                      style={{
                        fontFamily: "Space Grotesk, sans-serif",
                        fontWeight: 800,
                        lineHeight: 1,
                        color: "rgba(255,255,255,0.84)",
                        letterSpacing: "-0.08em",
                      }}
                    >
                      {industry.id}
                    </span>
                  </div>
                  <div
                    className="industries-fan-card__tag"
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontWeight: 700,
                      color: "#00C2FF",
                      letterSpacing: "0.13em",
                    }}
                  >
                    {industry.tag}
                  </div>
                  <h3
                    className="industries-fan-card__title"
                    style={{
                      fontFamily: "Space Grotesk, sans-serif",
                      fontWeight: 800,
                      color: "#FFFFFF",
                      lineHeight: 1.16,
                      margin: 0,
                    }}
                  >
                    {industry.name}
                  </h3>
                  <p
                    className="industries-fan-card__description"
                    style={{
                      fontFamily: "Inter, sans-serif",
                      color: "rgba(255,255,255,0.72)",
                      lineHeight: 1.55,
                    }}
                  >
                    {industry.description}
                  </p>
                </div>
                <div>
                  <div
                    style={{
                      width: "100%",
                      height: "1px",
                      background: "rgba(255,255,255,0.18)",
                      marginBottom: "8px",
                    }}
                  />
                  <p
                    className="industries-fan-card__services"
                    style={{
                      fontFamily: "Inter, sans-serif",
                      color: "rgba(255,255,255,0.68)",
                      lineHeight: 1.5,
                      margin: 0,
                    }}
                  >
                    {industry.services}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "16px",
          marginTop: "8px",
        }}
      >
        <button
          type="button"
          aria-label="Previous industries"
          onClick={() => scrollOneCard(-1)}
          style={{
            width: "38px",
            height: "38px",
            border: "1px solid rgba(5,8,16,0.2)",
            borderRadius: "50%",
            background: "#050810",
            color: "#FFFFFF",
            fontSize: "22px",
            lineHeight: 1,
            cursor: "pointer",
          }}
        >
          ‹
        </button>
        <span
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "10px",
            fontWeight: 700,
            color: "rgba(5,8,16,0.55)",
            letterSpacing: "0.14em",
          }}
        >
          8 INDUSTRIES · SLIDE TO EXPLORE
        </span>
        <button
          type="button"
          aria-label="Next industries"
          onClick={() => scrollOneCard(1)}
          style={{
            width: "38px",
            height: "38px",
            border: "1px solid rgba(5,8,16,0.2)",
            borderRadius: "50%",
            background: "#050810",
            color: "#FFFFFF",
            fontSize: "22px",
            lineHeight: 1,
            cursor: "pointer",
          }}
        >
          ›
        </button>
      </div>
    </section>
  );
}
