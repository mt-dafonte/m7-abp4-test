# MÓDULO 7: Desarrollo de Aplicaciones Front-End con Framework VUE
María Teresa de la Fuente C.

## Ruta de repositorio: 
mt-dafonte/m7-abp4-test

# Actividad M7-ABP4_Pruebas unitarias en Vue

---

## Descripción
**Te lo Vendo** es un emprendimiento de productos tecnológicos d eun grupo de jóvenes, desarrollada con **Vue 3**, **Pinia** para el estado global, **Bootstrap 5** para el diseño responsivo y **Vitest** para pruebas unitarias con @vue/test-utils.

Permite a los usuarios:
- Ver productos destacados.
- Filtrar y buscar productos.
- Agregar productos al carrito.
- Iniciar sesión para ver información exclusiva como **código** y **stock** de cada producto.

---

## Tecnologías utilizadas
- **Vue 3**  
- **Vite**
- **Pinia** (gestión de estado)  
- **Bootstrap 5** (diseño responsivo)  
- **JavaScript ES6+**  
- **HTML5 & CSS3**  
- **Vitest** (pruebas unitarias) 

---

## Instalación

1. Clonar el repositorio y entrar al proyecto:

```
git clone <url-del-repositorio>
cd m7-abp4-test
```

2. Instalar dependencias
```
npm install
```

3. Ejecutar proyecto en modo desarrollo:
```
npm run dev
```

4. Ejecutar tests una sola vez
```
npm run test
```
5. Ejecutar tests en modo observador (watch mode)

- Permite que Vitest se ejecute automáticamente cada vez que se hacen cambios en el código.

```
npm run test:watch
```

## Testing con Vitest

El proyecto incluye:

- Entorno jsdom

- Tests unitarios con @vue/test-utils

- Integración con Pinia usando @pinia/testing

- Archivo global de setup: tests/setupTests.js

- Configuración completa: vitest.config.js

- Los tests cubren componentes, props, estilos, funciones internas y comportamiento renderizado.

- Componente Header.vue recibe title y color como props.

- Se agregó el archivo Header.spec.js dentro de tests/unit/components/.

- Los tests validan que el título se recibe correctamente como prop y que el título y el color se reciben correctamente como props.


## Credenciales de prueba para login

Para probar la funcionalidad de usuario logueado:
```
Correo: correo@tecnochile.com

Contraseña: 123456
```
Al iniciar sesión con estas credenciales, se podrá ver el código y stock de cada producto en las tarjetas.

## Uso

Abrir el navegador en la URL que indique Vite (por defecto: http://localhost:5173/).

Navegar por los productos destacados o usar el buscador.

Iniciar sesión usando las credenciales de prueba para activar la información de usuario.

Agregar productos al carrito y gestionar cantidades desde el panel de carrito.

## Estructura del proyecto
```
/public
  /data
    products.json
/src
  /components
    Header.vue
    FeaturedProductsCard.vue
    Cart.vue
    ...
  /stores
    user.js
    products.js
    cart.js
  /services
    auth.js
  App.vue
  main.js

  /tests/
    setupTests.js
    unit/
      components/
        Header.spec.js


  ```

  ## Funcionalidades implementadas

- Login y logout de usuario.

- Visualización condicional de información (código y stock).

- Carrito de compras dinámico.

- Filtrado y visualización de productos 

- Uso de Bootstrap para diseño responsivo.



