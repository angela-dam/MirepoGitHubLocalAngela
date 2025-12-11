document.addEventListener('DOMContentLoaded', () => {
    const facts = [
        "Los gatos domésticos comparten el 95.6% de su composición genética con los tigres.",
        "Un gato puede saltar hasta seis veces su longitud corporal.",
        "El ronroneo de un gato no siempre indica que está feliz; a veces es una señal de estrés o dolor.",
        "Los gatos tienen una excelente visión nocturna, pero no pueden ver colores tan vívidamente como los humanos.",
        "Un grupo de gatos se conoce como 'clowder'.",
        "Los bigotes de un gato, o vibrisas, son tan sensibles que pueden detectar pequeños cambios en las corrientes de aire."
    ];

    const factButton = document.getElementById('factButton');
    const contentDiv = document.getElementById('content');

    factButton.addEventListener('click', () => {
        // Seleccionar un dato aleatorio de la lista
        const randomIndex = Math.floor(Math.random() * facts.length);
        const randomFact = facts[randomIndex];
        
        // Actualizar el contenido del div con el dato seleccionado
        contentDiv.textContent = randomFact;
    });
});