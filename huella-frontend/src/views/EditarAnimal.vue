<template>
    <div class="view-layout">
        <h2 class="page-title">✏️ Editar Animal: {{ animal.nombre }}</h2>

        <div v-if="isLoading" class="loading-message">
            Cargando datos del animal...
        </div>

        <div v-else-if="error" class="error-message">
            Error al cargar el animal: {{ error }}
        </div>

        <form v-else class="animal-form" @submit.prevent="submitForm">
            <div class="form-group">
                <label for="nombre">Nombre:</label>
                <input type="text" id="nombre" v-model="animal.nombre" required>
            </div>
            
            <div class="form-group">
                <label for="especie">Especie:</label>
                <select id="especie" v-model="animal.especie" required>
                    <option value="Perro">Perro</option>
                    <option value="Gato">Gato</option>
                    <option value="Otro">Otro</option>
                </select>
            </div>

            <div class="form-group">
                <label for="raza">Raza:</label>
                <input type="text" id="raza" v-model="animal.raza" required>
            </div>

            <div class="form-group">
                <label for="edad_meses">Edad (meses):</label>
                <input type="number" id="edad_meses" v-model.number="animal.edad_meses" required min="0">
            </div>

            <div class="form-group">
                <label for="peso_kg">Peso (kg):</label>
                <input type="number" id="peso_kg" v-model.number="animal.peso_kg" required min="0" step="0.1">
            </div>

            <div class="form-group">
                <label for="estado">Estado:</label>
                <select id="estado" v-model="animal.estado" required>
                    <option value="Disponible">Disponible</option>
                    <option value="Adoptado">Adoptado</option>
                    <option value="En Trámite">En Trámite</option>
                </select>
            </div>

            <div class="form-group checkbox-group">
                <input type="checkbox" id="esterilizado" v-model="animal.esterilizado">
                <label for="esterilizado">Esterilizado</label>
            </div>

            <div class="form-group">
                <label for="descripcion">Descripción:</label>
                <textarea id="descripcion" v-model="animal.descripcion" rows="4"></textarea>
            </div>

            <div class="form-group">
                <label for="foto">Foto Actual:</label>
                <img v-if="animal.foto_url" :src="animal.foto_url" class="current-photo" alt="Foto actual del animal">
                <input type="file" id="foto" @change="handleFileUpload">
                <small class="photo-hint">Selecciona un archivo si quieres cambiar la foto.</small>
            </div>

            <button type="submit" :disabled="isSubmitting" class="submit-button">
                {{ isSubmitting ? 'Guardando...' : 'Guardar Cambios' }}
            </button>
            <button type="button" @click="router.push({ name: 'Animales' })" class="cancel-button">
                Cancelar y Volver
            </button>
        </form>

        <div v-if="successMessage" class="success-message">{{ successMessage }}</div>
        <div v-if="updateError" class="error-message">{{ updateError }}</div>

    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const animalId = route.params.id;

// Definición inicial de datos
const animal = ref({
    nombre: '', especie: 'Perro', raza: '', edad_meses: 0, peso_kg: 0,
    esterilizado: false, descripcion: '', estado: 'Disponible', foto_url: ''
});

const isLoading = ref(true);
const error = ref(null);
const isSubmitting = ref(false);
const successMessage = ref('');
const updateError = ref(null);
const newPhotoFile = ref(null);

// Maneja la selección del archivo
const handleFileUpload = (event) => {
    newPhotoFile.value = event.target.files[0];
};

// 1. Cargar los datos del animal
const fetchAnimal = async () => {
    isLoading.value = true;
    error.value = null;
    try {
        const response = await fetch(`http://localhost:3000/api/animales/${animalId}`);
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        const data = await response.json();
        // Asignar los datos recibidos al objeto reactivo 'animal'
        animal.value = { 
            ...data.animal,
            // Convertir esterilizado (que puede venir como 't' o 'f' de PostgreSQL) a booleano
            esterilizado: data.animal.esterilizado === true || data.animal.esterilizado === 't' 
        };
    } catch (err) {
        console.error("Fallo al cargar animal:", err);
        error.value = err.message;
    } finally {
        isLoading.value = false;
    }
};

// 2. Enviar el formulario de actualización
const submitForm = async () => {
    isSubmitting.value = true;
    successMessage.value = '';
    updateError.value = null;

    try {
        // Crear un objeto FormData para manejar archivos y datos del formulario
        const formData = new FormData();
        
        // Agregar todos los campos de texto/número/select
        for (const key in animal.value) {
            // Excluimos id_animal ya que está en la URL
            if (key !== 'id_animal' && key !== 'foto_url' && animal.value[key] !== null) {
                formData.append(key, animal.value[key]);
            }
        }
        
        // Agregar la foto actual (por si no se sube una nueva)
        formData.append('foto_url_existente', animal.value.foto_url); 

        // Agregar la nueva foto si se seleccionó una
        if (newPhotoFile.value) {
            formData.append('foto', newPhotoFile.value);
        }

        const response = await fetch(`http://localhost:3000/api/animales/${animalId}`, {
            method: 'PUT',
            // NO establecemos Content-Type, FormData lo hace automáticamente (multipart/form-data)
            body: formData,
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `Error HTTP: ${response.status}`);
        }

        successMessage.value = '¡Animal actualizado con éxito!';
        
        // Recargar el animal para reflejar los cambios, especialmente si se actualizó la foto
        await fetchAnimal();

    } catch (err) {
        console.error("Fallo al actualizar animal:", err);
        updateError.value = err.message;
    } finally {
        isSubmitting.value = false;
        newPhotoFile.value = null; // Limpiar el archivo subido después del intento
    }
};


onMounted(fetchAnimal);
</script>

<style scoped>
/* =========================================================
   ESTILOS DE EDICIÓN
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

.animal-form {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px 40px;
    max-width: 800px;
    margin: 0 auto;
    padding: 30px;
    background-color: #2c3e50;
    border-radius: 8px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
}

.form-group {
    display: flex;
    flex-direction: column;
}

.form-group label {
    color: #ecf0f1;
    margin-bottom: 5px;
    font-weight: bold;
}

.form-group input[type="text"],
.form-group input[type="number"],
.form-group select,
.form-group textarea {
    padding: 10px;
    border-radius: 4px;
    border: 1px solid #4a637d;
    background-color: #34495e;
    color: #ecf0f1;
    font-size: 1rem;
    margin-top: 5px;
}

.form-group textarea {
    resize: vertical;
}

.checkbox-group {
    flex-direction: row;
    align-items: center;
    gap: 10px;
    padding-top: 15px;
}

.checkbox-group input[type="checkbox"] {
    width: 20px;
    height: 20px;
    cursor: pointer;
}

.checkbox-group label {
    margin: 0;
}

.current-photo {
    max-width: 100%;
    height: auto;
    max-height: 200px;
    object-fit: contain;
    margin-bottom: 10px;
    border-radius: 4px;
    border: 1px solid #4a637d;
}

.photo-hint {
    font-size: 0.8rem;
    color: #bdc3c7;
    margin-top: 5px;
}

.submit-button, .cancel-button {
    grid-column: span 2;
    padding: 12px;
    border: none;
    border-radius: 4px;
    font-size: 1.1rem;
    cursor: pointer;
    margin-top: 15px;
    transition: background-color 0.3s;
}

.submit-button {
    background-color: #f7b731;
    color: #1a2538;
}

.submit-button:hover:not(:disabled) {
    background-color: #e6a72e;
}

.submit-button:disabled {
    background-color: #95a5a6;
    cursor: not-allowed;
}

.cancel-button {
    background-color: #e74c3c;
    color: white;
}

.cancel-button:hover {
    background-color: #c0392b;
}

/* Mensajes de estado */
.loading-message, .error-message, .success-message {
    text-align: center;
    padding: 15px;
    border-radius: 8px;
    font-weight: bold;
    margin: 20px auto;
    max-width: 600px;
    color: white;
}

.error-message {
    background-color: #e74c3c;
}

.success-message {
    background-color: #27ae60;
}
</style>