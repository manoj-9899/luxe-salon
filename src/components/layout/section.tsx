import { cn } from "@/lib/utils";

type SectionTheme = "light" | "dark" | "accent" | "elevated";

const themeClasses: Record<SectionTheme, string> = {
  light: "bg-ivory text-warm-900",
  dark: "bg-black text-ivory",
  accent: "bg-black text-ivory",
  elevated: "bg-surface-elevated text-warm-700",
};

export function Section({
  theme = "light",
  className,
  id,
  children,
}: {
  theme?: SectionTheme;
  className?: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "py-14 md:py-28 lg:py-36",
        themeClasses[theme],
        className
      )}
    >
      {children}
    </section>
  );
}

export function PageContainer({
  narrow,
  className,
  children,
}: {
  narrow?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 md:px-12 lg:px-16",
        narrow ? "max-w-[680px]" : "max-w-[1180px]",
        className
      )}
    >
      {children}
    </div>
  );
}

export function GoldRule({
  className,
  wide,
  center,
}: {
  className?: string;
  wide?: boolean;
  center?: boolean;
}) {
  return (
    <span
      className={cn(
        wide ? "gold-rule-wide" : "gold-rule",
        center && "mx-auto",
        "mb-6",
        className
      )}
      aria-hidden
    />
  );
}

export function Overline({
  children,
  gold,
  className,
}: {
  children: React.ReactNode;
  gold?: boolean;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "type-overline mb-5",
        gold ? "text-gold-text" : "text-warm-muted",
        className
      )}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  children,
  className,
  as: Tag = "h2",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <Tag className={cn("type-display-lg mb-6 text-balance", className)}>
      {children}
    </Tag>
  );
}

export function SectionLead({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "type-body-lg text-warm-700 max-w-xl leading-relaxed",
        className
      )}
    >
      {children}
    </p>
  );
}

export function SectionIntro({
  overline,
  title,
  lead,
  align = "left",
  gold,
  className,
}: {
  overline?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  gold?: boolean;
  className?: string;
}) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "mb-10 md:mb-20 max-w-2xl",
        centered && "mx-auto text-center max-w-3xl",
        className
      )}
    >
      {overline && (
        <Overline gold={gold} className={centered ? "text-center" : undefined}>
          {overline}
        </Overline>
      )}
      <GoldRule center={centered} />
      <SectionHeading className={centered ? "text-center mx-auto" : undefined}>
        {title}
      </SectionHeading>
      {lead && (
        <SectionLead className={centered ? "mx-auto text-center" : undefined}>
          {lead}
        </SectionLead>
      )}
    </div>
  );
}
