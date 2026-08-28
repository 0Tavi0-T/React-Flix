import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

const STORAGE_KEY = 'favoritos-filmes'

type FilmeDetalhesProps = {
  filme: any
  onVoltar: () => void
  favorito: boolean
  onFavoritar: () => void
}

function DetalhesFilme(props: Partial<FilmeDetalhesProps>) {
  const chave = import.meta.env.VITE_API_KEY
  const { id } = useParams()
  const navegar = useNavigate()
  const [filme, setFilme] = useState<any>(props.filme || null)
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

  useEffect(() => {
    const buscarDetalhes = async () => {
      if (props.filme || !chave || !id) return

      try {
        const resposta = await axios.get(
          `https://www.omdbapi.com/?apikey=${chave}&i=${id}&plot=full`
        )

        setFilme(resposta.data)
      } catch (error) {
        console.error('Erro ao buscar detalhes do filme:', error)
      }
    }

    buscarDetalhes()
  }, [chave, id, props.filme])

  if (!filme) {
    return <p className="mensagem-busca">Carregando detalhes...</p>
  }

  const favorito = favoritos.includes(filme.imdbID)
  const alternarFavorito = () => {
    setFavoritos(favorito
      ? favoritos.filter((item) => item !== filme.imdbID)
      : [...favoritos, filme.imdbID])
  }

  return (
    <div className="detalhes">
      <div className="detalhes-topo">
        <button type="button" onClick={props.onVoltar || (() => navegar(-1))} className="botao-voltar">
          Voltar
        </button>
        <button type="button" onClick={props.onFavoritar || alternarFavorito} className="botao-favorito">
          {favorito ? '★ Favoritado' : '☆ Favoritar'}
        </button>
      </div>

      <div className="detalhes-conteudo">
        <img src={filme.Poster} alt={filme.Title} />

        <div className="detalhes-info">
          <h2>{filme.Title}</h2>
          <p><strong>Ano:</strong> {filme.Year}</p>
          <p><strong>Gênero:</strong> {filme.Genre}</p>
          <p><strong>Diretor:</strong> {filme.Director}</p>
          <p><strong>Sinopse:</strong> {filme.Plot}</p>
        </div>
      </div>
    </div>
  )
}

export default DetalhesFilme
