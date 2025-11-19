import { useState, useEffect } from 'react'
import { ExternalLink, Code, Star, Users, ArrowRight } from 'lucide-react'
import { cloneService } from '../services/cloneService'
import './ClonesPage.css'

const ClonesPage = () => {
  const [clones, setClones] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedTech, setSelectedTech] = useState('all')

  const techStack = [
    { id: 'all', name: 'All' },
    { id: 'react', name: 'React' },
    { id: 'vue', name: 'Vue' },
    { id: 'angular', name: 'Angular' },
    { id: 'nextjs', name: 'Next.js' },
    { id: 'nodejs', name: 'Node.js' }
  ]

  useEffect(() => {
    fetchClones()
  }, [selectedTech])

  const fetchClones = async () => {
    try {
      setLoading(true)
      const data = await cloneService.getClones(selectedTech)
      setClones(data)
    } catch (error) {
      console.error('Error fetching clones:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleTryClone = async (cloneId) => {
    try {
      await cloneService.tryClone(cloneId)
      // Redirect to learning mode or show modal
    } catch (error) {
      console.error('Error trying clone:', error)
    }
  }

  if (loading) {
    return (
      <div className="clones-page">
        <div className="container">
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>Loading project clones...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="clones-page">
      <div className="container">
        {/* Header */}
        <div className="page-header">
          <h1>Project Clones</h1>
          <p>Learn by building real-world applications. Try these complete project clones with step-by-step guides.</p>
        </div>

        {/* Tech Stack Filter */}
        <div className="tech-filter">
          {techStack.map(tech => (
            <button
              key={tech.id}
              className={`tech-btn ${selectedTech === tech.id ? 'active' : ''}`}
              onClick={() => setSelectedTech(tech.id)}
            >
              {tech.name}
            </button>
          ))}
        </div>

        {/* Clones Grid */}
        <div className="clones-grid">
          {clones.map(clone => (
            <div key={clone.id} className="clone-card">
              <div className="clone-image">
                <img src={clone.thumbnail} alt={clone.title} />
                <div className="clone-overlay">
                  <button 
                    className="try-btn"
                    onClick={() => handleTryClone(clone.id)}
                  >
                    <Code size={20} />
                    Try in Learning Mode
                  </button>
                </div>
              </div>
              
              <div className="clone-content">
                <div className="clone-header">
                  <h3 className="clone-title">{clone.title}</h3>
                  <div className="clone-rating">
                    <Star size={16} className="star-icon" />
                    <span>{clone.rating}</span>
                  </div>
                </div>
                
                <p className="clone-description">{clone.description}</p>
                
                <div className="clone-tech">
                  <h4>Tech Stack:</h4>
                  <div className="tech-tags">
                    {clone.techStack.map(tech => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="clone-meta">
                  <div className="clone-stats">
                    <div className="stat">
                      <Users size={16} />
                      <span>{clone.students} students</span>
                    </div>
                    <div className="stat">
                      <Code size={16} />
                      <span>{clone.difficulty}</span>
                    </div>
                  </div>
                  
                  <div className="clone-actions">
                    <button className="btn btn-outline">
                      <ExternalLink size={16} />
                      View Demo
                    </button>
                    <button 
                      className="btn btn-primary"
                      onClick={() => handleTryClone(clone.id)}
                    >
                      Start Learning
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {clones.length === 0 && (
          <div className="empty-state">
            <p>No project clones found for this tech stack.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ClonesPage
