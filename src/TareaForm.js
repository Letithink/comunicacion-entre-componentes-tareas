import React, { useState } from 'react';

function TareaForm({ agregarTarea }) {
    const [texto, setTexto] = useState("");
    const [error, setError] = useState("");
    const MAX_LENGTH = 20;

    const handleSubmit = (e) => {
        e.preventDefault();
        setError(null);

        if (texto.trim() === "") {
            setError("La tarea no puede estar vacía.");
            return;
        }

        if (texto.length > MAX_LENGTH) {
            setError(`La tarea es demasiado larga (máximo ${MAX_LENGTH} caracteres).`);
            return;
        }

        agregarTarea(texto);
        setTexto("");
    };

    const handleInputChange = (e) => {
        const value = e.target.value;
        setTexto(value);

        if (value.length > MAX_LENGTH) {
            setError(`Máximo ${MAX_LENGTH} caracteres.`);
        } else {
            setError(null);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="tarea-form-container">
                <input
                    type="text"
                    placeholder="Añadir tarea..."
                    value={texto}
                    onChange={handleInputChange}
                />
                <button type="submit">Agregar Tarea</button>
            </div>
            {error && <p className="error-message">{error}</p>}
        </form>
    );
}

export default TareaForm;
