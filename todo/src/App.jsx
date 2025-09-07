import { useState } from "react"; 
import './App.css'; // importa o CSS
import Todo from "./components/Todo"; // componente que mostra cada tarefa
import TodoForm from "./components/TodoForm"; // componente pra adicionar tarefa
import Search from "./components/Search"; // componente da barra de pesquisa
import Filter from "./components/Filter"; // componente de filtro e ordenação

function App() {
  const [todos, setTodos] = useState([]) // guarda todas as tarefas

  const [search, setSearch] = useState("") // guarda o texto da pesquisa
  const [filter, setFilter] = useState("All") // guarda o filtro de status (All, Completed, Incomplete)
  const [sort, setSort] = useState("▲") // guarda se vai ordenar ascendente ou descendente

  // função pra adicionar uma tarefa
  const addTodo = (text, category) => {
    const newTodo = [...todos, { // pega as tarefas antigas e adiciona a nova
      id: Math.floor(Math.random() * 1000), // id aleatório
      text, // texto da tarefa
      category, // categoria da tarefa
      isCompleted: false, // quando cria, começa como não feita
    }]
    
    setTodos(newTodo) // atualiza o estado com a nova lista
  }

  // função pra marcar/desmarcar tarefa como completa
  const completeTodo = (id) => {
    const newTodo = [...todos] // copia a lista
    newTodo.map((todo) => 
      todo.id === id // se for a tarefa clicada
        ? todo.isCompleted = !todo.isCompleted // muda o isCompleted
        : todo // senão deixa do jeito que tá
    )
    
    setTodos(newTodo) // atualiza a lista
  }

  // função pra remover tarefa
  const removeTodo = (id) => {
    const newTodo = [...todos] // copia a lista
    const filteredTodos = newTodo.filter(todo => todo.id !== id ? todo : null) 
    // filtra a lista removendo a tarefa com o id clicado
    setTodos(filteredTodos) // atualiza a lista
  }

  return (
    <div className="app">
      <h1>Lista de Tarefas</h1>

      {/* Barra de pesquisa */}
      <Search search={search} setSearch={setSearch}/>

      {/* Filtro de status e ordenação */}
      <Filter filter={filter} setFilter={setFilter} setSort={setSort}/>

      <div className="todo-list">

        {todos
          // primeiro filtra pelo status (All, Completed, Incomplete)
          .filter((todo) => 
            filter === "All"
              ? true
              : filter === "Completed"
              ? todo.isCompleted
              : !todo.isCompleted
          )

          // depois filtra pelo texto da pesquisa
          .filter((todo)=> todo.text.toLowerCase().includes(search.toLowerCase()))

          // depois ordena pelo texto da tarefa (ascendente ou descendente)
          .sort((a, b) => 
            sort === "▲" 
              ? a.text.localeCompare(b.text)
              : b.text.localeCompare(a.text)
          )

          // Mapeia e mostra cada tarefa
          .map((todo) => (
            <Todo 
              key={todo.id} 
              todo={todo} 
              removeTodo={removeTodo} 
              completeTodo={completeTodo}
            />
          ))
        }

      </div>

      <TodoForm addTodo={addTodo}/>
    </div>
  )
}

export default App
