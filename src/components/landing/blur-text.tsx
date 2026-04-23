import * as React from "react";

type Props = {
  text: string;
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
  /** Per-word stagger in ms */
  stagger?: number;
  /** Initial delay before first word */
  delay?: number;
};

/**
 * Reveals text word-by-word with a blur-to-clear effect when scrolled into view.
 */
export function BlurText({
  text,
  as = "p",
  className = "",
  stagger = 60,
  delay = 0,
}: Props) {
  const ref = React.useRef<HTMLElement | null>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const words = text.split(" ");
  const Tag = as as React.ElementType;

  return (
    <Tag ref={ref as React.Ref<HTMLElement>} className={className}>
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <span
            className="blur-word"
            style={{
              transitionDelay: `${delay + i * stagger}ms`,
              filter: visible ? "blur(0)" : "blur(10px)",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(8px)",
            }}
          >
            {w}
          </span>
          {i < words.length - 1 ? " " : ""}
        </React.Fragment>
      ))}
    </Tag>
  );
}
