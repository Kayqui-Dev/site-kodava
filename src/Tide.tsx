import { projects } from './projects'

export function Tide() {
  return <div className="tide" data-chapter="projetos" aria-hidden="true">
    <div className="tide-frame">
      <div className="swell" />
      <div className="tide-title">KODAVA</div>
      <div className="wake" />
      {[1, 10, 3, 2, 9, 4, 8, 0].map(index => {
        const project = projects[index]
        return <div className="drifter" key={index}>
          <img loading="lazy" decoding="async" src={project.image} alt="" />
          <span>{project.name}</span>
        </div>
      })}
      <img className="tide-k" src="./k.png" alt="" />
      <div className="tide-label">Capítulo 02 · {projects.length} projetos ↓</div>
    </div>
  </div>
}
