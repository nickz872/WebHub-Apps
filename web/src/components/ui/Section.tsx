// A homepage section with an id, so /#apps, /#team and /#about keep working.

type Props = {
  id: string;
  title: string;
  children?: React.ReactNode;
};

export function Section({ id, title, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 border-t border-line py-20">
      <h2 id={`${id}-title`} className="text-3xl font-bold tracking-tight">
        {title}
      </h2>
      <div className="mt-6 text-mist">{children}</div>
    </section>
  );
}
