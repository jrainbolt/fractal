const capabilityDescriptions: Record<string, string> = {
  'Frontend architecture': 'React, TypeScript, design systems, accessibility, and performance.',
  'Backend systems': 'APIs, data models, integrations, observability, and pragmatic service design.',
  'Cloud deployment': 'Static hosting, CI/CD, serverless workflows, and production-ready delivery.',
  'Creative coding': 'Canvas, Three.js, procedural visuals, generative systems, and interaction.',
  'Game development': 'Realtime UI, simulation loops, feel, polish, and technical art pipelines.',
  'AI tooling': 'Agent workflows, evaluation surfaces, prompt systems, and developer automation.',
};

export default function CapabilityGrid({ capabilities }: { capabilities: string[] }) {
  return (
    <div className="capability-grid">
      {capabilities.map((capability) => (
        <article className="glass-card capability-card" key={capability}>
          <h3>{capability}</h3>
          <p>{capabilityDescriptions[capability]}</p>
        </article>
      ))}
    </div>
  );
}
