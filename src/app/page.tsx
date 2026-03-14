import { Flame, Sparkles, Heart } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* ===== Hero Section ===== */}
      <section className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-6 text-center">
        {/* Decorative gradient background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{ background: "var(--gradient-soft)" }}
        />

        <div className="relative z-10 max-w-3xl">
          {/* Brand icon */}
          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-coral/20">
            <Flame className="h-10 w-10 text-coral" />
          </div>

          {/* Heading */}
          <h1 className="mb-6 font-heading text-5xl font-bold leading-tight tracking-tight text-plum md:text-7xl">
            Velas que iluminan{" "}
            <span className="bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent">
              momentos
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mb-10 max-w-xl font-body text-lg leading-relaxed text-plum/70 md:text-xl">
            Artesanales, aromáticas y hechas con amor. Cada vela cuenta una historia
            de calidez y dedicación.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="/catalogo"
              className="inline-flex items-center gap-2 rounded-full px-8 py-4 font-body text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
              style={{ background: "var(--gradient-hero)" }}
            >
              <Sparkles className="h-4 w-4" />
              Explorar Catálogo
            </a>
            <a
              href="/nosotros"
              className="inline-flex items-center gap-2 rounded-full border-2 border-plum/20 bg-white/50 px-8 py-4 font-body text-sm font-semibold text-plum backdrop-blur-sm transition-all duration-300 hover:border-coral hover:bg-white/80"
            >
              Nuestra Historia
            </a>
          </div>
        </div>
      </section>

      {/* ===== Features Preview ===== */}
      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
          {[
            {
              icon: Flame,
              title: "100% Artesanal",
              description:
                "Cada vela es hecha a mano con dedicación y los mejores materiales naturales.",
            },
            {
              icon: Heart,
              title: "Aromas Únicos",
              description:
                "Fragancias cuidadosamente seleccionadas que transforman cualquier espacio.",
            },
            {
              icon: Sparkles,
              title: "Cera Premium",
              description:
                "Trabajamos con cera de soya, parafina, abeja y mezclas exclusivas.",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-peach/50 bg-white/60 p-8 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-coral/30 hover:shadow-lg"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-peach/30 transition-colors duration-300 group-hover:bg-coral/20">
                <feature.icon className="h-7 w-7 text-coral transition-colors duration-300 group-hover:text-rose" />
              </div>
              <h3 className="mb-2 font-heading text-xl font-semibold text-plum">
                {feature.title}
              </h3>
              <p className="font-body text-sm leading-relaxed text-plum/60">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
