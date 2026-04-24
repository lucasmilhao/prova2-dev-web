import './App.css'
import { Card } from './components/cards/Card'
import type { CardProps } from './interface/CardProps'

function App() {

  const card1 : CardProps = {
    titulo: "Open Telemetry",
    isSucesso: true,
    segundosDesdeExecucao: 20
  }

  const card2 : CardProps = {
    titulo: "Testes",
    segundosDesdeExecucao: 1,
    isInfo: true
  }

  const card3 : CardProps = {
    titulo: "Build",
    isFalha: true,
    segundosDesdeExecucao: 60 * 5
  }

  const cards = [card1, card2, card3]


  return (
    <div className="container">
      {cards.map(e => (
        <Card {...e}/>
      ))}
    </div>
  )
}

export default App
