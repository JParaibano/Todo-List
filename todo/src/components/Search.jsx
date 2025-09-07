// Componente Search recebe duas props: search e setSearch
const Search = ({search, setSearch}) => {
  return (
    <div className="search"> {/* Container principal */}
        <h2>Pesquisar</h2>
        
        <input 
          placeholder="Digite para pesquisar..." // texto que aparece antes de digitar
          type="text" // tipo do input
          value={search} // valor atual da pesquisa (vem do estado do componente pai)
          onChange={(e) => setSearch(e.target.value)} // toda vez que digita algo, atualiza o estado
        />
    </div>
  )
}

export default Search
