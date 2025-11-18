<script setup>
import { onMounted, ref } from 'vue'
import { useUserStore } from './stores/user.js'
import { useProductsStore } from './stores/products.js'
import { useCartStore } from './stores/cart.js'

// Componentes
import Header from './components/Header.vue'
import Carrusel from './components/Carrusel.vue'
import WelcomeTitle from './components/WelcomeTitle.vue'
import Buscador from './components/Buscador.vue'
import FeaturedProductsCard from './components/FeaturedProductsCard.vue'
import AboutUs from './components/AboutUs.vue'
import Contacto from './components/Contacto.vue'
import Footer from './components/Footer.vue'
import Whatsapp from './components/Whatsapp.vue'
import Cart from './components/Cart.vue'

// Instanciamos stores
const userStore = useUserStore()
const productsStore = useProductsStore()
const cartStore = useCartStore()

// Flag para saber si los productos ya cargaron
const productosCargados = ref(false)

onMounted(async () => {
  await productsStore.loadProducts() // await obligatorio
  productosCargados.value = true
})
</script>

<template>

  <Header 
    :contadorCarrito="cartStore.contadorCarrito" 
    :carrito="cartStore.carrito"
    :total="cartStore.totalCarrito"
    @eliminar="cartStore.eliminar"
    @vaciar="cartStore.vaciar"
    @comprar="cartStore.vaciar"
    @aumentar="cartStore.aumentar"
    @disminuir="cartStore.disminuir"
  />

  <!-- Secciones principales -->
  <Carrusel />
  <WelcomeTitle />

  <!-- Buscador y productos destacados solo si los productos ya cargaron -->
  <Buscador v-if="productosCargados" :productos="productsStore.productos" />  

  <FeaturedProductsCard 
    v-if="productosCargados"
    :products="productsStore.productos"  
    @agregar="cartStore.agregar"
    @verTodos="productsStore.verTodos"
  />

  <AboutUs />
  <Contacto />
  <Footer />
  <Whatsapp />
</template>