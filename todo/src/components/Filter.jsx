// Componente Filter recebe 3 props: filter, setFilter e setSort
const Filter = ({filter, setFilter, setSort}) => {

  return (
    <div className="filter"> {/* Container principal */}
        <h2>Filtrar</h2>
        <div className="filter-options"> {/* Área com as opções de filtro */}
            
            {/* Filtro por status */}
            <div>
                <p>Status: </p>
                <select 
                  value={filter}  // valor atual do filtro (vem do estado pai)
                  onChange={(e) => setFilter(e.target.value)} // muda o filtro quando selecionar outro
                >
                    <option value="All">Todas</option>
                    <option value="Completed">Finalizadas</option>
                    <option value="Incomplete">Não finalizadas</option>
                </select>
            </div>

            {/* Ordenação alfabética */}
            <div>
                <p>Ordem alfabética: </p>
                {/* Botões que mudam a ordem da lista */}
                <button onClick={() => setSort("▲")}>▲</button>
                <button onClick={() => setSort("▼")}>▼</button>
            </div>
        </div>
    </div>
  )
}

export default Filter;