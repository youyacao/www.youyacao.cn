import type { ProductUserAgreement } from "@/lib/user-agreements";

export default function UserAgreementBody({
  agreement,
}: {
  agreement: ProductUserAgreement;
}) {
  return (
    <article className="space-y-10">
      <div className="rounded-xl border border-accent/30 bg-accent/5 p-5 md:p-6">
        <p className="text-sm text-accent font-medium mb-2">
          产品类型 · {agreement.productType}
        </p>
        <p className="text-tech-muted-light leading-relaxed">{agreement.summary}</p>
      </div>

      {agreement.sections.map((section) => (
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
