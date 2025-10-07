import { useState } from 'react'
import { Dog, Cat, Home, Users, Heart, Sparkles } from 'lucide-react'

const questions = [
  {
    id: 'species',
    question: 'Are you looking for a dog or a cat?',
    icon: Dog,
    options: [
      { label: 'Dog', value: 'dog', icon: Dog },
      { label: 'Cat', value: 'cat', icon: Cat }
    ]
  },
  {
    id: 'size',
    question: 'How big is your living space?',
    icon: Home,
    subtitle: 'This helps us match you with the right sized pet',
    options: [
      { label: 'Small (Apartment)', value: 'small', description: 'Perfect for cozy spaces' },
      { label: 'Medium', value: 'medium', description: 'Good for most homes' },
      { label: 'Large', value: 'large', description: 'Plenty of room to roam' },
      { label: 'Extra Large', value: 'xlarge', description: 'House with yard' }
    ]
  },
  {
    id: 'age',
    question: 'What age range are you interested in?',
    icon: Sparkles,
    options: [
      { label: 'Baby', value: 'baby', description: 'Under 1 year' },
      { label: 'Young', value: 'young', description: '1-3 years' },
      { label: 'Adult', value: 'adult', description: '4-7 years' },
      { label: 'Senior', value: 'senior', description: '8+ years' }
    ]
  },
  {
    id: 'good_with_children',
    question: 'Do you have children at home?',
    icon: Users,
    options: [
      { label: 'Yes', value: true },
      { label: 'No', value: false }
    ]
  },
  {
    id: 'good_with_dogs',
    question: 'Do you have other dogs?',
    icon: Dog,
    options: [
      { label: 'Yes', value: true },
      { label: 'No', value: false }
    ]
  },
  {
    id: 'good_with_cats',
    question: 'Do you have other cats?',
    icon: Cat,
    options: [
      { label: 'Yes', value: true },
      { label: 'No', value: false }
    ]
  }
]

export default function Quiz({ onComplete }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})

  const handleAnswer = (questionId, value) => {
    const newAnswers = { ...answers, [questionId]: value }
    setAnswers(newAnswers)

    if (currentQuestion < questions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1)
      }, 300)
    } else {
      setTimeout(() => {
        onComplete(newAnswers)
      }, 300)
    }
  }

  const question = questions[currentQuestion]
  const Icon = question.icon
  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-600">
            Question {currentQuestion + 1} of {questions.length}
          </span>
          <span className="text-sm font-medium text-gray-600">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div
            className="bg-gradient-to-r from-orange-500 to-pink-500 h-full rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="card p-8 animate-fadeIn">
        <div className="flex items-center justify-center mb-6">
          <div className="bg-gradient-to-br from-orange-100 to-pink-100 p-4 rounded-full">
            <Icon className="w-12 h-12 text-orange-600" />
          </div>
        </div>

        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          {question.question}
        </h2>
        
        {question.subtitle && (
          <p className="text-center text-gray-600 mb-8">{question.subtitle}</p>
        )}

        {/* Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
          {question.options.map((option) => {
            const OptionIcon = option.icon
            return (
              <button
                key={option.value}
                onClick={() => handleAnswer(question.id, option.value)}
                className="group relative p-6 bg-gradient-to-br from-white to-gray-50 rounded-xl border-2 border-gray-200 hover:border-orange-400 hover:shadow-xl transition-all duration-200 text-left"
              >
                {OptionIcon && (
                  <OptionIcon className="w-8 h-8 text-orange-500 mb-3" />
                )}
                <div className="font-semibold text-lg text-gray-800 group-hover:text-orange-600 transition-colors">
                  {option.label}
                </div>
                {option.description && (
                  <div className="text-sm text-gray-600 mt-1">
                    {option.description}
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Back Button */}
      {currentQuestion > 0 && (
        <div className="text-center mt-6">
          <button
            onClick={() => setCurrentQuestion(currentQuestion - 1)}
            className="text-gray-600 hover:text-gray-800 font-medium"
          >
            ← Go Back
          </button>
        </div>
      )}
    </div>
  )
}
