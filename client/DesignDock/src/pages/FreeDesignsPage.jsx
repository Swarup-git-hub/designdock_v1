import { useState, useEffect } from 'react'
import Masonry from 'react-masonry-css'
import { Download, Heart, Eye, Tag } from 'lucide-react'
import { assetService } from '../services/assetService'
import './FreeDesignsPage.css'

const FreeDesignsPage = () => {
  const [assets, setAssets] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'ui-kits', name: 'UI Kits' },
    { id: 'landing-pages', name: 'Landing Pages' },
    { id: 'social-posts', name: 'Social Posts' },
    { id: 'resumes', name: 'Resumes' },
    { id: 'email-layouts', name: 'Email Layouts' }
  ]

  const breakpointColumnsObj = {
    default: 4,
    1100: 3,
    700: 2,
    500: 1
  }

  useEffect(() => {
    fetchAssets()
  }, [selectedCategory])

  const fetchAssets = async () => {
    try {
      setLoading(true)
      const data = await assetService.getFreeAssets(selectedCategory)
      setAssets(data)
    } catch (error) {
      console.error('Error fetching assets:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = async (assetId) => {
    try {
      await assetService.downloadAsset(assetId)
      // Show success message or update UI
    } catch (error) {
      console.error('Download failed:', error)
    }
  }

  if (loading) {
    return (
      <div className="free-designs-page">
        <div className="container">
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>Loading free designs...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="free-designs-page">
      <div className="container">
        {/* Header */}
        <div className="page-header">
          <h1>Free Design Assets</h1>
          <p>Discover amazing free templates, UI kits, and design resources</p>
        </div>

        {/* Category Filter */}
        <div className="category-filter">
          {categories.map(category => (
            <button
              key={category.id}
              className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Assets Grid */}
        <div className="assets-grid">
          <Masonry
            breakpointCols={breakpointColumnsObj}
            className="masonry-grid"
            columnClassName="masonry-grid-column"
          >
            {assets.map(asset => (
              <div key={asset.id} className="asset-card">
                <div className="asset-image">
                  <img src={asset.thumbnail} alt={asset.title} />
                  <div className="asset-overlay">
                    <button 
                      className="download-btn"
                      onClick={() => handleDownload(asset.id)}
                    >
                      <Download size={20} />
                    </button>
                    <button className="like-btn">
                      <Heart size={18} />
                    </button>
                  </div>
                </div>
                <div className="asset-info">
                  <h3 className="asset-title">{asset.title}</h3>
                  <p className="asset-description">{asset.description}</p>
                  <div className="asset-meta">
                    <div className="asset-tags">
                      {asset.tags.map(tag => (
                        <span key={tag} className="tag">
                          <Tag size={12} />
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="asset-stats">
                      <span className="stat">
                        <Eye size={14} />
                        {asset.views}
                      </span>
                      <span className="stat">
                        <Download size={14} />
                        {asset.downloads}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Masonry>
        </div>

        {assets.length === 0 && (
          <div className="empty-state">
            <p>No free assets found for this category.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default FreeDesignsPage
