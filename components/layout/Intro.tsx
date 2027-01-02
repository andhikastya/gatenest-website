"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/use-scroll-frame";

const GATE = "M410 620V470a90 90 0 0 1 180 0v150z";

/**
 * Intro: portal gerbang.
 * 1. logo GateNEST muncul di tengah layar navy
 * 2. cincin gerbang (kuning, ungu) mengembang seperti terowongan
 * 3. gerbang terbuka sampai halaman terlihat, logo "terbang" melewatinya
 */
export function Intro() {
  const [gone, setGone] = useState(false);
  const hole = useRef<SVGPathElement>(null);
  const logo = useRef<HTMLImageElement>(null);
  const ringYellow = useRef<SVGPathElement>(null);
  const ringPurple = useRef<SVGPathElement>(null);
  const ringBlue = useRef<SVGPathElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const reveal = () => root.classList.add("intro-done");
    let cancelled = false;
    const remove = () => {
      if (!cancelled) setGone(true);
    };

    const h = hole.current;
    const skip = root.classList.contains("intro-skip"); // datang dari halaman lain
    if (!h || skip || prefersReducedMotion() || typeof h.animate !== "function") {
      reveal();
      remove();
      return;
    }

    const open = "cubic-bezier(0.76, 0, 0.24, 1)";
    const opts = (delay: number, duration: number, easing = open): KeyframeAnimationOptions => ({
      delay,
      duration,
      easing,
      fill: "forwards",
    });
    const ring = (el: Element, delay: number, from = 0.55) =>
      el.animate(
        [
          { transform: `scale(${from})`, opacity: 0 },
          { opacity: 1, offset: 0.12 },
          { transform: "scale(11)", opacity: 1 },
        ],
        opts(delay, 1150),
      );

    const anims: Animation[] = [
      // 1. logo masuk
      logo.current!.animate(
        [
          { opacity: 0, transform: "scale(0.5) rotate(-12deg)" },
          { opacity: 1, transform: "scale(1) rotate(0deg)" },
        ],
        opts(0, 520, "cubic-bezier(0.34, 1.56, 0.64, 1)"),
      ),
      // 2. cincin gerbang mengembang
      ring(ringYellow.current!, 300),
      ring(ringPurple.current!, 430),
      // 3. bingkai biru mengikuti tepi gerbang
      ringBlue.current!.animate(
        [
          { transform: "scale(0)", opacity: 1 },
          { transform: "scale(11)", opacity: 1 },
        ],
        opts(640, 1050),
      ),
      logo.current!.animate(
        [
          { opacity: 1, transform: "scale(1)" },
          { opacity: 0, transform: "scale(2.6)" },
        ],
        opts(720, 480, "cubic-bezier(0.5, 0, 0.75, 0)"),
      ),
    ];
    // 3. gerbang terbuka
    const gate = h.animate([{ transform: "scale(0)" }, { transform: "scale(11)" }], opts(640, 1050));
    anims.push(gate);

    const heroIn = setTimeout(reveal, 700); // hero masuk saat gerbang mulai terbuka
    const failsafe = setTimeout(() => {
      reveal();
      remove();
    }, 3000);
    gate.finished.catch(() => {}).finally(remove);

    return () => {
      cancelled = true;
      clearTimeout(heroIn);
      clearTimeout(failsafe);
      anims.forEach((a) => a.cancel());
    };
  }, []);

  if (gone) return null;

  return (
    <div className="intro" aria-hidden="true">
      <svg className="intro__svg" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">
        <defs>
          <mask id="gate-mask" maskUnits="userSpaceOnUse" x="-1000" y="-1000" width="3000" height="3000">
            <rect x="-1000" y="-1000" width="3000" height="3000" fill="#fff" />
            <path ref={hole} className="intro__hole" d={GATE} fill="#000" />
          </mask>
        </defs>
        <rect className="intro__cover" x="-1000" y="-1000" width="3000" height="3000" mask="url(#gate-mask)" />
        <path ref={ringYellow} className="intro__ring intro__ring--yellow" d={GATE} />
        <path ref={ringPurple} className="intro__ring intro__ring--purple" d={GATE} />
        <path ref={ringBlue} className="intro__ring intro__ring--blue" d={GATE} />
      </svg>
      <Image
        ref={logo}
        className="intro__logo"
        src="/logo-gatenest-white.svg"
        alt=""
        width={178}
        height={125}
        loading="eager"
      />
    </div>
  );
}
