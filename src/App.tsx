import { Link, Route, Routes } from 'react-router-dom'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function HomePage() {
  return (
    <>
      <div className="logo-row">
        <a href="https://vite.dev" target="_blank" rel="noreferrer">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank" rel="noreferrer">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Fruit Market</h1>
      <p className="home-intro">
        Choose a fruit to explore its page.
      </p>
      <div className="fruit-actions">
        <Link className="fruit-button" to="/apples">
          Apples
        </Link>
        <Link className="fruit-button" to="/oranges">
          Oranges
        </Link>
        <Link className="fruit-button" to="/bananas">
          Bananas
        </Link>
      </div>
    </>
  )
}

function FruitPage({ title, description }: { title: string; description: string }) {
  return (
    <div className="fruit-page">
      <h1 className="fruit-title">{title}</h1>
      <p className="fruit-description">{description}</p>
      <Link className="fruit-link" to="/">
        Back to home
      </Link>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route
        path="/apples"
        element={
          <FruitPage
            title="Apples"
            description="Crisp, sweet, and perfect for snacking."
          />
        }
      />
      <Route
        path="/oranges"
        element={
          <FruitPage
            title="Oranges"
            description="Bright citrus flavor packed with zest."
          />
        }
      />
      <Route
        path="/bananas"
        element={
          <FruitPage
            title="Bananas"
            description="Smooth, creamy, and great for smoothies."
          />
        }
      />
    </Routes>
  )
}

export default App
