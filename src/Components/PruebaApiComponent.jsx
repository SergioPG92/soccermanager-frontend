import React, { useState, useEffect } from 'react';

function PruebaApiComponent() {
    const [message, setMessage] = useState('');
    const [estado, setEstado] = useState('');

    useEffect(() => {
        const urlApi = 'https://apisoccermanager.sergiopg.dev/saludo';

        fetch(urlApi)
            .then(response => response.json())
            .then(data => {
                setMessage(data.message);  // Establece el mensaje en el estado
                setEstado(data.status);    // Establece el estado en el estado
            })
            .catch(error => {
                console.error('Error fetching data:', error); // Manejo de errores
            });
    });  // El array vacío asegura que esto solo se ejecute una vez al montar el componente

    return (
        <div>
            <h1>{message ? message : 'Cargando...'}</h1>
            <h2>{estado ? estado : 'Aun no..'}</h2>
        </div>
    );
}

export default PruebaApiComponent;
