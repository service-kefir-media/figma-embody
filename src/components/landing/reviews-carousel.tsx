import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeftIcon, ChevronRightIcon, StarIcon, QuoteIcon } from "./icons";

export type Review = {
  source: string;
  text: string;
  initials: string;
  name: string;
  date: string;
};

export function ReviewsCarousel({ reviews }: { reviews: Review[] }) {
  const [emblaRef, embla] = useEmblaCarousel({
    align: "start",
    loop: true,
    slidesToScroll: 1,
  });
  const [selected, setSelected] = React.useState(0);
  const [snaps, setSnaps] = React.useState<number[]>([]);

  React.useEffect(() => {
    if (!embla) return;
    const onSelect = () => setSelected(embla.selectedScrollSnap());
    setSnaps(embla.scrollSnapList());
    embla.on("select", onSelect);
    embla.on("reInit", () => {
      setSnaps(embla.scrollSnapList());
      onSelect();
    });
    onSelect();
    return () => {
      embla.off("select", onSelect);
    };
  }, [embla]);

  const scrollPrev = () => embla?.scrollPrev();
  const scrollNext = () => embla?.scrollNext();

  return (
    <>
      <div className="flex items-center gap-3 justify-end mb-6">
        <button
          onClick={scrollPrev}
          className="size-12 border border-line-dark flex items-center justify-center text-paper hover:bg-[oklch(0.22_0_0)] transition-colors"
          aria-label="Предыдущий отзыв"
        >
          <ChevronLeftIcon className="size-[18px]" />
        </button>
        <span className="text-[14px] text-muted-paper w-16 text-center font-mono">
          {String(selected + 1).padStart(2, "0")} / {String(snaps.length).padStart(2, "0")}
        </span>
        <button
          onClick={scrollNext}
          className="size-12 border border-line-dark flex items-center justify-center text-paper hover:bg-[oklch(0.22_0_0)] transition-colors"
          aria-label="Следующий отзыв"
        >
          <ChevronRightIcon className="size-[18px]" />
        </button>
      </div>

      <div className="overflow-hidden -mx-2" ref={emblaRef}>
        <div className="flex">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="px-2 shrink-0 grow-0 basis-full sm:basis-1/2 lg:basis-1/3"
            >
              <div className="group card-lift bg-[oklch(0.16_0_0)] border border-line-darker hover:border-line-dark p-10 flex flex-col h-full min-h-[424px]">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <StarIcon key={j} className="size-3 text-accent-yellow" />
                    ))}
                  </div>
                  <span className="border border-line-dark h-[26px] px-3 inline-flex items-center text-[12px] text-muted-paper">
                    {r.source}
                  </span>
                </div>
                <QuoteIcon className="size-5 text-line-dark mt-6 transition-colors group-hover:text-accent-blue" />
                <p className="mt-4 text-[14px] leading-[1.625] text-[oklch(0.7_0_0)] flex-1">
                  {r.text}
                </p>
                <div className="mt-6 pt-6 border-t border-line-darker flex items-center gap-3">
                  <div className="size-10 border border-line-dark flex items-center justify-center text-paper text-[14px]">
                    {r.initials}
                  </div>
                  <div>
                    <div className="text-paper text-[14px]">{r.name}</div>
                    <div className="text-[12px] text-muted-paper">{r.date}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex justify-center gap-2">
        {snaps.map((_, i) => (
          <button
            key={i}
            onClick={() => embla?.scrollTo(i)}
            aria-label={`Перейти к отзыву ${i + 1}`}
            className={`h-1 transition-all duration-300 ${
              selected === i ? "w-10 bg-paper" : "w-4 bg-line-dark hover:bg-muted-paper"
            }`}
          />
        ))}
      </div>
    </>
  );
}
