import { useEffect, useRef, useState } from 'react'

const pistaLargura = 320
const pistaAltura = 520
const carroLargura = 70
const carroAltura = 120
const velocidadeBase = 5

function JogoCorrida() {
  const [carroX, setCarroX] = useState(125)
  const [inimigos, setInimigos] = useState<number[]>([50, 180, 300])
  const [pontos, setPontos] = useState(0)
  const [jogando, setJogando] = useState(false)
  const [mensagem, setMensagem] = useState('Pressione iniciar')
  const animacaoRef = useRef<number | null>(null)

  const iniciarJogo = () => {
    setCarroX(125)
    setInimigos([50, 180, 300])
    setPontos(0)
    setJogando(true)
    setMensagem('Corrida em andamento')
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!jogando) return

      if (event.key === 'ArrowLeft' || event.key.toLowerCase() === 'a') {
        setCarroX((valor) => Math.max(20, valor - 30))
      }

      if (event.key === 'ArrowRight' || event.key.toLowerCase() === 'd') {
        setCarroX((valor) => Math.min(pistaLargura - carroLargura - 20, valor + 30))
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [jogando])

  useEffect(() => {
    if (!jogando) return

    let ultimoTempo = 0
    let offset = 0

    const loop = (tempo: number) => {
      const delta = tempo - ultimoTempo
      ultimoTempo = tempo
      offset += delta * 0.05

      setInimigos((lista) => {
        const novaLista = lista.map((item) => item + velocidadeBase)

        const chegouAoFim = novaLista.some((item) => item > pistaAltura)
        if (chegouAoFim) {
          setPontos((valor) => valor + 10)
          return novaLista.map(() => Math.random() * 200 + 20)
        }

        return novaLista
      })

      const colisao = inimigos.some((inimigo) => {
        const carroAtual = carroX
        const faixaInimigo = inimigo

        return (
          carroAtual < faixaInimigo + 70 &&
          carroAtual + carroLargura > faixaInimigo &&
          pistaAltura - 100 < 100
        )
      })

      if (colisao) {
        setJogando(false)
        setMensagem('Você bateu!')
        return
      }

      animacaoRef.current = requestAnimationFrame(loop)
    }

    animacaoRef.current = requestAnimationFrame(loop)

    return () => {
      if (animacaoRef.current) cancelAnimationFrame(animacaoRef.current)
    }
  }, [jogando, inimigos, carroX])

  return (
    <div style={{
      maxWidth: 420,
      margin: '40px auto',
      textAlign: 'center',
      fontFamily: 'Arial, sans-serif',
      color: '#fff'
    }}>
      <h2>Mini Corrida</h2>
      <p>Pontos: {pontos}</p>
      <p>{mensagem}</p>

      <div style={{
        position: 'relative',
        width: pistaLargura,
        height: pistaAltura,
        margin: '0 auto',
        background: 'linear-gradient(#2d3748, #1f2937)',
        border: '4px solid #facc15',
        borderRadius: 12,
        overflow: 'hidden'
      }}>
        {[...Array(10)].map((_, index) => (
          <div
            key={index}
            style={{
              position: 'absolute',
              left: '50%',
              top: `${(index * 60 + 20) % 600}px`,
              width: 8,
              height: 40,
              background: '#f8fafc',
              transform: 'translateX(-50%)',
              opacity: 0.8
            }}
          />
        ))}

        <div
          style={{
            position: 'absolute',
            left: carroX,
            bottom: 20,
            width: carroLargura,
            height: carroAltura,
            background: '#22c55e',
            borderRadius: 12,
            boxShadow: '0 0 12px rgba(34,197,94,0.8)'
          }}
        />

        {inimigos.map((inimigo, index) => (
          <div
            key={index}
            style={{
              position: 'absolute',
              left: inimigo,
              top: -120,
              width: 70,
              height: 120,
              background: '#ef4444',
              borderRadius: 12
            }}
          />
        ))}
      </div>

      <button
        onClick={iniciarJogo}
        style={{
          marginTop: 20,
          padding: '10px 20px',
          borderRadius: 10,
          border: 'none',
          background: '#facc15',
          color: '#111827',
          fontWeight: 'bold',
          cursor: 'pointer'
        }}
      >
        {jogando ? 'Reiniciar' : 'Iniciar'}
      </button>
    </div>
  )
}

export default JogoCorrida
