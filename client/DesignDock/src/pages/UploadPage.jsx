import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useAuth } from '../contexts/AuthContext'
import { Upload, X, Image, FileText, Code, Tag } from 'lucide-react'
import { assetService } from '../services/assetService'
import './UploadPage.css'

const UploadPage = () => {
  const [dragActive, setDragActive] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState([])
  const [isUploading, setIsUploading] = useState(false)
  const { user } = useAuth()

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm()

  const assetType = watch('type')

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files)
    }
  }

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files)
    }
  }

  const handleFiles = (files) => {
    const newFiles = Array.from(files).map(file => ({
      file,
      id: Date.now() + Math.random(),
      preview: URL.createObjectURL(file)
    }))
    setUploadedFiles(prev => [...prev, ...newFiles])
  }

  const removeFile = (fileId) => {
    setUploadedFiles(prev => {
      const fileToRemove = prev.find(f => f.id === fileId)
      if (fileToRemove) {
        URL.revokeObjectURL(fileToRemove.preview)
      }
      return prev.filter(f => f.id !== fileId)
    })
  }

  const onSubmit = async (data) => {
    if (uploadedFiles.length === 0) {
      alert('Please upload at least one file')
      return
    }

    try {
      setIsUploading(true)
      const formData = new FormData()
      
      // Add form data
      formData.append('title', data.title)
      formData.append('description', data.description)
      formData.append('type', data.type)
      formData.append('category', data.category)
      formData.append('tags', JSON.stringify(data.tags.split(',').map(tag => tag.trim())))
      formData.append('price', data.price || 0)
      formData.append('isFree', data.isFree || false)
      
      // Add files
      uploadedFiles.forEach((fileObj, index) => {
        formData.append(`files`, fileObj.file)
      })

      await assetService.uploadAsset(formData)
      alert('Asset uploaded successfully!')
      
      // Reset form
      setUploadedFiles([])
      setValue('title', '')
      setValue('description', '')
      setValue('tags', '')
      setValue('price', '')
      
    } catch (error) {
      console.error('Upload failed:', error)
      alert('Upload failed. Please try again.')
    } finally {
      setIsUploading(false)
    }
  }

  if (!user) {
    return (
      <div className="upload-page">
        <div className="container">
          <div className="auth-required">
            <h2>Authentication Required</h2>
            <p>Please sign in to upload assets.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="upload-page">
      <div className="container">
        <div className="upload-header">
          <h1>Upload Asset</h1>
          <p>Share your designs, templates, or project clones with the community</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="upload-form">
          <div className="form-section">
            <h2>Asset Information</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="title">Title *</label>
                <input
                  id="title"
                  type="text"
                  placeholder="Enter asset title"
                  {...register('title', { required: 'Title is required' })}
                />
                {errors.title && (
                  <span className="field-error">{errors.title.message}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="type">Asset Type *</label>
                <select
                  id="type"
                  {...register('type', { required: 'Asset type is required' })}
                >
                  <option value="">Select type</option>
                  <option value="template">Template</option>
                  <option value="ui-kit">UI Kit</option>
                  <option value="clone">Project Clone</option>
                  <option value="snippet">Code Snippet</option>
                </select>
                {errors.type && (
                  <span className="field-error">{errors.type.message}</span>
                )}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="description">Description *</label>
              <textarea
                id="description"
                rows={4}
                placeholder="Describe your asset..."
                {...register('description', { required: 'Description is required' })}
              />
              {errors.description && (
                <span className="field-error">{errors.description.message}</span>
              )}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="category">Category</label>
                <select id="category" {...register('category')}>
                  <option value="">Select category</option>
                  <option value="ui-kits">UI Kits</option>
                  <option value="landing-pages">Landing Pages</option>
                  <option value="social-posts">Social Posts</option>
                  <option value="resumes">Resumes</option>
                  <option value="email-layouts">Email Layouts</option>
                  <option value="dashboards">Dashboards</option>
                  <option value="mobile-apps">Mobile Apps</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="tags">Tags</label>
                <div className="input-with-icon">
                  <Tag size={20} className="input-icon" />
                  <input
                    id="tags"
                    type="text"
                    placeholder="tag1, tag2, tag3"
                    {...register('tags')}
                  />
                </div>
                <small>Separate tags with commas</small>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="checkbox-wrapper">
                  <input type="checkbox" {...register('isFree')} />
                  <span className="checkmark"></span>
                  This is a free asset
                </label>
              </div>

              <div className="form-group">
                <label htmlFor="price">Price (USD)</label>
                <input
                  id="price"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  {...register('price')}
                  disabled={watch('isFree')}
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2>Upload Files</h2>
            
            <div
              className={`upload-area ${dragActive ? 'drag-active' : ''}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <div className="upload-content">
                <Upload size={48} className="upload-icon" />
                <h3>Drop files here or click to browse</h3>
                <p>Supports images, ZIP files, and code files</p>
                <input
                  type="file"
                  multiple
                  onChange={handleFileInput}
                  className="file-input"
                  accept=".jpg,.jpeg,.png,.gif,.zip,.rar,.pdf,.fig,.sketch,.ai,.psd,.html,.css,.js,.jsx,.ts,.tsx"
                />
              </div>
            </div>

            {uploadedFiles.length > 0 && (
              <div className="uploaded-files">
                <h3>Uploaded Files ({uploadedFiles.length})</h3>
                <div className="files-grid">
                  {uploadedFiles.map((fileObj) => (
                    <div key={fileObj.id} className="file-preview">
                      <div className="file-thumbnail">
                        {fileObj.file.type.startsWith('image/') ? (
                          <img src={fileObj.preview} alt={fileObj.file.name} />
                        ) : (
                          <div className="file-icon">
                            {fileObj.file.type.includes('zip') ? (
                              <FileText size={24} />
                            ) : (
                              <Code size={24} />
                            )}
                          </div>
                        )}
                      </div>
                      <div className="file-info">
                        <p className="file-name">{fileObj.file.name}</p>
                        <p className="file-size">
                          {(fileObj.file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                      <button
                        type="button"
                        className="remove-file"
                        onClick={() => removeFile(fileObj.id)}
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary btn-large"
              disabled={isUploading || uploadedFiles.length === 0}
            >
              {isUploading ? 'Uploading...' : 'Upload Asset'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default UploadPage
