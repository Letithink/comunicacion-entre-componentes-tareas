// src/ListaTareas.js
import React from 'react';
import Tarea from './Tarea'; 

function ListaTareas({ tareas, eliminarTarea, editarTarea, toggleCompletada }) {
  return (
    <ul className="tarea-list">
      {tareas.map((tarea, index) => (
        <Tarea 
          key={tarea.fechaCreacion.getTime() + index} 
          tarea={tarea}
          index={index} 
          onDelete={() => eliminarTarea(index)}
          toggleCompletada={() => toggleCompletada(index)}
          editarTarea={editarTarea}
        />
      ))}
    </ul>
  );
}
export default ListaTareas;