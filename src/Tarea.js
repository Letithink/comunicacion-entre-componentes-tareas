// src/Tarea.js
import React, { useState } from 'react';

function Tarea({ tarea, index, onDelete, toggleCompletada, editarTarea }) {
    const [isEditing, setIsEditing] = useState(false);
    const [nuevoTexto, setNuevoTexto] = useState(tarea.texto);

    const handleEdit = () => {
        if (isEditing) {
            editarTarea(index, nuevoTexto);
        }
        setIsEditing(!isEditing);
    };

    return (
        <li className={`tarea-item ${tarea.completada ? 'completada' : ''}`}>
            {isEditing ? (
                <input
                    type="text"
                    value={nuevoTexto}
                    onChange={(e) => setNuevoTexto(e.target.value)}
                    onBlur={handleEdit} 
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') handleEdit();
                    }}
                    autoFocus
                />
            ) : (
                <span 
                    className="tarea-item-text"
                    onClick={() => toggleCompletada(index)}
                >
                    {tarea.texto}
                </span>
            )}
            
            <div className="tarea-actions">
                <button onClick={handleEdit}>
                    {isEditing ? 'Guardar' : 'Editar'}
                </button>
                <button className="delete-btn" onClick={() => onDelete(index)}>
                    Eliminar
                </button>
            </div>
        </li>
    );
}

export default Tarea;
