type FilmeDetalhesProps = {
  filme: any
  onVoltar: () => void
  favorito: boolean
  onFavoritar: () => void
}

function DetalhesFilme({ filme, onVoltar, favorito, onFavoritar }: FilmeDetalhesProps) {
  return (
    <div className="detalhes">
      <div className="detalhes-topo">
        <button type="button" onClick={onVoltar} className="botao-voltar">
          Voltar
        </button>
        <button type="button" onClick={onFavoritar} className="botao-favorito">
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
