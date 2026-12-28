import FadeIn from "./FadeIn";

export default function PageHeader({
  index,
  title,
  lead,
}: {
  index: string;
  title: string;
  lead: string;
}) {
  return (
    <FadeIn>
      <header className="container pb-10 pt-16 md:pt-20">
        <p className="eyebrow">{index}</p>
        <h1 className="page-title">{title}</h1>
        <p className="lead mt-4">{lead}</p>
      </header>
    </FadeIn>
  );
}
