// A homepage section with an id, so /#apps, /#team and /#about keep working.
// It has an optional small label above the title and an optional intro line.

type Props = {
  id: string;
  title: React.ReactNode;
  eyebrow?: string;
  intro?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
};

export function Section({ id, title, eyebrow, intro, children, className = "" }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`scroll-mt-24 border-t border-line-soft py-20 sm:py-28 ${className}`}
    >
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={`${id}-title`} className="heading mt-5">
        {title}
      </h2>
      {intro && <p className="lead mt-5 max-w-[40em]">{intro}</p>}
      {children && <div className="mt-10">{children}</div>}
    </section>
  );
}
