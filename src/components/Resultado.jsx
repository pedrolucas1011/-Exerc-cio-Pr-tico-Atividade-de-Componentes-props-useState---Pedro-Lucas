// src/components/Resultado.jsx

export default function Resultado({ resultado, erro }) {
  if (erro) {
    return (
      <div className="resultado erro">
        <h2 style={{ color: 'red' }}>{erro}</h2>
      </div>
    )
  }

  if (resultado === null) return null

  return (
    <div className="resultado">
      <h2>Resultado: {resultado}</h2>
    </div>
  )
}