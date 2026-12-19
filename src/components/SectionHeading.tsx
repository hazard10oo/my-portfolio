import Reveal from "./Reveal";

type SectionHeadingProps = {
  id: string;
  label: string;
  title: string;
};

function SectionHeading({ id, label, title }: SectionHeadingProps) {
  return (
    <div id={id} className="scroll-mt-24">
      <Reveal>
        <p className="font-mono text-sm text-accent">{label}</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight">{title}</h2>
      </Reveal>
    </div>
  );
}

export default SectionHeading;
