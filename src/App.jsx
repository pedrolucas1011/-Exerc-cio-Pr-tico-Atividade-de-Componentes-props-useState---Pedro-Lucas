import { useState } from 'react'
import Input from './components/Input'
import Botao from './components/Botao'
import './App.css'

function App() {
  const [valor1, setValor1] = useState('')
  const [valor2, setValor2] = useState('')
  const [resultado, setResultado] = useState(null)

  function somar() {
    const num1 = Number(valor1)
    const num2 = Number(valor2)
    setResultado(num1 + num2)
  }

  // TODO: Crie as funcoes subtrair, multiplicar e dividir
  // e adicione novos <Botao /> para cada operacao

  return (
    <div className="calculadora">
      <h1>Calculadora</h1>

      <div className="campos">
        <Input label="Valor 1" valor={valor1} setValor={setValor1} />
        <Input label="Valor 2" valor={valor2} setValor={setValor2} />
      </div>

      <div className="botoes">
        <Botao texto="+" onClick={somar} />
        {/* TODO: Adicione mais botoes aqui */}
      </div>

      <div className="botoes">
        <Botao texto="+" onClick={somar} />
        {/* TODO: Adicione mais botoes aqui */}
      </div>

      {resultado !== null && (
        <div className="resultado">
          <h2>Resultado: {resultado}</h2>
        </div>
      )}
    </div>
  )
}

export default App
