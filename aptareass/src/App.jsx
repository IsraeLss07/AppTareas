import { useState } from 'react'
import './App.css'
import StatusTareas from './components/StatusTareas'

function App() {
  const [tareas, setTareas] = useState([
    { id: 1, nombre: 'Aprender React', estado: 'Sin iniciar' },
    { id: 2, nombre: 'Apreder Angular', estado: 'En progreso' },
    { id: 3, nombre: 'Aprender TypeScript', estado: 'Terminada' },
  ])
  const [nuevatarea, setNuevaTarea] = useState('')
  const registrarTarea = () => {
    if(nuevatarea.trim() === '') {
      alert('Por favor, ingresa un nombre para la tarea.')
      return
    }
    setTareas([
      ...tareas,
      {
        id: tareas.length + 1,
        nombre: nuevatarea,
        estado: 'Sin iniciar'
      }
    ])
    setNuevaTarea('')
  }
  const borrarTarea = (id) => {
    setTareas(tareas.filter(tarea => tarea.id !== id))
  }
  const handleDragStart = (e, id) => {
    e.dataTransfer.setData('id',id)
  }
  const handleDragOver = (e) => {
    e.preventDefault()
  }
  const handleDrop = (e, newstatus) => {
    const id = e.dataTransfer.getData('id')
    setTareas(tareas.map(tarea => tarea.id=== Number(id) ? {...tarea, estado: newstatus} : tarea))

  }
  return (
    <>
      <div>
        <h2>Nueva tarea</h2>
        <input
          type="text"
          value={nuevatarea}
          onChange={(e) => setNuevaTarea(e.target.value)}
          placeholder="Escribe el nombre de la tarea"
          style={{
            padding: '10px',
            borderRadius: '4px',
            width: '30%'
          }}
        />
        <button 
          onClick={()=> registrarTarea()} 
          className='btn2'
          style={{
            marginLeft: '10px',
            padding: '5px'
          }}
        >Registrar Tarea</button>
      </div>
      <div> 
        <h2>Estado Tareas</h2>
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '10px',
            width: '100%',
          }}>
          <StatusTareas tareas={tareas} status='Sin iniciar'  color={'#b0b0b0'} handleDrop={handleDrop} handleDragOver={handleDragOver} handleDragStart={handleDragStart} borrarTarea={borrarTarea}/>
          <StatusTareas tareas={tareas} status='En progreso' color={'#5653e4'} handleDrop={handleDrop} handleDragOver={handleDragOver} handleDragStart={handleDragStart} borrarTarea={borrarTarea}/>
          <StatusTareas tareas={tareas} status='Terminada' color={'#529e2c'} handleDrop={handleDrop} handleDragOver={handleDragOver} handleDragStart={handleDragStart} borrarTarea={borrarTarea}/>
        </div>
      </div>
    </>
  )
}
export default App
