import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'
import DetalhesFilme from './DetalhesFilme'

const STORAGE_KEY = 'favoritos-filmes'

function App() {
  const chave = import.meta.env.VITE_API_KEY
  const [nome, setNome] = useState('batman')
  const [filmes, setFilmes] = useState<any[]>([])
  const [filmeSelecionado, setFilmeSelecionado] = useState<any>(null)
  const [favoritos, setFavoritos] = useState<string[]>([])

  useEffect(() => {
    const itensSalvos = localStorage.getItem(STORAGE_KEY)

    if (itensSalvos) {
      setFavoritos(JSON.parse(itensSalvos))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favoritos))
  }, [favoritos])

  const buscaFilme = async () => {
    const termo = nome.trim()

    if (!termo) {
      setFilmes([])
      setFilmeSelecionado(null)
      return
    }

    try {
      const resposta = await axios.get(
        `https://www.omdbapi.com/?apikey=${chave}&s=${encodeURIComponent(termo)}`
      )

      setFilmes(resposta.data.Search || [])
      setFilmeSelecionado(null)
    } catch (error) {
      console.error('Erro ao buscar filmes:', error)
    }
  }

  const selecionarFilme = async (id: string) => {
    try {
      const resposta = await axios.get(
        `https://www.omdbapi.com/?apikey=${chave}&i=${id}&plot=full`
      )

      setFilmeSelecionado(resposta.data)
    } catch (error) {
      console.error('Erro ao buscar detalhes do filme:', error)
    }
  }

  const alternarFavorito = (filme: any) => {
    const id = filme.imdbID

    if (favoritos.includes(id)) {
      setFavoritos(favoritos.filter((item) => item !== id))
      return
    }

    setFavoritos([...favoritos, id])
  }

  const voltarParaLista = () => {
    setFilmeSelecionado(null)
  }

  if (filmeSelecionado) {
    return (
      <DetalhesFilme
        filme={filmeSelecionado}
        onVoltar={voltarParaLista}
        favorito={favoritos.includes(filmeSelecionado.imdbID)}
        onFavoritar={() => alternarFavorito(filmeSelecionado)}
      />
    )
  }

  return (
    <div className="app">
      <div className="busca">
        <input
          type="text"
          value={nome}
          onChange={(event) => setNome(event.target.value)}
          placeholder="Digite o nome do filme"
        />
        <button type="button" onClick={buscaFilme}>Buscar Filmes</button>
      </div>

      <div className="lista-filmes">
        {filmes.map((filme: any) => (
          <div key={filme.imdbID} className="card-filme">
            <button type="button" onClick={() => selecionarFilme(filme.imdbID)}>
              <h2>{filme.Title}</h2>
              <img src={filme.Poster} alt={filme.Title} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App