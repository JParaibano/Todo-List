import { useState } from "react"

// Componente TodoForm recebe como prop a função addTodo (pra adicionar tarefa)
const TodoForm = ({ addTodo }) => {
  // Estados locais pra guardar o texto e a categoria digitados
  const [value, setValue] = useState("")
  const [category, setCategory] = useState("")

  // Função chamada quando o formulário for enviado
  const handlesumit = (e) => {
    e.preventDefault() // evita recarregar a página
    if (!value || !category) return // se não tiver texto ou categoria, não faz nada
    
    // chama a função que adiciona a nova tarefa (vem do componente pai)
    addTodo(value, category)

    // limpa os campos depois de adicionar
    setCategory("")
    setValue("")
  }

  return (
    <div className='todo-form'>
        <h2>Criar Tarefa</h2>

        {/* Formulário de criação de tarefa */}
        <form onSubmit={handlesumit}>

            {/* Input pro título da tarefa */}
            <input 
              type="text" 
              placeholder='Digite um Titulo' 
              value={value}
              onChange={(e)=> setValue(e.target.value)}
            />

            {/* Select pra escolher categoria */}
            <select 
              onChange={(e)=> setCategory(e.target.value)}
              value={category}
            >
                <option value="">Selecione uma Categoria</option>
                <option value="Trabalho">Trabalho</option>
                <option value="Pessoal">Pessoal</option>
                <option value="Estudos">Estudos</option>
            </select>

            {/* Botão tipo submit */}
            <button type='submit'>Criar Tarefa</button>

        </form>
    </div>
  )
}

export default TodoForm
