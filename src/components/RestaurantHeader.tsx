import { GridPattern } from "@/src/components/grid-pattern";

export function RestaurantsHeader() {
  return (
    <section className="relative w-full bg-white">
      {/* CONTENT CANVAS */}
      <div className="relative mx-auto max-w-5xl px-6 pt-20 pb-16 text-center">
        {/* Eyebrow */}
        <div className="mb-6 flex justify-center">
          <span className="inline-flex items-center rounded-full border border-zinc-200 px-4 py-1 text-sm text-zinc-600">
            Restaurants
          </span>
        </div>

        {/* Title */}
        <h1 className="text-5xl font-semibold tracking-tight text-zinc-900">
          Find a place you’ll love to order from.
        </h1>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-500">
          Discover curated restaurants and menus crafted to deliver
          exceptional food experiences.
        </p>
      </div>

      {/* GRID SECTION (DECORATIVE ONLY) */}
      <div className="relative h-36 overflow-hidden">
        <GridPattern className="absolute inset-0 opacity-[0.25]" />
      </div>
    </section>
  );
}
