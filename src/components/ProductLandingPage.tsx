import Link from "next/link";
import type { ProductLanding } from "@/lib/product-landings";

export default function ProductLandingPage({ data }: { data: ProductLanding }) {
  const heroShot = data.screenshots?.[0];

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden border-b border-tech-border min-h-[64vh] flex flex-col justify-end">
        {heroShot ? (
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
            style={{ backgroundImage: `url(${heroShot.src})` }}
            aria-hidden
          />
        ) : (
          <div className="absolute inset-0 bg-tech-black" aria-hidden />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-tech-black via-tech-black/92 to-tech-black/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-tech-black via-tech-black/40 to-tech-black/30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_70%_at_75%_35%,rgba(34,211,238,0.14),transparent)] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-28 w-full">
          <nav className="text-sm text-tech-muted mb-8">
            <Link href="/" className="hover:text-accent transition-colors">
              首页
            </Link>
            <span className="mx-2 opacity-50">/</span>
            <Link href="/products" className="hover:text-accent transition-colors">
              产品大全
            </Link>
            <span className="mx-2 opacity-50">/</span>
            <span className="text-tech-muted-light">{data.breadcrumb}</span>
          </nav>

          <p className="text-accent text-sm font-semibold tracking-wide mb-3">
            {data.eyebrow}
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight max-w-3xl">
            {data.name}
          </h1>
          <p className="mt-5 text-lg md:text-xl text-tech-muted-light max-w-2xl leading-relaxed">
            {data.lead}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {data.primaryCta.external ? (
              <a
                href={data.primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary min-h-[48px] px-8 text-base"
              >
                {data.primaryCta.label}
              </a>
            ) : (
              <Link href={data.primaryCta.href} className="btn-primary min-h-[48px] px-8 text-base">
                {data.primaryCta.label}
              </Link>
            )}
            {data.extraCtas?.map((cta) =>
              cta.external ? (
                <a
                  key={cta.href}
                  href={cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline min-h-[48px] px-6"
                >
                  {cta.label}
                </a>
              ) : (
                <Link key={cta.href} href={cta.href} className="btn-outline min-h-[48px] px-6">
                  {cta.label}
                </Link>
              )
            )}
            <Link
              href={`/privacy/${data.privacyId}`}
              className="btn-outline min-h-[48px] px-6 border-tech-border text-tech-muted-light hover:border-accent hover:text-accent hover:bg-transparent"
            >
              隐私政策
            </Link>
          </div>

          {data.footnote && (
            <p className="mt-6 text-xs text-tech-muted leading-relaxed max-w-2xl">
              {data.footnote}
            </p>
          )}
        </div>
      </section>

      <section className="border-b border-tech-border bg-tech-darker/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {data.promises.map((item) => (
            <div key={item.title} className="text-center sm:text-left">
              <p className="text-white font-semibold">{item.title}</p>
              <p className="text-sm text-tech-muted mt-1">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {data.intro && data.intro.length > 0 && (
        <section className="border-b border-tech-border">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
            <h2 className="section-title mb-6">它是什么</h2>
            <div className="space-y-4 text-tech-muted-light text-base md:text-lg leading-relaxed">
              {data.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="border-b border-tech-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-10">产品介绍</h2>
          <div className="space-y-8">
            {data.features.map((block) => (
              <div key={block.title}>
                <h3 className="text-white font-semibold text-lg mb-3">{block.title}</h3>
                <ul className="space-y-2">
                  {block.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-tech-muted-light leading-relaxed text-sm md:text-base"
                    >
                      <span className="text-accent shrink-0">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {data.screenshots && data.screenshots.length > 0 && (
        <section className="border-b border-tech-border bg-tech-darker">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h2 className="section-title mb-8">产品截图</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.screenshots.map((shot) => (
                <figure
                  key={shot.src}
                  className="rounded-xl overflow-hidden border border-tech-border bg-tech-card/40"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    className="w-full h-auto object-cover object-top"
                  />
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="relative overflow-hidden">
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <div className="flex flex-wrap justify-center gap-3">
            {data.primaryCta.external ? (
              <a
                href={data.primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary min-h-[48px] px-8"
              >
                {data.primaryCta.label}
              </a>
            ) : (
              <Link href={data.primaryCta.href} className="btn-primary min-h-[48px] px-8">
                {data.primaryCta.label}
              </Link>
            )}
            <Link href="/products" className="btn-outline min-h-[48px] px-6">
              返回产品大全
            </Link>
            <Link
              href={`/privacy/${data.privacyId}`}
              className="btn-outline min-h-[48px] px-6"
            >
              隐私政策
            </Link>
            <Link
              href={`/terms/${data.privacyId}`}
              className="btn-outline min-h-[48px] px-6"
            >
              用户协议
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
