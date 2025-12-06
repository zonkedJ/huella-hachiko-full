<template>
    <div class="card-animal">
        <div class="card-header">
            <img :src="animal.foto_url || defaultImage" :alt="animal.nombre" class="animal-photo">
        </div>
        <div class="card-body">
            <h3 class="animal-name">{{ animal.nombre }}</h3>
            <p class="animal-status" :class="statusClass">
                {{ animal.estado }}
            </p>
            <p><strong>Raza:</strong> {{ animal.raza }}</p>
            <p><strong>Edad:</strong> {{ animal.edad_meses }} meses</p>
            <p><strong>Peso:</strong> {{ animal.peso_kg }} kg</p>
        </div>
        <div class="card-footer">
            <button @click="$emit('edit', animal.id_animal)" class="btn-edit">
                Editar
            </button>
            <button @click="$emit('delete', animal.id_animal)" class="btn-delete">
                Eliminar
            </button>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
    animal: {
        type: Object,
        required: true
    }
});

// Imagen de fallback si no hay URL (Asegúrate de tener esta imagen en tu carpeta uploads del Backend)
const defaultImage = "http://localhost:3000/uploads/default-pet.jpg"; 

// Clase CSS dinámica basada en el estado
const statusClass = computed(() => {
    switch (props.animal.estado) {
        case 'Adoptado': return 'status-adopted';
        case 'Disponible': return 'status-available';
        case 'En Trámite': return 'status-pending';
        default: return '';
    }
});
</script>

<style scoped>
/* =========================================================
   ESTILOS CARD ANIMAL
   ========================================================= */
.card-animal {
    background-color: #34495e; 
    border-radius: 12px;
    overflow: hidden; /* Importante para que la imagen no se salga del borde */
    box-shadow: 0 6px 15px rgba(0, 0, 0, 0.5);
    transition: transform 0.2s, box-shadow 0.2s;
    /* Para asegurar que todas las tarjetas tengan la misma altura si la descripción varía */
    display: flex; 
    flex-direction: column;
}

.card-animal:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.6);
}

.card-header {
    /* Esto asegura que la imagen ocupe todo el ancho */
    flex-shrink: 0; 
}

.animal-photo {
    width: 100%;
    height: 200px; /* Altura fija para todas las imágenes */
    object-fit: cover; /* Ajusta la imagen para cubrir el área sin distorsionarla */
    display: block;
}

.card-body {
    padding: 15px;
    color: #ecf0f1;
    /* Esto hace que el cuerpo ocupe el espacio flexible restante */
    flex-grow: 1; 
}

.animal-name {
    color: #f7b731;
    margin-top: 0;
    margin-bottom: 5px;
    font-size: 1.5rem;
}

.animal-status {
    font-weight: bold;
    padding: 4px 8px;
    border-radius: 4px;
    display: inline-block;
    margin-bottom: 10px;
}

/* Clases dinámicas para estado */
.status-available { background-color: #2ecc71; color: white; } 
.status-pending { background-color: #f39c12; color: #34495e; }
.status-adopted { background-color: #e74c3c; color: white; }

.card-footer {
    padding: 15px;
    display: flex;
    justify-content: space-between;
    border-top: 1px solid #4a637d;
    margin-top: auto; /* Empuja el footer hacia abajo */
}

.btn-edit, .btn-delete {
    padding: 8px 12px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-weight: bold;
    transition: background-color 0.2s;
}

.btn-edit {
    background-color: #3498db; 
    color: white;
}

.btn-delete {
    background-color: #95a5a6; 
    color: #34495e;
}

.btn-edit:hover { background-color: #2980b9; }
.btn-delete:hover { background-color: #7f8c8d; }
</style>