<script setup>
import { useUserStore } from '../stores/user.js'
import { defineProps } from 'vue'

const props = defineProps({
  products: { type: Array, default: () => [] }
})

// Instanciamos store de usuario
const userStore = useUserStore()

const emit = defineEmits(['agregar', 'verTodos'])

const formatPrice = (precio) =>
  new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', minimumFractionDigits: 0 }).format(precio)

const getStockStatus = (stock) => stock > 0 ? 'Disponible' : 'Agotado'
const getStockClass = (stock) => stock > 0 ? 'text-success' : 'text-danger'
const isOutOfStock = (stock) => stock === 0

const agregarAlCarrito = (producto) => emit('agregar', producto)
</script>

<template>
  <div class="container text-center my-5 bg-light p-2" id="Productos">
    <h2>Productos destacados</h2>
    <p>Descubre nuestra amplia gama de productos tecnológicos.</p>

    <section class="container my-5">
      <div class="row row-cols-1 row-cols-md-3 g-4">
        <div v-for="product in props.products" :key="product.id" class="col d-flex">
          <div class="card h-100 shadow-sm w-100">
            <img :src="product.urlImagen" :alt="product.nombre" class="card-img-top" />
            <div class="card-body d-flex flex-column justify-content-between">
              <div>
                <h5 class="card-title">{{ product.nombre }}</h5>
                <p class="card-text"><strong>Categoria:</strong> {{ product.categoria }}</p>
                <p class="card-text">{{ product.descripcion }}</p>
                <p class="card-text"><strong>Precio:</strong> {{ formatPrice(product.precio) }}</p>
                <p :class="['card-text', getStockClass(product.stock)]">{{ getStockStatus(product.stock) }}</p>
              </div>

              <!-- Código y stock visible solo si el usuario está logueado -->
              <div v-if="userStore.isAuthenticated" class="d-flex justify-content-between small mt-2">
                <span><strong>Código:</strong> {{ product.id }}</span>
                <span><strong>Stock:</strong> {{ product.stock }}</span>
              </div>

              <button class="btn btn-primary mt-3 w-100"
                      :disabled="isOutOfStock(product.stock)"
                      @click="agregarAlCarrito(product)">
                {{ isOutOfStock(product.stock) ? 'Agotado' : 'Agregar al carrito' }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="text-center my-4">
        <button class="btn btn-primary" @click="$emit('verTodos')">Ver todos los productos</button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.card img {
  max-height: 150px;
  object-fit: contain;
}
</style>