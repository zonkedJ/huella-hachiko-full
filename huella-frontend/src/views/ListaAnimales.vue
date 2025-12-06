<template>
    <div class="view-layout">
        <h2 class="page-title">🐶 Lista de Animales Disponibles</h2>

        <div class="filter-controls">
            <div class="search-input-group">
                <label for="nombre-busqueda">Buscar por Nombre:</label>
                <input 
                    type="text" 
                    id="nombre-busqueda" 
                    v-model="nombreBusqueda" 
                    @change="fetchAnimales" 
                    placeholder="Escribe el nombre del animal"
                >
            </div>
            
            <div class="filter-dropdown-group">
                <label for="estado-filtro">Filtrar por Estado:</label>
                <select id="estado-filtro" v-model="estadoFiltro" @change="fetchAnimales">
                    <option value="">Todos (Disponibles, Adoptados, etc.)</option>
                    <option value="Disponible">Disponible</option>
                    <option value="Adoptado">Adoptado</option>
                    <option value="En Trámite">En Trámite</option>
                </select>
            </div>
        </div>
        <div v-if="error" class="error-message">
            Error de Conexión. Revisa que el backend esté encendido (http://localhost:3000).
        </div>

        <div v-else-if="isLoading" class="loading-message">
            Cargando animales...
        </div>

        <div v-else-if="animales.length" class="animal-list-grid">
            <CardAnimal 
                v-for="animal in animales" 
                :key="animal.id_animal" 
                :animal="animal"
                @edit="navigateToEdit"
                @delete="deleteAnimal"
            />
        </div>

        <div v-else class="no-animals">
            <p>No se encontraron animales con los criterios seleccionados.</p>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import CardAnimal from '../components/CardAnimal.vue';

const router = useRouter();

const animales = ref([]);
const isLoading = ref(true);
const error = ref(null);
const estadoFiltro = ref(''); 
const nombreBusqueda = ref(''); 

// Función para obtener los datos de la API (con filtros y búsqueda)
const fetchAnimales = async () => {
    isLoading.value = true;
    error.value = null;

    let url = 'http://localhost:3000/api/animales';
    const params = [];

    // Añadir estado si está seleccionado
    if (estadoFiltro.value) {
        params.push(`estado=${estadoFiltro.value}`);
    }

    // Añadir búsqueda por nombre si existe
    if (nombreBusqueda.value) {
        params.push(`nombre=${encodeURIComponent(nombreBusqueda.value)}`);
    }

    // Unir todos los parámetros
    if (params.length > 0) {
        url += '?' + params.join('&');
    }
    
    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        const data = await response.json();
        
        // El Backend ya está corregido para PostgreSQL y devuelve el array en data.animales
        animales.value = data.animales || []; 
        
    } catch (err) {
        console.error("Fallo al obtener animales:", err);
        error.value = err.message; 
    } finally {
        isLoading.value = false;
    }
};

// 🚨 FUNCIÓN DE NAVEGACIÓN CORREGIDA 🚨
const navigateToEdit = (id) => {
    console.log(`Navegando a editar animal con ID: ${id}`);
    router.push({ name: 'EditarAnimal', params: { id: id } });
};


const deleteAnimal = async (id) => {
    if (confirm(`¿Estás seguro de que quieres eliminar el animal con ID ${id}?`)) {
        try {
            const response = await fetch(`http://localhost:3000/api/animales/${id}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                alert('Animal eliminado con éxito.');
                fetchAnimales();
            } else {
                const errorData = await response.json();
                alert(`Error al eliminar: ${errorData.error}`);
            }
        } catch (error) {
            alert('Error de conexión al intentar eliminar.');
            console.error('Error al eliminar:', error);
        }
    }
};

onMounted(fetchAnimales);
</script>

<style scoped>
/* =========================================================
   ESTILOS GENERALES
   ========================================================= */
.view-layout {
    padding: 20px;
    background-color: #1a2538; 
    min-height: 100vh;
}

.page-title {
    color: #f7b731;
    font-weight: 700;
    text-align: center;
    margin-bottom: 40px;
    font-size: 2.2rem;
}

/* ESTILOS AÑADIDOS PARA CONTROLES DE FILTRO */
.filter-controls {
    display: flex;
    justify-content: space-between; 
    align-items: center;
    max-width: 1200px;
    margin: 0 auto 30px auto;
    padding: 0 20px;
    gap: 30px; 
}

.filter-controls label {
    font-size: 1.1rem;
    color: #ecf0f1;
    margin-right: 10px;
}

.search-input-group input,
.filter-dropdown-group select {
    padding: 8px 12px;
    border-radius: 6px;
    border: 1px solid #4a637d;
    background-color: #2c3e50;
    color: #ecf0f1;
    font-size: 1rem;
    width: 250px; 
}
/* FIN ESTILOS DE CONTROL */

.error-message {
    background-color: #e74c3c;
    color: white;
    padding: 15px;
    border-radius: 8px;
    text-align: center;
    font-weight: bold;
    margin: 20px auto;
    max-width: 600px;
}

.loading-message, .no-animals {
    text-align: center;
    color: #ecf0f1;
    font-size: 1.5rem;
    padding-top: 50px;
}

.animal-list-grid {
    display: grid !important; 
    max-width: 1200px; 
    margin: 0 auto; 
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 30px; 
    padding: 0 20px;
}
</style>