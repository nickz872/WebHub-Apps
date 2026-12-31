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
      <p className="eyebrow">Arrives in milestone {milestone}</p>
      <h1 className="display mt-6 max-w-[16em]">{title}</h1>
      <div className="lead mt-6 max-w-2xl">{children}</div>
    </div>
  );
}
