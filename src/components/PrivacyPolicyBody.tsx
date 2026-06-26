import type { ProductPrivacyPolicy } from "@/lib/privacy-policies";

export default function PrivacyPolicyBody({ policy }: { policy: ProductPrivacyPolicy }) {
  return (
    <article className="space-y-10">
      <div className="rounded-xl border border-accent/30 bg-accent/5 p-5 md:p-6">
        <p className="text-sm text-accent font-medium mb-2">产品类型 · {policy.productType}</p>
        <p className="text-tech-muted-light leading-relaxed">{policy.summary}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {policy.dataTags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 text-xs rounded-full bg-tech-card border border-tech-border text-tech-muted-light"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {policy.sections.map((section) => (
        <section key={section.title}>
          <h2 className="text-xl font-semibold text-white mb-4">{section.title}</h2>
          {section.paragraphs?.map((p) => (
            <p key={p.slice(0, 40)} className="text-tech-muted-light leading-relaxed mb-3">
              {p}
            </p>
          ))}
          {section.bullets && section.bullets.length > 0 && (
            <ul className="space-y-2.5 text-tech-muted-light">
              {section.bullets.map((item) => (
                <li key={item.slice(0, 48)} className="flex gap-2 leading-relaxed">
                  <span className="text-accent shrink-0 mt-0.5">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </article>
  );
}
