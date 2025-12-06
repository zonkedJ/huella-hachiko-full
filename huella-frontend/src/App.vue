<template>
    <header>
        <div class="logo">Huella Hachiko</div>
        
        <div class="nav-wrapper">
            <nav>
                <router-link :to="{ name: 'Dashboard' }">Dashboard</router-link> 
                <router-link :to="{ name: 'Animales' }">Lista</router-link> 
                <router-link :to="{ name: 'CrearAnimal' }">Crear</router-link>
            </nav>
        </div>
    </header>

    <main>
        <RouterView /> 
    </main>
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<style scoped>
/* =========================================================
   SOLUCIÓN FLEXBOX ESTÁNDAR (El código que debe funcionar)
   ========================================================= */

/* Reset global */
:global(body), :global(#app) {
    margin: 0 !important;
    padding: 0 !important;
    font-family: Arial, sans-serif;
    min-height: 100vh;
    display: flex !important;
    flex-direction: column !important; 
    background-color: #1a2538; /* Ponemos el fondo aquí también */
}

header {
    background-color: #0b131e;
    color: white;
    
    /* 🚨 CLAVE: Restablecemos un padding estándar */
    padding: 15px 30px; 
    
    /* Quitamos position: fixed y width: 100vw para evitar que se desborde */
    width: 100%; /* El header debe tomar el 100% del ancho del contenedor */
    
    /* Flexbox para separar logo y nav */
    display: flex !important; 
    justify-content: space-between !important;
    align-items: center !important; 
    
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
    box-sizing: border-box; 
    flex-shrink: 0 !important;
}

.logo {
    font-size: 1.8rem;
    font-weight: bold;
    color: #f7b731; 
    margin: 0; /* Sin márgenes forzados */
    white-space: nowrap; 
}

/* Wrapper y NAV para alinear los botones */
.nav-wrapper {
    display: flex !important;
    align-items: center !important; 
    margin: 0; /* Sin márgenes forzados */
    padding: 0; 
}

nav {
    display: flex !important;
    gap: 15px; /* Espacio estándar */
    align-items: center !important; 
    margin: 0; 
    padding: 0; 
}

nav a {
    text-decoration: none;
    color: #ecf0f1;
    font-weight: 500;
    transition: color 0.3s ease, background-color 0.3s ease;
    padding: 8px 15px; /* Padding estándar */
    border-radius: 6px;
    white-space: nowrap; 
    display: inline-block; 
}

nav a:hover {
    color: #f7b731; 
    background-color: #1a2538;
}

nav a.router-link-exact-active {
    color: #f7b731;
    background-color: #1a2538;
    font-weight: bold;
}

/* Contenido principal */
main {
    flex-grow: 1 !important; 
    padding: 20px; /* Quitamos el padding superior forzado */
}
</style>