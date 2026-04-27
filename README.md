# Food Delivery App 🍕

Una aplicación de entrega de comida moderna con Tailwind CSS, Node.js y Express.

## Características

✅ **Frontend Moderno**
- Diseño responsive con Tailwind CSS
- Interfaz intuitiva para ordenar comida
- Carrito de compras funcional
- Modal para ver pedidos

✅ **Backend Funcional**
- API REST con Express.js
- Gestión de productos
- Sistema de carrito
- Creación de pedidos
- Datos en memoria (sin BD)

✅ **Listo para Vercel**
- Configuración para deployar en Vercel
- API serverless compatible
- Frontend estático servido desde Express

---

## 🚀 Instalación Local

### Requisitos
- Node.js (v14+)
- npm o yarn

### Pasos

1. **Clona o descarga el proyecto**
```bash
cd food-delivery-tailwind
```

2. **Instala las dependencias**
```bash
npm install
```

3. **Inicia el servidor**
```bash
npm start
```

4. **Abre en el navegador**
```
http://localhost:5000
```

---

## 📱 Cómo Usar

1. **Ver Productos** - Los productos aparecen automáticamente en el grid
2. **Agregar al Carrito** - Click en el botón "+"
3. **Ver Carrito** - Click en el botón flotante del carrito
4. **Hacer Pedido** - Click en "Hacer Pedido" y completa los datos

---

## 🔌 APIs Disponibles

### Productos
```
GET /api/products - Obtener todos los productos
GET /api/products/:id - Obtener un producto específico
```

### Carrito
```
GET /api/cart - Obtener carrito
POST /api/cart - Agregar al carrito
PUT /api/cart/:id - Actualizar cantidad
DELETE /api/cart/:id - Eliminar del carrito
DELETE /api/cart - Vaciar carrito
```

### Pedidos
```
POST /api/orders - Crear pedido
GET /api/orders - Obtener todos los pedidos
GET /api/orders/:id - Obtener un pedido
```

---

## 📤 Desplegar en Vercel

### Opción 1: Con Git

1. Crea un repositorio en GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <tu-repo>
git push origin main
```

2. Ve a [Vercel.com](https://vercel.com)
3. Importa tu repositorio de GitHub
4. Vercel detectará `vercel.json` automáticamente
5. Deploy automático ✅

### Opción 2: Vercel CLI

```bash
npm install -g vercel
vercel
```

---

## 📦 Estructura del Proyecto

```
food-delivery-tailwind/
├── server.js              # Backend Express
├── package.json           # Dependencias
├── vercel.json           # Configuración Vercel
├── public/
│   └── index.html        # Frontend (HTML + JS)
└── .gitignore
```

---

## 🔮 Próximas Mejoras

- [ ] Autenticación de usuarios
- [ ] Base de datos (MongoDB/PostgreSQL)
- [ ] Sistema de pagos
- [ ] Historial de pedidos
- [ ] Puntuaciones y reseñas
- [ ] Filtrado por categorías

---

## 📝 Notas

- Los datos se guardan en memoria, se pierden al reiniciar
- Para usar en producción, agrega una base de datos
- CORS está habilitado para desarrollo local

---

**¡Disfruta tu app de comida! 🚀**
