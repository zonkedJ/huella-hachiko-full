<template>
    <div class="form-container view-layout">
        <h2 class="page-title">➕ Registrar Nuevo Animal</h2>

        <form @submit.prevent="guardarAnimal" class="animal-form">
            <div class="form-grid">
                
                <div class="form-group">
                    <label for="nombre">Nombre</label>
                    <input type="text" id="nombre" v-model="animal.nombre" required>
                </div>
                <div class="form-group">
                    <label for="raza">Raza</label>
                    <input type="text" id="raza" v-model="animal.raza" required>
                </div>

                <div class="form-group">
                    <label for="edad_meses">Edad (meses)</label>
                    <input type="number" id="edad_meses" v-model.number="animal.edad_meses" required min="1">
                </div>
                <div class="form-group">
                    <label for="peso_kg">Peso (kg)</label>
                    <input type="number" id="peso_kg" v-model.number="animal.peso_kg" required step="0.1" min="0.1">
                </div>

                <div class="form-group checkbox-group">
                    <input type="checkbox" id="esterilizado" v-model="animal.esterilizado">
                    <label for="esterilizado">¿Está esterilizado?</label>
                </div>
                
                <div class="form-group">
                    <label for="foto">Subir Foto (desde PC)</label>
                    <input type="file" id="foto" @change="handleFileUpload" accept="image/*">
                </div>

                <div class="form-group full-width">
                    <label for="descripcion">Descripción</label>
                    <textarea id="descripcion" v-model="animal.descripcion" rows="4" required></textarea>
                </div>

            </div>

            <div class="form-actions full-width">
                <button type="submit" class="btn-submit" :disabled="isSubmitting">
                    {{ isSubmitting ? 'Guardando...' : 'Guardar Registro' }}
                </button>
            </div>
        </form>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const animal = ref({
    nombre: '',
    raza: '',
    edad_meses: null,
    peso_kg: null,
    esterilizado: false,
    descripcion: '',
    estado: 'Disponible' // Estado por defecto
});

const archivoFoto = ref(null); // Para guardar el objeto del archivo
const isSubmitting = ref(false); // Estado para evitar doble clic

// Función para capturar el archivo
const handleFileUpload = (event) => {
    // Tomamos el primer archivo seleccionado
    archivoFoto.value = event.target.files[0];
};

const guardarAnimal = async () => {
    isSubmitting.value = true;
    
    // 1. Crear FormData para enviar archivos y datos de texto juntos
    const formData = new FormData();

    // 2. Agregar el archivo (Nombre 'foto' debe coincidir con Multer en animales.js)
    if (archivoFoto.value) {
        formData.append('foto', archivoFoto.value);
    } 

    // 3. Agregar el resto de los campos de texto
    formData.append('nombre', animal.value.nombre);
    formData.append('raza', animal.value.raza);
    formData.append('edad_meses', animal.value.edad_meses);
    formData.append('peso_kg', animal.value.peso_kg);
    // Convertimos booleano a string ('true'/'false') porque FormData no maneja booleanos nativos
    formData.append('esterilizado', animal.value.esterilizado ? 'true' : 'false');
    formData.append('descripcion', animal.value.descripcion);

    try {
        const response = await fetch('http://localhost:3000/api/animales', {
            method: 'POST',
            // CRÍTICO: NO ponemos 'Content-Type', el navegador lo pone automáticamente como 'multipart/form-data'
            body: formData 
        });

        if (response.ok) {
            alert('¡Animal registrado con éxito y foto subida!');
            // Navegamos de vuelta a la lista
            router.push('/');
        } else {
            const errorData = await response.json();
            alert(`Error al guardar el animal: ${errorData.error}`);
        }
    } catch (error) {
        alert('Error de conexión o servidor al guardar el animal. Revisa tu consola.');
        console.error('Error:', error);
    } finally {
        isSubmitting.value = false;
    }
};
</script>

<style scoped>
/* =========================================================
   ESTILOS DEL FORMULARIO
   ========================================================= */

.view-layout { margin-top: 30px; }

.page-title {
    color: #f7b731; font-weight: 700;
    text-align: center; margin-bottom: 40px;
    font-size: 2rem;
}

.animal-form {
    max-width: 800px;
    margin: 0 auto;
    background-color: #34495e; 
    padding: 30px;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.4);
}

.form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
}

.full-width {
    grid-column: span 2;
}

.form-group {
    display: flex;
    flex-direction: column;
}

label {
    margin-bottom: 8px;
    font-weight: 600;
    color: #ecf0f1;
    font-size: 0.95rem;
}

input[type="text"], input[type="number"], input[type="file"], textarea {
    padding: 10px;
    border: 1px solid #4a637d;
    border-radius: 6px;
    background-color: #2c3e50;
    color: white;
    font-size: 1rem;
    transition: border-color 0.2s;
}

input:focus, textarea:focus {
    border-color: #3498db;
    outline: none;
}

/* Estilo para el checkbox */
.checkbox-group {
    flex-direction: row;
    align-items: center;
    gap: 10px;
    padding-top: 25px;
}

.checkbox-group label {
    margin-bottom: 0;
}

.form-actions {
    text-align: center;
    padding-top: 30px;
}

.btn-submit {
    background-color: #f7b731; 
    color: #1a2538;
    border: none;
    padding: 12px 30px;
    border-radius: 8px;
    font-weight: bold;
    cursor: pointer;
    font-size: 1.1rem;
    transition: background-color 0.2s;
}

.btn-submit:hover:not(:disabled) {
    background-color: #ffa500;
}
.btn-submit:disabled {
    background-color: #95a5a6; 
    cursor: not-allowed;
}
</style>