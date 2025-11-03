import React, { useState } from 'react';
import TareaForm from './TareaForm';
import ListaTareas from './ListaTareas';
import Filtros from './Filtros/Filtros';
import './App.css'; 

function App() {
    const [tareas, setTareas] = useState([]);
    const [filtro, setFiltro] = useState("Todas");

    const [orden, setOrden] = useState('desc'); 

    const agregarTarea = (texto) => {

        setTareas([
            ...tareas, 
            { 
                texto, 
                completada: false, 
                fechaCreacion: new Date() 
            }
        ]);
    };

    const eliminarTarea = (index) => {
        const nuevasTareas = [...tareas];
        nuevasTareas.splice(index, 1);
        setTareas(nuevasTareas);
    };

    const editarTarea = (index, nuevoTexto) => {
        const nuevasTareas = [...tareas];
        nuevasTareas[index].texto = nuevoTexto;
        setTareas(nuevasTareas);
    };

    const toggleCompletada = (index) => {
        const nuevasTareas = [...tareas];
        nuevasTareas[index].completada = !nuevasTareas[index].completada;
        setTareas(nuevasTareas);
    };

    const filtrarTareas = (nuevoFiltro) => {
        setFiltro(nuevoFiltro);
    };

    // NUEVA FUNCIÓN: Alternar el orden
    const toggleOrden = () => {
        setOrden(orden === 'asc' ? 'desc' : 'asc');
    };

    // 1. Filtrado de tareas
    let tareasFiltradas = tareas;
    if (filtro === "Pendientes") {
        tareasFiltradas = tareas.filter((tarea) => !tarea.completada);
    } else if (filtro === "Completadas") {
        tareasFiltradas = tareas.filter((tarea) => tarea.completada);
    }

    // 2. Ordenación de tareas (se hace después del filtrado)
    const tareasOrdenadas = [...tareasFiltradas].sort((a, b) => {
        const fechaA = a.fechaCreacion.getTime();
        const fechaB = b.fechaCreacion.getTime();
        
        if (orden === 'asc') {
            return fechaA - fechaB; 
        } else {
            return fechaB - fechaA; 
        }
    });

    return (
        <div className="App">
            <h1>Lista de Tareas</h1>
            <TareaForm agregarTarea={agregarTarea} />
            
            <div className="controls-container">
                <Filtros filtrarTareas={filtrarTareas} />
                <button 
                    onClick={toggleOrden} 
                    className="sort-button"
                >
                    {/* Muestra el estado actual de la ordenación */}
                    Ordenar por Fecha: {orden === 'desc' ? 'Más Nuevas (↓)' : 'Más Antiguas (↑)'}
                </button>
            </div>

            <ListaTareas
                tareas={tareasOrdenadas} // Se pasa el array ORDENADO
                eliminarTarea={eliminarTarea}
                editarTarea={editarTarea}
                toggleCompletada={toggleCompletada}
            />
        </div>
    );
}

export default App;