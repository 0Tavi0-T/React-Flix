import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const SEARCH_STORAGE_KEY = 'pesquisa-filmes'

function Home() {
	const chave = import.meta.env.VITE_API_KEY
	const pesquisaSalva = sessionStorage.getItem(SEARCH_STORAGE_KEY)
	const pesquisaInicial = pesquisaSalva ? JSON.parse(pesquisaSalva) : null
	const [nome, setNome] = useState(pesquisaInicial?.nome || '')
	const [filmes, setFilmes] = useState<any[]>(pesquisaInicial?.filmes || [])
	const [mensagem, setMensagem] = useState('')
	const navegar = useNavigate()

	const buscaFilme = async () => {
		const termo = nome.trim()

		if (!termo) {
			setFilmes([])
			setMensagem('Digite o nome de um filme para buscar.')
			sessionStorage.removeItem(SEARCH_STORAGE_KEY)
			return
		}

		if (!chave) {
			setFilmes([])
			setMensagem('Configure a VITE_API_KEY no arquivo .env para buscar filmes.')
			return
		}

		try {
			setMensagem('')
			const resposta = await axios.get(
				`https://www.omdbapi.com/?apikey=${chave}&s=${encodeURIComponent(termo)}`
			)

			setFilmes(resposta.data.Search || [])
			setMensagem(resposta.data.Response === 'False' ? resposta.data.Error : '')
			sessionStorage.setItem(
				SEARCH_STORAGE_KEY,
				JSON.stringify({ nome: termo, filmes: resposta.data.Search || [] })
			)
		} catch (error) {
			console.error('Erro ao buscar filmes:', error)
			setMensagem('Não foi possível buscar os filmes. Verifique sua chave da OMDb.')
		}
	}

	return (
		<main className="app">
			<div className="busca">
				<input
					type="text"
					value={nome}
					onChange={(event) => setNome(event.target.value)}
					placeholder="Digite o nome do filme"
				/>
				<button type="button" onClick={buscaFilme}>Buscar Filmes</button>
			</div>

			{mensagem && <p className="mensagem-busca">{mensagem}</p>}

			<div className="lista-filmes">
				{filmes.map((filme: any) => (
					<div key={filme.imdbID} className="card-filme">
						<button type="button" onClick={() => navegar(`/detalhes/${filme.imdbID}`)}>
							<h2>{filme.Title}</h2>
							<img src={filme.Poster} alt={filme.Title} />
						</button>
					</div>
				))}
			</div>
		</main>
	)
}

export default Home
