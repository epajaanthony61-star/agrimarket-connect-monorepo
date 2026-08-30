import { useState, useRef } from 'react'

interface DetectionResult {
  pest: string
  confidence: number
  treatment: string
  prevention: string
}

const PestDetectionPage = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<DetectionResult | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setSelectedImage(reader.result as string)
        analyzeImage()
      }
      reader.readAsDataURL(file)
    }
  }

  const analyzeImage = () => {
    setIsAnalyzing(true)
    // Simulate AI analysis (in production, this would call the AI detection service)
    setTimeout(() => {
      setResult({
        pest: 'Fall Armyworm',
        confidence: 94.5,
        treatment: 'Apply neem oil solution (5ml per liter of water) or use recommended pesticides like Emamectin benzoate.',
        prevention: 'Practice crop rotation, use resistant varieties, maintain field sanitation, and encourage natural predators like birds.'
      })
      setIsAnalyzing(false)
    }, 2000)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setSelectedImage(reader.result as string)
        analyzeImage()
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div>
      <h1 style={{ color: '#1B5E20', marginBottom: '1rem' }}>🔍 AI Pest Detection</h1>
      <p style={{ color: '#666', marginBottom: '2rem' }}>
        Upload an image of your affected crop and our AI will identify pests and provide treatment recommendations.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        {/* Upload Section */}
        <div>
          <div
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            style={{
              border: selectedImage ? '2px solid #2E7D32' : '3px dashed #C8E6C9',
              borderRadius: '12px',
              padding: '2rem',
              textAlign: 'center',
              cursor: 'pointer',
              backgroundColor: selectedImage ? '#E8F5E9' : 'transparent',
              minHeight: '300px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {selectedImage ? (
              <img 
                src={selectedImage} 
                alt="Uploaded crop" 
                style={{ maxWidth: '100%', maxHeight: '400px', borderRadius: '8px' }}
              />
            ) : (
              <>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📷</div>
                <h3 style={{ color: '#1B5E20' }}>Upload Crop Image</h3>
                <p style={{ color: '#666', margin: '0.5rem 0' }}>
                  Drag and drop or click to browse
                </p>
                <p style={{ color: '#999', fontSize: '0.9rem' }}>
                  Supports: JPG, PNG, WEBP
                </p>
              </>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              style={{ display: 'none' }}
            />
          </div>

          {isAnalyzing && (
            <div style={{
              marginTop: '1rem',
              padding: '1rem',
              backgroundColor: '#FFF3E0',
              borderRadius: '8px',
              textAlign: 'center'
            }}>
              <span style={{ fontSize: '1.5rem' }}>🤖</span>
              <p style={{ color: '#E65100', fontWeight: 'bold' }}>AI is analyzing your image...</p>
              <p style={{ color: '#666', fontSize: '0.9rem' }}>This usually takes a few seconds</p>
            </div>
          )}
        </div>

        {/* Results Section */}
        <div>
          {result ? (
            <div style={{
              backgroundColor: '#E8F5E9',
              borderRadius: '12px',
              padding: '2rem',
              height: '100%'
            }}>
              <div style={{
                backgroundColor: result.confidence > 90 ? '#2E7D32' : '#FF9800',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                display: 'inline-block',
                marginBottom: '1rem',
                fontWeight: 'bold'
              }}>
                ✓ {result.confidence.toFixed(1)}% Confidence
              </div>

              <h2 style={{ color: '#1B5E20', marginBottom: '1rem' }}>
                Detected: {result.pest}
              </h2>

              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ color: '#2E7D32', marginBottom: '0.5rem' }}>💊 Treatment:</h3>
                <p style={{ color: '#333', lineHeight: '1.6' }}>{result.treatment}</p>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ color: '#2E7D32', marginBottom: '0.5rem' }}>🛡️ Prevention:</h3>
                <p style={{ color: '#333', lineHeight: '1.6' }}>{result.prevention}</p>
              </div>

              <button 
                onClick={() => {
                  setSelectedImage(null)
                  setResult(null)
                }}
                style={{
                  padding: '0.75rem 1.5rem',
                  backgroundColor: '#2E7D32',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Analyze Another Image
              </button>
            </div>
          ) : (
            <div style={{
              backgroundColor: '#F5F5F5',
              borderRadius: '12px',
              padding: '2rem',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center'
            }}>
              <div>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📊</div>
                <h3 style={{ color: '#666' }}>Analysis Results</h3>
                <p style={{ color: '#999' }}>
                  Upload an image to see AI-powered pest detection results
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Common Pests Info */}
      <section style={{ marginTop: '3rem' }}>
        <h2 style={{ color: '#1B5E20', marginBottom: '1rem' }}>Common Crop Pests in Uganda</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1rem'
        }}>
          <PestInfoCard
            name="Fall Armyworm"
            crops="Maize, Sorghum"
            symptoms="Window-pane feeding, frass near funnel"
            icon="🐛"
          />
          <PestInfoCard
            name="Aphids"
            crops="Beans, Cabbage, Tomatoes"
            symptoms="Curled leaves, sticky honeydew"
            icon="🐜"
          />
          <PestInfoCard
            name="Bean Fly"
            crops="Beans, Cowpeas"
            symptoms="Swollen stems, wilting plants"
            icon="🪰"
          />
          <PestInfoCard
            name="Banana Weevil"
            crops="Bananas, Plantains"
            symptoms="Holes in pseudostem, plant toppling"
            icon="🪲"
          />
        </div>
      </section>
    </div>
  )
}

interface PestInfoCardProps {
  name: string
  crops: string
  symptoms: string
  icon: string
}

const PestInfoCard = ({ name, crops, symptoms, icon }: PestInfoCardProps) => (
  <div style={{
    border: '2px solid #C8E6C9',
    borderRadius: '8px',
    padding: '1rem',
    backgroundColor: 'white'
  }}>
    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{icon}</div>
    <h4 style={{ color: '#1B5E20', marginBottom: '0.5rem' }}>{name}</h4>
    <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '0.25rem' }}>
      <strong>Affects:</strong> {crops}
    </p>
    <p style={{ fontSize: '0.9rem', color: '#666' }}>
      <strong>Symptoms:</strong> {symptoms}
    </p>
  </div>
)

export default PestDetectionPage
