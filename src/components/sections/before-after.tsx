"use client";

import Image from "next/image";
import { useState } from "react";
import { images } from "@/lib/images";
import { copy } from "@/data/copy";
import { FadeIn } from "@/components/motion/fade-in";
import { PageContainer, Section, SectionIntro } from "@/components/layout/section";

export function BeforeAfterSection() {
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const content = copy.bridal.beforeAfter;

  const updatePosition = (clientX: number, rect: DOMRect) => {
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(98, Math.max(2, pct)));
  };

  return (
    <Section theme="light" id="before-after">
      <PageContainer>
        <FadeIn>
          <SectionIntro
            overline={content.overline}
            title={content.title}
            lead={content.lead}
            align="center"
            className="mx-auto"
          />
        </FadeIn>
        <FadeIn delay={0.1}>
          <div
            className="relative aspect-[4/5] max-w-md mx-auto overflow-hidden rounded-sm cursor-ew-resize select-none img-editorial touch-none"
            onMouseDown={() => setDragging(true)}
            onMouseUp={() => setDragging(false)}
            onMouseLeave={() => setDragging(false)}
            onMouseMove={(e) => {
              if (!dragging) return;
              updatePosition(e.clientX, e.currentTarget.getBoundingClientRect());
            }}
            onTouchStart={() => setDragging(true)}
            onTouchEnd={() => setDragging(false)}
            onTouchMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              updatePosition(e.touches[0].clientX, rect);
            }}
          >
            <Image src={images.beforeAfter.after} alt="After bridal makeup at Luxe Studio" fill className="object-cover" sizes="400px" />
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${position}%` }}
            >
              <div
                className="relative h-full"
                style={{
                  width: position > 0 ? `${(100 / position) * 100}%` : "100%",
                }}
              >
                <Image
                  src={images.beforeAfter.before}
                  alt="Before bridal makeup at Luxe Studio"
                  fill
                  className="object-cover"
                  sizes="400px"
                />
              </div>
            </div>
            <div
              className="absolute top-0 bottom-0 w-px bg-gold shadow-[0_0_12px_rgba(201,168,106,0.5)]"
              style={{ left: `${position}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-gold/60 bg-black/40 backdrop-blur-sm flex items-center justify-center">
                <span className="text-gold text-xs">↔</span>
              </div>
            </div>
            <span className="absolute bottom-4 left-4 type-overline text-[0.625rem] text-ivory/80 bg-black/40 px-3 py-1.5 backdrop-blur-sm">
              Before
            </span>
            <span className="absolute bottom-4 right-4 type-overline text-[0.625rem] text-ivory/80 bg-black/40 px-3 py-1.5 backdrop-blur-sm">
              After
            </span>
          </div>
        </FadeIn>
      </PageContainer>
    </Section>
  );
}
