import { MapPin, Heart, Info, ExternalLink } from 'lucide-react'

export default function PetCard({ pet }) {
  const primaryPhoto = pet.photos?.[0]?.large || pet.photos?.[0]?.medium || '/placeholder-pet.jpg'
  const { name, age, gender, size, breeds, contact, url } = pet

  const attributes = []
  if (pet.attributes?.spayed_neutered) attributes.push('Spayed/Neutered')
  if (pet.attributes?.house_trained) attributes.push('House Trained')
  if (pet.attributes?.special_needs) attributes.push('Special Needs')

  const goodWith = []
  if (pet.environment?.children) goodWith.push('Kids')
  if (pet.environment?.dogs) goodWith.push('Dogs')
  if (pet.environment?.cats) goodWith.push('Cats')

  return (
    <div className="card group cursor-pointer">
      {/* Image */}
      <div className="relative h-64 overflow-hidden bg-gray-200">
        <img
          src={primaryPhoto}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400x300?text=No+Photo'
          }}
        />
        <div className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
          <Heart className="w-5 h-5 text-pink-500" />
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Name and Basic Info */}
        <div className="mb-3">
          <h3 className="text-2xl font-bold text-gray-800 mb-1">{name}</h3>
          <div className="flex items-center gap-2 text-gray-600">
            <span className="capitalize">{breeds.primary || 'Mixed Breed'}</span>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-3 gap-2 mb-4 text-sm">
          <div className="bg-orange-50 rounded-lg p-2 text-center">
            <div className="font-semibold text-orange-700 capitalize">{age}</div>
            <div className="text-gray-600 text-xs">Age</div>
          </div>
          <div className="bg-pink-50 rounded-lg p-2 text-center">
            <div className="font-semibold text-pink-700 capitalize">{gender}</div>
            <div className="text-gray-600 text-xs">Gender</div>
          </div>
          <div className="bg-purple-50 rounded-lg p-2 text-center">
            <div className="font-semibold text-purple-700 capitalize">{size}</div>
            <div className="text-gray-600 text-xs">Size</div>
          </div>
        </div>

        {/* Good With */}
        {goodWith.length > 0 && (
          <div className="mb-4">
            <div className="text-xs font-semibold text-gray-700 mb-2">Good with:</div>
            <div className="flex flex-wrap gap-1">
              {goodWith.map((item) => (
                <span
                  key={item}
                  className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Attributes */}
        {attributes.length > 0 && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-1">
              {attributes.map((attr) => (
                <span
                  key={attr}
                  className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full"
                >
                  {attr}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Location */}
        {contact?.address?.city && (
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
            <MapPin className="w-4 h-4" />
            <span>
              {contact.address.city}, {contact.address.state}
            </span>
          </div>
        )}

        {/* Description Preview */}
        {pet.description && (
          <p className="text-sm text-gray-600 mb-4 line-clamp-3">
            {pet.description}
          </p>
        )}

        {/* CTA Button */}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center btn-primary"
        >
          <ExternalLink className="w-4 h-4 inline mr-2" />
          Meet {name}
        </a>
      </div>
    </div>
  )
}
