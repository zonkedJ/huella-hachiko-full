import { createRouter, createWebHistory } from 'vue-router';
import ListaAnimales from '../views/ListaAnimales.vue';
import CrearAnimal from '../views/CrearAnimal.vue';
import EditarAnimal from '../views/EditarAnimal.vue'; 
import Dashboard from '../views/Dashboard.vue'; 

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Dashboard', // <-- La ruta principal / ahora es el Dashboard
      component: Dashboard 
    },
    {
      path: '/animales',
      name: 'Animales', // <-- La lista de animales está en /animales
      component: ListaAnimales
    },
    {
      path: '/crear',
      name: 'CrearAnimal',
      component: CrearAnimal
    },
    {
      path: '/editar/:id', 
      name: 'EditarAnimal',
      component: EditarAnimal
    }
  ]
});

export default router;