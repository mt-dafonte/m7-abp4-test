import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createTestingPinia } from '@pinia/testing'
import Header from '../../../components/Header.vue'

describe('Header component', () => {
  it('recibe y renderiza el título pasado por props', () => {
    const wrapper = mount(Header, {
      global: {
        plugins: [createTestingPinia({ createSpy: vi.fn })]
      },
      props: {
        contadorCarrito: 0,
        carrito: [],
        total: 0,
        title: 'Mi Tienda'
      }
    })

    expect(wrapper.props('title')).toBe('Mi Tienda')
    const h1 = wrapper.find('h1')
    expect(h1.exists()).toBe(true)
    expect(h1.text()).toBe('Mi Tienda')
  })

  it('recibe title y color y aplica el color al titulo', () => {
    const wrapper = mount(Header, {
      global: {
        plugins: [createTestingPinia({ createSpy: vi.fn })]
      },
      props: {
        contadorCarrito: 1,
        carrito: [],
        total: 0,
        title: 'Tienda Color',
        color: 'rgb(255, 0, 0)' // o '#ff0000' según prefieras
      }
    })

    expect(wrapper.props('title')).toBe('Tienda Color')
    expect(wrapper.props('color')).toBe('rgb(255, 0, 0)')

    const h1 = wrapper.find('h1')
    expect(h1.exists()).toBe(true)

    // JSDOM puede retornar el color en formato 'rgb(...)'
    expect(h1.element.style.color).toBe('rgb(255, 0, 0)')
  })
})