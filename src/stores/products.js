import { defineStore } from 'pinia'

export const useProductsStore = defineStore('products', {
  state: () => ({
    productos: [],
    search: '',
    category: 'todos',
    minPrice: 0,
    maxPrice: 999999,
  }),

  getters: {
    productosFiltrados: (state) => {
      return state.productos
        .filter(p =>
          p.nombre.toLowerCase().includes(state.search.toLowerCase())
        )
        .filter(p =>
          state.category === 'todos' ? true : p.categoria === state.category
        )
        .filter(p =>
          p.precio >= state.minPrice && p.precio <= state.maxPrice
        )
    },
    totalProductos: (state) => state.productos.length,
    filteredCount: (state) => state.productosFiltrados.length,
    getById: (state) => (id) => state.productos.find(p => p.id === id),
  },

  actions: {
    // ⭕️ Cargar productos desde JSON en /public/data/
    async loadProducts() {
      try {
        const res = await fetch('/data/products.json')
        const data = await res.json()
        this.productos = data.productos
      } catch (error) {
        console.error('Error al cargar productos:', error)
      }
    },

    verTodos() {
      this.search = ''
      this.category = 'todos'
      this.minPrice = 0
      this.maxPrice = 999999
    }
  }
})