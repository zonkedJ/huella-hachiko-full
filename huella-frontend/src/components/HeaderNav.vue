<template>
    <header class="header-nav">
        <div class="header-logo">
            <h1 class="logo-text">Huella Hachiko</h1>
        </div>
        
        <nav class="header-menu">
            <RouterLink to="/dashboard" class="nav-button"> 
                Dashboard
            </RouterLink>
            
            <RouterLink to="/" class="nav-button">
                Animales (Lista)
            </RouterLink>

            <RouterLink to="/crear" class="nav-button nav-button-primary">
                Registrar Nuevo
            </RouterLink>
        </nav>
    </header>
</template>

<script setup>
import { RouterLink } from 'vue-router';
</script>

<style scoped>
/* =========================================================
   ESTILOS HEADER TIPO DASHBOARD (CSS Puro)
   ========================================================= */

/* Usamos las variables definidas en App.vue */
.header-nav {
    background-color: var(--color-dark-blue); /* #1a2538 */
    color: white;
    padding: 10px 40px;
    display: flex;
    justify-content: space-between; 
    align-items: center;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.4);
    position: fixed; 
    top: 0;
    left: 0;
    width: 100%;
    z-index: 100;
}

.header-logo .logo-text {
    font-size: 1.8rem;
    font-weight: 700;
    color: var(--color-secondary-yellow); /* #f7b731 */
    margin: 0;
}

.header-menu {
    display: flex;
    gap: 15px; 
}

.nav-button {
    text-decoration: none;
    padding: 8px 15px;
    border-radius: 5px;
    font-weight: 600;
    transition: background-color 0.2s, color 0.2s;
    
    background-color: #57606f; 
    color: #ecf0f1;
}

.nav-button:hover {
    background-color: #7f8c8d;
}

/* Estado Activo para los enlaces (clases de Vue Router) */
.router-link-active, .router-link-exact-active {
    background-color: var(--color-primary-blue) !important; /* #3498db */
    color: white !important;
}

/* Botón Principal (Registrar Nuevo) */
.nav-button-primary {
    background-color: var(--color-secondary-yellow); /* #f7b731 */
    color: var(--color-dark-blue); /* #1a2538 */
}

.nav-button-primary:hover {
    background-color: #ffa500;
}
</style>