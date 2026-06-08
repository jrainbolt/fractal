type ProjectCardProps = {
  index: number;
  title: string;
  description: string;
  tags: string[];
  href: string;
};

export default function ProjectCard({ index, title, description, tags, href }: ProjectCardProps) {
  return (
    <article className="glass-card project-card">
      <div>
        <p className="card-index" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </p>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <div className="tag-row" aria-label={`${title} technologies`}>
        {tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <a href={href} aria-label={`Open ${title} project link`}>
        Project link
      </a>
    </article>
  );
}
