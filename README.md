# Sistema de Autenticación Global con Context API en React

## Descripción del Proyecto

Esta aplicación es una tienda e-commerce interactiva de moda femenina desarrollada con React, Vite y Sass Modules. El objetivo principal de este trabajo práctico es implementar la **Context API de React** para compartir y consumir información de estado global en toda la aplicación, evitando el *prop drilling* y aplicando buenas prácticas de desarrollo, performance y arquitectura limpia.

Este proyecto fue desarrollado para la **Unidad 3 del Módulo 3**, poniendo en práctica:

* **Creación y Planificación del Contexto:** Implementación de `AuthContext` en un archivo independiente dentro de `src/context/` para gestionar la autenticación global.
* **Encapsulamiento con Provider:** Creación del componente `AuthProvider` en el nivel adecuado de la aplicación para distribuir el estado global y sus funciones.
* **Consumo Eficiente:** Uso del custom hook `useAuth()` para consumir el contexto desde múltiples componentes en distintas partes del árbol de la aplicación.
* **Optimización de Performance:** Uso del hook `useMemo` en la definición del objeto `value` provisto por el contexto para evitar re-renders innecesarios.
* **Prueba Funcional y Manejo de Undefined:** Validación explícita del consumo del contexto para lanzar un error descriptivo en caso de que un componente consumidor sea ejecutado fuera del `AuthProvider`.

---

## Funcionalidades e Implementación del Contexto

* **Estado Global de Autenticación:**
  * Almacena el estado booleano de sesión (`isLoggedIn`) y los datos del usuario (`user`).
  * Provee las funciones `login` y `logout` para modificar dicho estado global desde cualquier punto de la aplicación.
* **Consumo Multicomponente (Demostración de Estado Global):**
  * **`Header`:** Muestra acciones condicionales ("Iniciar Sesión" vs. "Cerrar Sesión") y el nombre del usuario autenticado, además de integrar un menú hamburguesa responsive en mobile.
  * **`LoginPage`:** Consume la función `login` del contexto al procesar el formulario de credenciales y ejecuta la redirección inteligente.
  * **`ProtectedRoute`:** Lee `isLoggedIn` directamente desde el contexto para conceder o denegar el acceso a la vista privada de `/checkout`.
  * **`ProductDetail`:** Evalúa `isLoggedIn` para determinar si el usuario puede agregar productos directamente o debe ser redirigido a iniciar sesión.
* **Optimización de Renderizado:**
  * Implementación de `useMemo` en el `AuthProvider` para memorizar la referencia del objeto `value`, asegurando que los componentes consumidores solo se re-rendericen cuando los valores (`isLoggedIn` o `user`) cambien.
* **Limpieza de Arquitectura:**
  * Eliminación de estados o referencias muertas pertenenecientes a versiones anteriores (como la visibilidad de modales de login), manteniendo el contexto enfocado únicamente en la lógica de autenticación global.

---

## Reutilización de código Enrutamiento

Se reutilizó el código de la tarea de Enrutamiento. Se mejorpo el AuthContex para cumplir con la tarea, se eliminaron propiedades innecesarias que quedaron colgadas en un momento que pasé el login de un modal a una página para cumplir con lo pedido en aquella tarea. Además se mejoró la experiencia UX en Nosotros y se agrego un menú hamburguesa en mobile. También se sumó al formulario de Login nombre del usuario, para luego mostrar un saludo en el Header con el nombre del mismo. Se revisó cada archivo para que no haya nada que no cumpliera con la consigna con la mejora del useContext.

---

## Estructura de Archivos Principal

La arquitectura modular del proyecto se organiza de la siguiente manera:

* `src/context/`:
    * `AuthContext.jsx`: Archivo independiente que contiene la creación del contexto, el componente `AuthProvider` con `useMemo` y el Custom Hook `useAuth()`.
* `src/components/`: 
    * `Header/`: Navegación principal con menú hamburguesa responsive que consume `useAuth()` para mostrar el estado del usuario y botón de logout.
    * `Footer/`: Pie de página estático.
    * `MainLayout/`: Layout contenedor con `<Outlet />` desvinculado de hooks innecesarios para evitar re-renders masivos.
    * `ProtectedRoute/`: Componente guardián que evalúa la sesión del usuario mediante `useAuth()`.
    * `ProductDetail/`: Detalle del producto que verifica la autenticación global para gestionar las acciones de compra.
    * `SuccessModal/` & `SuccessModalForm/`: Modales de confirmación para interacciones de usuario.
* `src/pages/`:
    * `Inicio.jsx`: Vista principal con catálogo de productos.
    * `Nosotros.jsx`: Sección institucional con maquetado responsive tipo zig-zag (info/foto) y links a redes sociales.
    * `Contacto.jsx`: Formulario de contacto validado.
    * `Producto.jsx`: Vista dinámica para el detalle de producto.
    * `Login.jsx`: Página de acceso que llama a la función `login()` del contexto.
    * `Checkout.jsx`: Vista protegida accesible únicamente mediante sesión activa.
* `src/styles/`: Módulos Sass (`Pages.module.scss`, y `módulos sass para cada componente`).

---

## Pruebas Funcionales Requeridas

Según las pautas de evaluación de la consigna, se realizaron dos pruebas funcionales clave:

1. **Actualización Reflejada en Múltiples Consumidores:**
   * Al iniciar sesión desde `/login`, el estado `isLoggedIn` cambia globalmente a `true`.
   * El cambio se refleja instantáneamente en el `Header` (mostrando el nombre del usuario y la opción de cerrar sesión), habilita la vista protegida `/checkout` y permite el flujo completo en `ProductDetail`.

2. **Verificación de Consumo fuera del Provider (`undefined`):**
   * El Custom Hook `useAuth()` incluye un control explícito para verificar si el contexto devuelve `undefined`:
     ```javascript
     if (context === undefined) {
       throw new Error('useAuth debe ser utilizado dentro de un AuthProvider');
     }
     ```
   * **Prueba en consola:** Al remover temporalmente la etiqueta `<AuthProvider>` del árbol principal (`main.jsx`), la aplicación interrumpe la ejecución e informa claramente en la consola del navegador que `useAuth` requiere estar envuelto por su correspondiente Provider.

---

## Alcance del Proyecto (Fuera de la Consigna)

Con el fin de mantener el foco exclusivo en los objetivos académicos de la unidad (**Enrutamiento, COntext API, navegación y rutas protegidas en React Router**), la aplicación **no incluye**:

* **Vista de Carrito de Compras Extensa (`/cart`):** Se priorizó el flujo directo hacia la vista protegida de confirmación/checkout (`/checkout`).
* **Pasarela de Pagos Real o Backend:** La autenticación y el estado de compra son simulaciones cliente-side soportadas por React Router DOM y React Context.

> **Nota:** La implementación de un flujo complejo de persistencia en base de datos o pasarelas de pago reales responde a funcionalidades que exceden el alcance de la tarea actual.

---

## Instrucciones para Ejecutar el Proyecto Localmente

Para clonar, instalar las dependencias y ejecutar este proyecto en tu entorno local, seguí estos pasos desde tu terminal:

1. **Clonar el repositorio:**
   ```bash
   git clone <https://github.com/andreaguinder/react-181751-modulo-3-unidad-3-context-api-tarea-guinder-andrea.git>

2. **Ingresar a la carpeta del proyecto**
Luego moverse del directorio que se creó con el nombre del proyecto:
    ```bash
    cd react-181751-modulo-3-unidad-3-context-api-tarea-guinder-andrea

3. **Instalar las dependencias**
Instalar todos los paquetes necesarios especificados en el package.json (incluyendo React y las herramientas de desarrollo como SASS):
    ```bash
    npm install

4. **Ejecutar el servidor de desarrollo**
Iniciar el entorno de desarrollo local para ver la aplicación en el navegador:
    ```bash
    npm run dev

5. Abrir en el navegador
Una vez que la terminal te indique que el servidor está corriendo, abre tu navegador e ingresa la dirección que te figure ejemplo:

http://localhost:5173

---

##  Capturas de pantalla

En /src/proyecto adjunto capturas de pantalla de mobile y desktop de como se visualiza el proyecto en el navegador y también el pdf de la tarea.

---

##  Créditos del Autor

Estudiante: Andrea Guinder

Curso: React (Comisión 181751)

Módulo 3 - Unidad 3: Context API

Institución: Universidad Tecnológica Nacional

---

##  Fuentes y Referencias

* Material teórico y práctico proporcionado por la Universidad Tecnológica Nacional (UTN).

* Material teórico y práctico de CoderHouse de curso de React.js

* Material teórico de curso profesional de React.js de CodigoFacilito.

* Reutilización del proyecto Enrutamiento con mejoras de acuerdo a la consigna.
