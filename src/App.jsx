import { useState } from 'react'
import Input from './components/Input'
import Botao from './components/Botao'
import Resultado from './components/Resultado'
import Historico from './components/Historico'
import './App.css' 

function App() {
  const [valor1, setValor1] = useState('')
  const [valor2, setValor2] = useState('')
  const [resultado, setResultado] = useState(null)
  const [erro, setErro] = useState(null)
  const [historico, setHistorico] = useState([])

  function calcular(operador, operacaoFn) {
    if (valor1 === '' || valor2 === '') {
      setErro('Preencha os dois valores!')
      setResultado(null)
      return
    }

    const num1 = Number(valor1)
    const num2 = Number(valor2)

    if (operador === '/' && num2 === 0) {
      setErro('Erro: Não é possível dividir por zero!')
      setResultado(null)
      return
    }

    const res = operacaoFn(num1, num2)
    setResultado(res)
    setErro(null)
    
    setHistorico([...historico, `${num1} ${operador} ${num2} = ${res}`])
  }

  const somar = () => calcular('+', (a, b) => a + b)
  const subtrair = () => calcular('-', (a, b) => a - b)
  const multiplicar = () => calcular('*', (a, b) => a * b)
  const dividir = () => calcular('/', (a, b) => a / b)

  const potencia = () => calcular('**', (a, b) => a ** b)
  const resto = () => calcular('%', (a, b) => a % b)

  function limpar() {
    setValor1('')
    setValor2('')
    setResultado(null)
    setErro(null)
    setHistorico([])
  }

  return (
    <div className="calculadora">
      <h1>Calculadora</h1>

      <div className="campos">
        <Input label="Valor 1" valor={valor1} setValor={setValor1} />
        <Input label="Valor 2" valor={valor2} setValor={setValor2} />
      </div>

      <div className="botoes">
        <Botao texto="+" onClick={somar} />
        <Botao texto="-" onClick={subtrair} />
        <Botao texto="*" onClick={multiplicar} />
        <Botao texto="/" onClick={dividir} />
        <Botao texto="**" onClick={potencia} />
        <Botao texto="%" onClick={resto} />
      </div>

      <div className="botoes-acao" style={{ marginTop: '10px' }}>
        <Botao texto="Limpar" onClick={limpar} />
      </div>

      <Resultado resultado={resultado} erro={erro} />
      <Historico historico={historico} />
    </div>
  )
}

export default App