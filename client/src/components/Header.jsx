import { Heart } from 'lucide-react'

export default function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-center gap-3">
          <Heart className="w-8 h-8 text-pink-500 fill-pink-500" />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
            Pet Finder NYC
          </h1>
        </div>
        <p className="text-center text-gray-600 mt-2">
          Find your perfect furry friend from local New York shelters
        </p>
      </div>
    </header>
  )
}
