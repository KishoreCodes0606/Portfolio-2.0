import { profile } from '../data/portfolio.js'

// Static workspace panel. Command execution is a later phase.
export default function Terminal() {
  return (
    <figure className="terminal" aria-label="Developer workspace summary">
      <div className="terminal-tabs" aria-hidden="true">
        <span className="is-current">profile.sh</span>
        <span>server.js</span>
        <span className="terminal-branch">main</span>
      </div>
      <div className="terminal-body">
        <p className="cmd">whoami</p>
        <p className="out">{profile.name}</p>
        <p className="cmd">cat stack.json</p>
        <pre className="out">{`{
  "database": "MongoDB",
  "server":   "Express.js",
  "client":   "React.js",
  "runtime":  "Node.js"
}`}</pre>
        <p className="cmd">cat now.txt</p>
        <p className="out">Full Stack Developer specializing in building scalable, responsive, and user-centric web applications.</p>
        <p className="cmd"><span className="cursor" /></p>
      </div>
      <ol className="pipeline" aria-label="Request path through the stack">
        <li>React</li>
        <li>Express</li>
        <li>Node</li>
        <li>MongoDB</li>
      </ol>
    </figure>
  )
}
