<template>
    <div class="sidebar">
        <div class="sidebar-header">
            <h4 class="logo-text">Huella Hachiko</h4>
        </div>
        
        <nav class="sidebar-nav">
            
            <RouterLink to="/" class="nav-link" exact> 
                Dashboard
            </RouterLink>
            
            <RouterLink to="/" class="nav-link">
                Animales (Lista)
            </RouterLink>

            <RouterLink to="/crear" class="nav-link">
                Registrar Nuevo
            </RouterLink>

            <hr class="nav-divider" />

            <RouterLink to="#" class="nav-link disabled-link">
                Solicitantes
            </RouterLink>

            <RouterLink to="#" class="nav-link disabled-link">
                Configuración
            </RouterLink>
        </nav>
    </div>
</template>

<script setup>
import { RouterLink } from 'vue-router';
</script>

<style scoped>
/* =========================================================
   Estilos de la Barra Lateral (Puros CSS, SIN Bootstrap)
   ========================================================= */

.sidebar {
    height: 100vh;
    width: 250px; 
    position: fixed;
    top: 0;
    left: 0;
    z-index: 1000;
    
    /* Fondo oscuro de la referencia AdoptConnect/Farmacia */
    background-color: #1a2538; 
    color: #ecf0f1;
    padding: 20px 0;
    box-shadow: 2px 0 5px rgba(0, 0, 0, 0.5);
}

.sidebar-header {
    padding: 10px 20px 30px 20px;
    /* Color de contraste vibrante para el logo */
    color: #f7b731; 
    font-weight: 700;
    font-size: 1.4rem;
    text-transform: uppercase;
}

.sidebar-nav {
    display: flex;
    flex-direction: column;
}

.nav-link {
    display: block;
    padding: 12px 20px;
    color: #bdc3c7; /* Color de enlace inactivo */
    text-decoration: none;
    transition: background-color 0.2s, color 0.2s, border-left 0.2s;
    font-weight: 500;
    border-left: 5px solid transparent; 
}

.nav-link:hover {
    background-color: #2b2f3a; 
    color: #ecf0f1;
}

/* Estado Activo: La clase activa de Vue Router */
.router-link-active, .router-link-exact-active {
    background-color: #3498db !important; /* Azul de selección vibrante */
    color: white !important;
    border-left: 5px solid #f7b731; /* Línea de contraste para destacar */
    font-weight: 700;
}

.nav-divider {
    border: none;
    border-top: 1px solid #34495e;
    margin: 15px 20px;
}

.disabled-link {
    opacity: 0.5;
    cursor: not-allowed;
}
</style>