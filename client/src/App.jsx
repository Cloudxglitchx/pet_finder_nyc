import { useState } from 'react'
import Quiz from './components/Quiz'
import PetResults from './components/PetResults'
import Header from './components/Header'

function App() {
  const [quizCompleted, setQuizCompleted] = useState(false)
  const [quizAnswers, setQuizAnswers] = useState(null)

  const handleQuizComplete = (answers) => {
    setQuizAnswers(answers)
    setQuizCompleted(true)
  }

  const handleStartOver = () => {
    setQuizCompleted(false)
    setQuizAnswers(null)
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {!quizCompleted ? (
          <Quiz onComplete={handleQuizComplete} />
        ) : (
          <PetResults answers={quizAnswers} onStartOver={handleStartOver} />
        )}
      </main>

      <footer className="text-center py-8 text-gray-600">
        <p>Made with ❤️ for NYC pet lovers</p>
        <p className="text-sm mt-2">Powered by Petfinder API</p>
      </footer>
    </div>
  )
}

export default App
