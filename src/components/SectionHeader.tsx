type SectionHeaderProps = {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
};

export default function SectionHeader({ id, eyebrow, title, text }: SectionHeaderProps) {
  return (
    <div className="section-header">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      <p>{text}</p>
    </div>
  );
}
