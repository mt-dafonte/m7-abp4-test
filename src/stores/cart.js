import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const carrito = ref([])

  function init() {
    const saved = localStorage.getItem('carrito')
    if (saved) {
      try {
        carrito.value = JSON.parse(saved)
      } catch {
        carrito.value = []
      }
    }
  }

  function saveCart() {
    localStorage.setItem('carrito', JSON.stringify(carrito.value))
  }

  function agregar(producto) {
    const index = carrito.value.findIndex(i => i.id === producto.id)
    if (index !== -1) {
      carrito.value[index].cantidad += 1
    } else {
      carrito.value.push({ ...producto, cantidad: 1 })
    }
    saveCart()
  }

  function eliminar(index) {
    carrito.value.splice(index, 1)
    saveCart()
  }

  function vaciar() {
    carrito.value = []
    saveCart()
  }

  function aumentar(index) {
    carrito.value[index].cantidad++
    saveCart()
  }

  function disminuir(index) {
    if (carrito.value[index].cantidad > 1) {
      carrito.value[index].cantidad--
    } else {
      carrito.value.splice(index, 1)
    }
    saveCart()
  }

  const totalCarrito = computed(() =>
    carrito.value.reduce((acc, item) => acc + item.precio * item.cantidad, 0)
  )

  const contadorCarrito = computed(() =>
    carrito.value.reduce((acc, item) => acc + item.cantidad, 0)
  )

  return {
    carrito,
    init,
    saveCart,
    agregar,
    eliminar,
    vaciar,
    aumentar,
    disminuir,
    totalCarrito,
    contadorCarrito
  }
})