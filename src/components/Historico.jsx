// src/components/Historico.jsx

export default function Historico({ historico }) {
  if (historico.length === 0) return null

  return (
    <div className="historico">
      <h3>Histórico de Operações</h3>
      <ul>
        {historico.map((operacao, index) => (
          <li key={index}>{operacao}</li>
        ))}
      </ul>
    </div>
  )
}