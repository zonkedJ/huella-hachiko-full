<template>
    <div class="view-layout">
        <h2 class="page-title">📊 Resumen General de Huella Hachiko</h2>

        <div v-if="error" class="error-message">
            Error al cargar estadísticas. Revisa que el backend esté encendido: {{ error }}
        </div>

        <div v-else-if="isLoading" class="loading-message">
            Cargando estadísticas...
        </div>

        <div v-else class="dashboard-grid">
            
            <div class="stat-card total">
                <span class="stat-icon">🐕‍🦺+🐈</span>
                <p class="stat-value">{{ stats.total_animales }}</p>
                <p class="stat-label">Total de Animales Registrados</p>
            </div>

            <div class="stat-card available">
                <span class="stat-icon">🏠</span>
                <p class="stat-value">{{ stats.disponibles }}</p>
                <p class="stat-label">En Adopción (Disponibles)</p>
            </div>

            <div class="stat-card adopted">
                <span class="stat-icon">❤️</span>
                <p class="stat-value">{{ stats.adoptados }}</p>
                <p class="stat-label">Adopciones Exitosas</p>
            </div>

            <div class="stat-card pending">
                <span class="stat-icon">📄</span>
                <p class="stat-value">{{ stats.en_tramite }}</p>
                <p class="stat-label">Solicitudes en Trámite</p>
            </div>

            <div class="stat-card species-dog">
                <span class="stat-icon">🐕</span>
                <p class="stat-value">{{ stats.perros }}</p>
                <p class="stat-label">Perros en el Sistema</p>
            </div>

            <div class="stat-card species-cat">
                <span class="stat-icon">🐈</span>
                <p class="stat-value">{{ stats.gatos }}</p>
                <p class="stat-label">Gatos en el Sistema</p>
            </div>

        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const stats = ref({
    total_animales: 0,
    adoptados: 0,
    en_tramite: 0,
    disponibles: 0,
    perros: 0,
    gatos: 0,
});
const isLoading = ref(true);
const error = ref(null);

const fetchStats = async () => {
    isLoading.value = true;
    error.value = null;
    try {
        // Llamada a la nueva ruta /stats
        const response = await fetch('http://localhost:3000/api/animales/stats');

        if (!response.ok) {
            // Manejamos errores HTTP, como 500 del servidor
            const errorText = await response.text();
            throw new Error(`Error HTTP ${response.status}: ${errorText.substring(0, 50)}...`);
        }

        const data = await response.json();
        stats.value = data;
        
    } catch (err) {
        console.error("Fallo al obtener estadísticas:", err);
        error.value = err.message; 
    } finally {
        isLoading.value = false;
    }
};

onMounted(fetchStats);
</script>

<style scoped>
/* =========================================================
   ESTILOS DASHBOARD
   ========================================================= */
.view-layout {
    padding: 40px 20px;
    background-color: #1a2538; 
    min-height: 100vh;
}

.page-title {
    color: #f7b731;
    font-weight: 700;
    text-align: center;
    margin-bottom: 50px;
    font-size: 2.5rem;
}

.dashboard-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 30px;
    max-width: 1400px;
    margin: 0 auto;
}

.stat-card {
    background-color: #2c3e50;
    border-radius: 12px;
    padding: 25px;
    text-align: center;
    box-shadow: 0 6px 15px rgba(0, 0, 0, 0.2);
    transition: transform 0.3s, box-shadow 0.3s;
}

.stat-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
}

.stat-icon {
    font-size: 3rem;
    display: block;
    margin-bottom: 10px;
}

.stat-value {
    font-size: 3.5rem;
    font-weight: bold;
    color: white;
    margin: 5px 0;
}

.stat-label {
    font-size: 1.1rem;
    color: #bdc3c7;
    margin-top: 10px;
}

/* Colores temáticos */
.total { border-bottom: 5px solid #f7b731; } 
.available { border-bottom: 5px solid #2ecc71; } 
.adopted { border-bottom: 5px solid #e74c3c; } 
.pending { border-bottom: 5px solid #3498db; } 
.species-dog { border-bottom: 5px solid #9b59b6; } 
.species-cat { border-bottom: 5px solid #1abc9c; } 

.loading-message, .error-message {
    text-align: center;
    padding: 15px;
    border-radius: 8px;
    font-weight: bold;
    margin: 20px auto;
    max-width: 600px;
    color: white;
    background-color: #e74c3c;
}
</style>