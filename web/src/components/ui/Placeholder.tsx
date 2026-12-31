// An empty page layout. It names the page and the milestone that fills it in,
// so anyone opening the preview knows what's planned there.

type Props = {
  title: string;
  milestone: number;
  children?: React.ReactNode;
};

export function Placeholder({ title, milestone, children }: Props) {
  return (
    <div className="py-24">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-depth">Milestone {milestone}</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
      <div className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">{children}</div>
    </div>
  );
}
