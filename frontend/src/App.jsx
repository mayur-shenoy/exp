import { useEffect, useMemo, useState } from 'react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const starterIdeas = [
  {
    _id: 'sample-1',
    title: 'Creator portfolio refresh',
    category: 'Website',
    owner: 'Maya',
    stage: 'Build',
    impact: 8,
    summary: 'A calmer case-study layout with sharper project outcomes and a faster contact path.',
  },
  {
    _id: 'sample-2',
    title: 'Local events finder',
    category: 'Product',
    owner: 'Dev',
    stage: 'Review',
    impact: 7,
    summary: 'A compact discovery app for weekend plans, ticket links, and neighborhood filters.',
  },
  {
    _id: 'sample-3',
    title: 'Studio booking dashboard',
    category: 'SaaS',
    owner: 'Ari',
    stage: 'Sketch',
    impact: 6,
    summary: 'A scheduling workspace for session availability, payments, reminders, and room status.',
  },
]

const emptyForm = {
  title: '',
  category: 'Website',
  owner: '',
  stage: 'Sketch',
  impact: 5,
  summary: '',
}

function App() {
  const [ideas, setIdeas] = useState(starterIdeas)
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState('Connecting to the API...')
  const [isSaving, setIsSaving] = useState(false)

  const metrics = useMemo(() => {
    const liveIdeas = ideas.filter((idea) => !idea._id.startsWith('sample-'))
    const averageImpact =
      ideas.length === 0
        ? 0
        : Math.round((ideas.reduce((total, idea) => total + idea.impact, 0) / ideas.length) * 10) / 10

    return {
      total: ideas.length,
      live: liveIdeas.length,
      launchReady: ideas.filter((idea) => idea.stage === 'Launch').length,
      averageImpact,
    }
  }, [ideas])

  useEffect(() => {
    async function loadIdeas() {
      try {
        const response = await fetch(`${API_URL}/ideas`)

        if (!response.ok) {
          throw new Error('API response was not ok')
        }

        const data = await response.json()
        setIdeas(data.length > 0 ? data : starterIdeas)
        setStatus(data.length > 0 ? 'Connected to MongoDB' : 'Connected. Add your first MongoDB idea.')
      } catch {
        setStatus('Demo mode. Start the backend and MongoDB to save changes.')
      }
    }

    loadIdeas()
  }, [])

  function updateForm(event) {
    const { name, value } = event.target
    setForm((current) => ({
      ...current,
      [name]: name === 'impact' ? Number(value) : value,
    }))
  }

  async function addIdea(event) {
    event.preventDefault()
    setIsSaving(true)

    try {
      const response = await fetch(`${API_URL}/ideas`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (!response.ok) {
        throw new Error('Could not save idea')
      }

      const savedIdea = await response.json()
      setIdeas((current) => [savedIdea, ...current.filter((idea) => !idea._id.startsWith('sample-'))])
      setForm(emptyForm)
      setStatus('Saved to MongoDB')
    } catch {
      const optimisticIdea = { ...form, _id: `sample-${Date.now()}` }
      setIdeas((current) => [optimisticIdea, ...current])
      setStatus('Saved locally for preview. Connect the backend to persist it.')
    } finally {
      setIsSaving(false)
    }
  }

  async function moveIdea(idea) {
    const stages = ['Sketch', 'Build', 'Review', 'Launch']
    const nextStage = stages[(stages.indexOf(idea.stage) + 1) % stages.length]

    if (idea._id.startsWith('sample-')) {
      setIdeas((current) =>
        current.map((item) => (item._id === idea._id ? { ...item, stage: nextStage } : item)),
      )
      return
    }

    const response = await fetch(`${API_URL}/ideas/${idea._id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stage: nextStage }),
    })
    const updatedIdea = await response.json()
    setIdeas((current) => current.map((item) => (item._id === idea._id ? updatedIdea : item)))
  }

  return (
    <main className="app-shell">
      <section className="masthead">
        <div>
          <p className="eyebrow">Idea Harbor</p>
          <h1>Shape website ideas into launch-ready work.</h1>
          <p className="intro">
            Capture concepts, score their impact, and move each project through a clean build pipeline.
          </p>
        </div>

        <div className="signal-panel" aria-label="Product preview">
          <div className="signal-header">
            <span>Live pipeline</span>
            <strong>{metrics.total} ideas</strong>
          </div>
          <div className="signal-bars">
            <span style={{ height: '42%' }}></span>
            <span style={{ height: '72%' }}></span>
            <span style={{ height: '58%' }}></span>
            <span style={{ height: '88%' }}></span>
          </div>
          <div className="signal-footer">
            <span>Avg impact</span>
            <strong>{metrics.averageImpact}/10</strong>
          </div>
        </div>
      </section>

      <section className="metrics" aria-label="Idea metrics">
        <article>
          <span>Total ideas</span>
          <strong>{metrics.total}</strong>
        </article>
        <article>
          <span>Mongo records</span>
          <strong>{metrics.live}</strong>
        </article>
        <article>
          <span>Launch stage</span>
          <strong>{metrics.launchReady}</strong>
        </article>
      </section>

      <section className="workspace">
        <form className="idea-form" onSubmit={addIdea}>
          <div>
            <p className="section-label">New concept</p>
            <h2>Add a build idea</h2>
            <p className="form-status">{status}</p>
          </div>

          <label>
            Title
            <input name="title" value={form.title} onChange={updateForm} required />
          </label>

          <div className="form-grid">
            <label>
              Category
              <select name="category" value={form.category} onChange={updateForm}>
                <option>Website</option>
                <option>Product</option>
                <option>SaaS</option>
                <option>Commerce</option>
              </select>
            </label>
            <label>
              Owner
              <input name="owner" value={form.owner} onChange={updateForm} required />
            </label>
          </div>

          <div className="form-grid">
            <label>
              Stage
              <select name="stage" value={form.stage} onChange={updateForm}>
                <option>Sketch</option>
                <option>Build</option>
                <option>Review</option>
                <option>Launch</option>
              </select>
            </label>
            <label>
              Impact
              <input name="impact" type="number" min="1" max="10" value={form.impact} onChange={updateForm} />
            </label>
          </div>

          <label>
            Summary
            <textarea name="summary" rows="4" value={form.summary} onChange={updateForm} required />
          </label>

          <button type="submit" disabled={isSaving}>
            {isSaving ? 'Saving...' : 'Save idea'}
          </button>
        </form>

        <div className="idea-list">
          <div className="list-heading">
            <p className="section-label">Pipeline</p>
            <h2>Current ideas</h2>
          </div>

          {ideas.map((idea) => (
            <article className="idea-card" key={idea._id}>
              <div>
                <span className="pill">{idea.category}</span>
                <h3>{idea.title}</h3>
                <p>{idea.summary}</p>
              </div>
              <div className="card-footer">
                <span>{idea.owner}</span>
                <span>Impact {idea.impact}/10</span>
                <button type="button" onClick={() => moveIdea(idea)}>
                  {idea.stage}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
