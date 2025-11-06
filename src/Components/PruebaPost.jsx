import React, { useState } from 'react';

function PruebaPost() {
    const [message, setMessage] = useState('');
    const [estado, setEstado] = useState('');
    
    const handlePostRequest = () => {
        const urlApi = 'https://apisoccermanager.sergiopg.dev/prueba';  // Reemplaza por la URL correcta

        const requestData = {
            num1: document.getElementById('num1').value,
            num2: document.getElementById('num2').value,
            operacion: document.getElementById('operacion').value,
        };

        fetch(urlApi, {
            method: 'POST',  // Usamos POST
            headers: {
                'Content-Type': 'application/json',  // Indicamos que los datos son JSON
            },
            body: JSON.stringify(requestData),  // Convertimos los datos a JSON
        })
        .then(response => response.json())  // Esperamos la respuesta en formato JSON
        .then(data => {
            setMessage(data.message);  // Establecemos el mensaje en el estado
            setEstado(data.result);    // Establecemos el estado en el estado
        })
        .catch(error => {
            console.error('Error fetching data:', error);  // Manejo de errores
        });
    };

    return (
        <div>
            <input id="num1" type="number"></input>
            <input id="num2" type="number"></input>
            <select id="operacion">
                <option>Suma</option>
                <option>Resta</option>
                <option>Multiplicacion</option>
                <option>Division</option>
            </select>

            <button onClick={handlePostRequest}>Sumar números</button>
            <h1>{message ? message : 'Introduzca números para sumarse'}</h1>
            <h2>{estado ? estado : 'Esperando Operación'}</h2>
            
        </div>
    );
}

export default PruebaPost;
