// Componente Todo recebe como props: todo (a tarefa), removeTodo e completeTodo (funções)
const Todo = ({ todo, removeTodo, completeTodo }) => {
  return (

    <div 
      className="todo" 
      // Se a tarefa estiver completa, coloca um risco no texto
      style={{textDecoration : todo.isCompleted ? "line-through" : ""}}
    >

      {/* Conteúdo da tarefa */}
      <div className="content">
        <p>{todo.text}</p> {/* Texto da tarefa */}
        <p className="category">{todo.category}</p> {/* Categoria da tarefa */}
      </div>

      {/* Botões de ação */}
      <div>
        {/* Marca a tarefa como completa */}
        <button 
          className='complete' 
          onClick={() => completeTodo(todo.id)}
        >
          Completar
        </button>

        {/* Remove a tarefa */}
        <button 
          className='remove' 
          onClick={() => removeTodo(todo.id)}
        >
          X
        </button>
      </div>
    </div>
  )
}

export default Todo
