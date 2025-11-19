import { Link } from 'react-router-dom'
import { ArrowRight, Palette, Code, Zap, Star, Users, Download, Sparkles } from 'lucide-react'
import './LandingPage.css'

const LandingPage = () => {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              DesignDock
              <span className="gradient-text"> Marketplace</span>
            </h1>
            <p className="hero-subtitle">
              The ultimate platform for freelancers and clients to share, sell, and discover 
              premium templates, free assets, and project clones.
            </p>
            <div className="hero-buttons">
              <Link to="/free-designs" className="btn btn-primary btn-large">
                Explore Free Designs
                <ArrowRight size={20} />
              </Link>
              <Link to="/signup" className="btn btn-outline btn-large">
                Start Creating
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="floating-cards">
              <div className="card card-1">
                <Palette size={24} />
                <span>UI Kits</span>
              </div>
              <div className="card card-2">
                <Code size={24} />
                <span>Code Snippets</span>
              </div>
              <div className="card card-3">
                <Zap size={24} />
                <span>Project Clones</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Concepts */}
      <section className="core-concepts">
        <div className="container">
          <h2 className="section-title">How DesignDock Works</h2>
          <div className="concepts-grid">
            <div className="concept-card">
              <div className="concept-icon">
                <Palette size={32} />
              </div>
              <h3>Sell Premium Templates</h3>
              <p>
                Monetize your design skills by selling high-quality templates, 
                UI kits, and design assets to clients worldwide.
              </p>
              <ul className="concept-features">
                <li>Premium pricing</li>
                <li>Global reach</li>
                <li>Secure payments</li>
              </ul>
            </div>
            
            <div className="concept-card">
              <div className="concept-icon">
                <Star size={32} />
              </div>
              <h3>Share Free Assets</h3>
              <p>
                Build your reputation and attract clients by sharing free 
                designs, templates, and resources with the community.
              </p>
              <ul className="concept-features">
                <li>Build reputation</li>
                <li>Lead generation</li>
                <li>Community building</li>
              </ul>
            </div>
            
            <div className="concept-card">
              <div className="concept-icon">
                <Code size={32} />
              </div>
              <h3>Offer Project Clones</h3>
              <p>
                Share complete project clones for learning, customization, 
                or rapid prototyping. Perfect for developers and designers.
              </p>
              <ul className="concept-features">
                <li>Learning resources</li>
                <li>Rapid prototyping</li>
                <li>Skill showcase</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Freelancer Benefits */}
      <section className="freelancer-benefits">
        <div className="container">
          <div className="benefits-content">
            <div className="benefits-text">
              <h2>Why Freelancers Love DesignDock</h2>
              <p>
                Transform your creative work into a sustainable business with our 
                comprehensive marketplace designed for modern freelancers.
              </p>
              <div className="benefits-list">
                <div className="benefit-item">
                  <Users size={20} />
                  <div>
                    <h4>Lead Magnets</h4>
                    <p>Attract potential clients with free resources</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <Sparkles size={20} />
                  <div>
                    <h4>Skill Showcase</h4>
                    <p>Display your expertise through quality work</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <Download size={20} />
                  <div>
                    <h4>Upsell Opportunities</h4>
                    <p>Convert free users to premium clients</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <Star size={20} />
                  <div>
                    <h4>Brand Building</h4>
                    <p>Establish yourself as an industry expert</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="benefits-visual">
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-number">10K+</span>
                  <span className="stat-label">Active Users</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">5K+</span>
                  <span className="stat-label">Free Assets</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">1K+</span>
                  <span className="stat-label">Premium Templates</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">500+</span>
                  <span className="stat-label">Project Clones</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="platform-features">
        <div className="container">
          <h2 className="section-title">Platform Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <Palette size={24} />
              </div>
              <h3>Smart Asset Tags</h3>
              <p>Organized categorization for easy discovery</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Download size={24} />
              </div>
              <h3>Download Center</h3>
              <p>Secure and organized file management</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Sparkles size={24} />
              </div>
              <h3>AI Suggestions</h3>
              <p>Personalized recommendations based on your interests</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Code size={24} />
              </div>
              <h3>Learning Mode</h3>
              <p>Interactive tutorials and code explanations</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Get Started?</h2>
            <p>Join thousands of creators and clients building amazing projects together.</p>
            <div className="cta-buttons">
              <Link to="/signup" className="btn btn-primary btn-large">
                Create Account
                <ArrowRight size={20} />
              </Link>
              <Link to="/free-designs" className="btn btn-outline btn-large">
                Browse Free Assets
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default LandingPage
