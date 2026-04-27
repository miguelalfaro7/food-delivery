import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ===== DATOS EN MEMORIA =====
let products = [
  {
    id: 1,
    name: "Pizza Pepperoni",
    price: 12.50,
    calories: 480,
    diameter: "18.05 Cm",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB5yTrfh7O53IRRhBSWFoJjXp4jQ5baJ3rBmZxVdkT1OyncZ76FoiMCNxoxeb_NkHVp0wVqhLK2TWF1tzT4Bjzv06QYpplscmpKpDBWH-Q5avJ-hkeMeGXcmPZRxkNy_LcGxn84qijAG5UV-x4mBvnQnQSwPbiHopuEmfVHr2-EynF3Hoy7VKb9Uy7R6nJh6gmsgJWjBW2a5FbnaKMkVjdSp38xNQ166-sneijAdaH93FKbBtSIzrpVigQg8tnBB1IC5um2nj64PjVr",
    description: "Onion capsicum pizza is a culinary masterplace that tantalizes the senses with its aromatic spices, tender onion and capsicum and tragic pizza base.",
    rating: 4.9,
    reviews: 1550,
    sizes: ["Small", "Medium", "Large"],
    km: 2.5,
    delivery: "20 min"
  },
  {
    id: 2,
    name: "Hamburguesa Doble",
    price: 9.90,
    calories: 650,
    diameter: "12.05 Cm",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC--HRB47Sju3BXD2mKOFBE-aZc7Si-qFUGsvmvAAA4QT_UJ7zOD8CnmcspmQasMsyhoRGjgxVAtdQOldkgXaF7qQ-enQj_4FuO7gIReMRK2F0lhqTEz1FUYMnsLrbEsyqYcPVs0fSBMeho-OyS2P8PKxFtYidrwlz8pgcNFG28MwF5NwWZ31fwlgZ6XviThK7tXcRxwUCCPHtE21fkqbfohMArCL1VkpRI-zuAzbY88RupdK1K1htdB2LiV4cxxaDO-y1WU-3ReDDI",
    description: "Gourmet double cheeseburger with fresh lettuce, tomatoes, and melted cheddar cheese on a toasted brioche bun.",
    rating: 4.2,
    reviews: 1130,
    sizes: ["Small", "Medium", "Large"],
    km: 3.5,
    delivery: "25 min"
  },
  {
    id: 3,
    name: "Biryani Hyderabadi",
    price: 15.00,
    calories: 520,
    diameter: "15.05 Cm",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKQ-IPjl_QcnERvFNyFu_EmwP-tyJiV0QMoayVeJbmJnuAAJT2MRBojMCzG_MUWvtQdm_3ZWda9oIcHSzL_mTa1beMrfoMgxLZaEf7U0Fs-Py-WgqAy39AG9WY9WkLifcXeXfSo_XLXGl9tnox0uimNsA4aVQ2vnBknrbAHbpR4AHtvtPRAo2l6-F2y4hlwXmLm1Jse6PDvbdkKB4kKyZP1wYZb8r4x7_jhZ7IzkAeqbvYNhnghKH4a31MXJfEMPPIO3JHdC2HOxEk",
    description: "Hyderabadi biryani is a culinary masterplace that tantalizes the senses with its aromatic spices, tender meat, and fragrant basmati rice.",
    rating: 4.5,
    reviews: 1320,
    sizes: ["Small", "Medium", "Large"],
    km: 2.0,
    delivery: "15 min"
  },
  {
    id: 4,
    name: "Ensalada Quinoa",
    price: 11.20,
    calories: 340,
    diameter: "20 Cm",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdStbrRtHc-bJc5WBP7DHRzkDN50Bu6YKaGvSGfDg_k7oAqffqLo-tngsRRSCp-0qVDC6U3KXi_TeRxFNcVb_dqvrrCp712sZ0HtgoFHeMXPWox8M-MrN7B67ElUjA5OMbl9dutoDzmZbei0fHSOCc6hys7xJBRGu-7wG8RZ702BFh2gDnSCWo0tal9lGlX1JIf_0bZ6QreUK6DfKe9wEOaOUxmVOvPGH4s8FNeSb-8CgcVAu1VyB2LqRLkknUthCK3oT9hsrBQs6v",
    description: "Fresh vibrant salad bowl with quinoa, avocado, cherry tomatoes, and grilled chicken with honey mustard dressing.",
    rating: 4.8,
    reviews: 980,
    sizes: ["Small", "Medium", "Large"],
    km: 1.5,
    delivery: "10 min"
  }
];

let cart = [];
let orders = [];

// ===== RUTAS API =====

// Obtener todos los productos
app.get('/api/products', (req, res) => {
  res.json({ success: true, data: products });
});

// Obtener un producto por ID
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  
  if (!product) {
    return res.status(404).json({ success: false, message: 'Producto no encontrado' });
  }
  
  res.json({ success: true, data: product });
});

// Obtener carrito
app.get('/api/cart', (req, res) => {
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  res.json({ 
    success: true, 
    data: cart,
    total: total.toFixed(2),
    itemCount: cart.length
  });
});

// Agregar al carrito
app.post('/api/cart', (req, res) => {
  const { productId, quantity = 1, size = "Medium" } = req.body;
  
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    return res.status(404).json({ success: false, message: 'Producto no encontrado' });
  }
  
  // Verificar si ya existe en el carrito
  const existingItem = cart.find(item => item.id === productId && item.size === size);
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
      size
    });
  }
  
  res.json({ 
    success: true, 
    message: 'Producto agregado al carrito',
    data: cart
  });
});

// Actualizar cantidad en carrito
app.put('/api/cart/:id', (req, res) => {
  const { quantity, size = "Medium" } = req.body;
  const cartItem = cart.find(item => item.id === parseInt(req.params.id) && item.size === size);
  
  if (!cartItem) {
    return res.status(404).json({ success: false, message: 'Producto no en carrito' });
  }
  
  if (quantity <= 0) {
    cart = cart.filter(item => !(item.id === parseInt(req.params.id) && item.size === size));
  } else {
    cartItem.quantity = quantity;
  }
  
  res.json({ 
    success: true, 
    message: 'Carrito actualizado',
    data: cart
  });
});

// Eliminar del carrito
app.delete('/api/cart/:id', (req, res) => {
  const { size = "Medium" } = req.query;
  cart = cart.filter(item => !(item.id === parseInt(req.params.id) && item.size === size));
  
  res.json({ 
    success: true, 
    message: 'Producto eliminado del carrito',
    data: cart
  });
});

// Vaciar carrito
app.delete('/api/cart', (req, res) => {
  cart = [];
  res.json({ success: true, message: 'Carrito vaciado' });
});

// Crear orden
app.post('/api/orders', (req, res) => {
  const { customer, address, phone } = req.body;
  
  if (cart.length === 0) {
    return res.status(400).json({ success: false, message: 'Carrito vacío' });
  }
  
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  const order = {
    id: orders.length + 1,
    customer,
    address,
    phone,
    items: [...cart],
    total: total.toFixed(2),
    status: "Pendiente",
    timestamp: new Date().toISOString()
  };
  
  orders.push(order);
  cart = []; // Vaciar carrito después de hacer pedido
  
  res.json({ 
    success: true, 
    message: 'Pedido creado exitosamente',
    data: order
  });
});

// Obtener órdenes
app.get('/api/orders', (req, res) => {
  res.json({ success: true, data: orders });
});

// Obtener una orden por ID
app.get('/api/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === parseInt(req.params.id));
  
  if (!order) {
    return res.status(404).json({ success: false, message: 'Orden no encontrada' });
  }
  
  res.json({ success: true, data: order });
});

// Ruta raíz - servir index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Iniciar servidor
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
  });
}

export default app;

