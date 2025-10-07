import { useState, useEffect } from 'react'
import axios from 'axios'
import { Loader2, RefreshCw, Heart, MapPin, Calendar, Info } from 'lucide-react'
import PetCard from './PetCard'

export default function PetResults({ answers, onStartOver }) {
  const [pets, setPets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    searchPets()
  }, [answers])

  const searchPets = async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await axios.post('/api/pets/search', answers)
      setPets(response.data.animals || [])
    } catch (err) {
      console.error('Search error:', err)
      setError('Failed to load pets. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="w-16 h-16 text-orange-500 animate-spin mb-4" />
        <p className="text-xl text-gray-600">Finding your perfect match...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto text-center">
        <div className="card p-8">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Oops!</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <div className="flex gap-4 justify-center">
            <button onClick={searchPets} className="btn-primary">
              <RefreshCw className="w-5 h-5 inline mr-2" />
              Try Again
            </button>
            <button onClick={onStartOver} className="btn-secondary">
              Start Over
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          {pets.length > 0 ? (
            <>
              We found <span className="text-orange-500">{pets.length}</span> perfect matches! 🎉
            </>
          ) : (
            'No matches found 😢'
          )}
        </h2>
        {pets.length > 0 ? (
          <p className="text-gray-600 text-lg">
            These adorable pets are waiting for their forever home in NYC
          </p>
        ) : (
          <p className="text-gray-600 text-lg">
            Try adjusting your preferences to see more pets
          </p>
        )}
        <button onClick={onStartOver} className="mt-4 btn-secondary">
          <RefreshCw className="w-5 h-5 inline mr-2" />
          Start New Search
        </button>
      </div>

      {/* Pet Grid */}
      {pets.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pets.map((pet) => (
            <PetCard key={pet.id} pet={pet} />
          ))}
        </div>
      )}
    </div>
  )
}
