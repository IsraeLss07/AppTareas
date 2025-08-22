import React from 'react';
export default function StatusTareas({tareas,status,color, handleDrop, handleDragOver, handleDragStart, borrarTarea}) {
  return (
    <>
        <div
          onDrop={(e) => handleDrop(e, status)}
          onDragOver={handleDragOver}
          style={{
            width: '95%',
            border: 'none',
            minHeight: '350px',
            background: 'linear-gradient(135deg, #ece9f7 0%, #f5f7fa 100%)',
            padding: '18px 12px',
            color: '#333',
            borderRadius: '16px',
            boxShadow: '0 4px 16px rgba(80,80,120,0.10)',
            transition: 'box-shadow 0.2s',
          }}
        >
            <p
                style={{
                    fontWeight: 'bold',
                    fontSize: '20px',
                    marginBottom: '18px',
                    padding: '12px',
                    borderRadius: '8px',
                    color: '#fff',
                    textTransform: 'uppercase',
                    backgroundColor: color,
                    letterSpacing: '1px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                }}
            >{status}</p>
            { tareas.filter((tarea) => tarea.estado === status).map((tarea) => (
              <div key={tarea.id}
                draggable
                onDragStart={(e) => handleDragStart(e, tarea.id)}
                style={{
                  border: 'none',
                  margin: '12px 0',
                  borderRadius: '10px',
                  padding: '16px',
                  marginBottom: '14px',
                  background: 'linear-gradient(120deg, #fff 60%, #f0f0f0 100%)',
                  boxShadow: '0 2px 8px rgba(80,80,120,0.08)',
                  transition: 'transform 0.1s, box-shadow 0.1s',
                  cursor: 'grab',
                }}>
                <span style={{
                  fontWeight: 'bold',
                  fontSize: '16px',
                  color: '#3a3a3a',
                  display: 'block',
                  marginBottom: '6px',
                }}>{tarea.nombre}</span>
                <p style={{
                  fontSize: '13px',
                  color: '#888',
                  margin: 0,
                }}>Estado: {tarea.estado}</p>
                <button
                  onClick={() => borrarTarea(tarea.id)}
                  style={{
                    marginTop: '8px',
                    background: '#e74c3c',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '6px 12px',
                    cursor: 'pointer',
                    fontSize: '13px'
                  }}
                >
                  Borrar
                </button>
              </div>
            ))}
        </div>
    </>
  )
}