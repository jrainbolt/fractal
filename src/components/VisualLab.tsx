const experiments = [
  ['Fractal fields', 'Recursive particle structures and branching geometry.'],
  ['Shader studies', 'Soft chromatic gradients, lighting models, and material motion.'],
  ['Procedural shapes', 'Generative marks, meshes, and spatial interface motifs.'],
  ['Particle systems', 'Responsive motion systems tuned for atmosphere and clarity.'],
];

export default function VisualLab() {
  return (
    <div className="lab-grid">
      {experiments.map(([title, description], index) => (
        <article className="glass-card lab-card" key={title}>
          <div className={`lab-visual lab-visual-${index + 1}`} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <h3>{title}</h3>
          <p>{description}</p>
        </article>
      ))}
    </div>
  );
}
