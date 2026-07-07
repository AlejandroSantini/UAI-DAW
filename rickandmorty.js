// rickandmorty.js - Lógica para obtener y filtrar personajes de Rick & Morty

document.addEventListener('DOMContentLoaded', () => {
  const btnGetAll = document.getElementById('btn-get-all');
  const filtersForm = document.getElementById('filters-form');
  const charactersContainer = document.getElementById('characters-container');
  const loadingContainer = document.getElementById('loading-container');
  const errorContainer = document.getElementById('error-container');

  const BASE_URL = 'https://rickandmortyapi.com/api/character';

  // Obtener todos los personajes al hacer click en el botón correspondiente
  btnGetAll.addEventListener('click', () => {
    fetchCharacters(BASE_URL);
  });

  // Enviar formulario con filtros
  filtersForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Obtener valores de los inputs
    const name = document.getElementById('filter-name').value.trim();
    const status = document.getElementById('filter-status').value.trim();
    const species = document.getElementById('filter-species').value.trim();
    const type = document.getElementById('filter-type').value.trim();
    const gender = document.getElementById('filter-gender').value.trim();

    // Armar los parámetros de la URL
    const params = new URLSearchParams();
    if (name) params.append('name', name);
    if (status) params.append('status', status);
    if (species) params.append('species', species);
    if (type) params.append('type', type);
    if (gender) params.append('gender', gender);

    const url = params.toString() ? `${BASE_URL}/?${params.toString()}` : BASE_URL;
    fetchCharacters(url);
  });

  // Función principal para hacer la consulta a la API
  async function fetchCharacters(url) {
    // Limpiar pantalla y mostrar cargando
    clearPrevious();
    loadingContainer.classList.remove('hidden');

    try {
      const response = await fetch(url);
      
      // Si la respuesta no es exitosa (por ejemplo, si da 404 porque no hay coincidencias)
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('No se encontraron personajes con los filtros especificados.');
        } else {
          throw new Error('Ocurrió un error al obtener los datos de la API.');
        }
      }

      const data = await response.json();
      loadingContainer.classList.add('hidden');
      
      renderCharacters(data.results);
    } catch (error) {
      loadingContainer.classList.add('hidden');
      showError(error.message);
    }
  }

  // Renderizar los personajes en el DOM
  function renderCharacters(characters) {
    charactersContainer.innerHTML = '';
    
    characters.forEach(character => {
      const cardHTML = `
        <div class="character-card">
          <img src="${character.image}" alt="${character.name}">
          <div class="card-info">
            <h4>${character.name}</h4>
            <p><strong>Estado:</strong> ${character.status}</p>
            <p><strong>Especie:</strong> ${character.species}</p>
            <p><strong>Tipo:</strong> ${character.type || 'No especificado'}</p>
            <p><strong>Género:</strong> ${character.gender}</p>
          </div>
        </div>
      `;
      charactersContainer.innerHTML += cardHTML;
    });
  }

  // Mostrar mensaje de error en pantalla
  function showError(message) {
    errorContainer.innerHTML = `
      <div class="error-card">
        <h4>Error en la búsqueda</h4>
        <p>${message}</p>
      </div>
    `;
    errorContainer.classList.remove('hidden');
  }

  // Limpiar resultados anteriores
  function clearPrevious() {
    charactersContainer.innerHTML = '';
    errorContainer.innerHTML = '';
    errorContainer.classList.add('hidden');
  }
});
