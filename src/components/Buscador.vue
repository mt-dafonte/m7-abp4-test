<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  productos: {
    type: Array,
    default: () => [] // ⭕️ Evita undefined
  }
})

const busqueda = ref("")

const formatPrice = (precio) =>
  new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', minimumFractionDigits: 0 }).format(precio)

const productosFiltrados = computed(() =>
  props.productos.filter(p =>
    p.nombre.toLowerCase().includes(busqueda.value.toLowerCase())
  )
)

const totalProductos = computed(() => props.productos.length)

const stockTotal = computed(() =>
  props.productos.reduce((acc, p) => acc + (p.stock || 0), 0)
)
</script>

<template>
  <div class="container mt-4" v-if="productos.length">
    <h2 class="text-center">Búsqueda de productos</h2>

    <div class="d-flex justify-content-center">
      <input type="text" v-model="busqueda" class="form-control w-50" placeholder="Buscar productos..." />
    </div>

    <div class="d-flex justify-content-center gap-5 my-2">
      <p><strong>Total de productos registrados:</strong> {{ totalProductos }}</p>
      <p><strong>Stock total:</strong> {{ stockTotal }}</p>
    </div>

    <section v-if="busqueda.length && productosFiltrados.length" class="d-flex flex-wrap gap-3 justify-content-center">
      <div v-for="(producto, index) in productosFiltrados" :key="index" class="card p-3 shadow-sm" style="width: 200px;">
        <img v-if="producto.urlImagen" :src="producto.urlImagen" :alt="producto.nombre" class="img-fluid mb-2"/>
        <h5 class="text-center">{{ producto.nombre }}</h5>
        <p class="text-center"><strong>Precio:</strong> {{ formatPrice(producto.precio) }}</p>
      </div>
    </section>

    <p v-else-if="busqueda.length" class="text-center mt-3">No se encontraron productos que coincidan con tu búsqueda.</p>
  </div>

  <p v-else class="text-center mt-3">Cargando productos...</p>
</template>

<style scoped>
.card img {
  max-height: 120px;
  object-fit: contain;
}
</style>