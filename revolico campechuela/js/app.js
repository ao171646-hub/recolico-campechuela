// 🚀 REVOLICO CAMPECHUELA - JavaScript COMPLETO
class RevolicoCampechuela {
    constructor() {
        this.productos = this.generarProductosPrueba();
        this.usuarios = JSON.parse(localStorage.getItem('usuarios')) || {};
        this.anunciosUsuario = JSON.parse(localStorage.getItem('anuncios')) || {};
        this.favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];
        this.productosFiltrados = [...this.productos];
        this.init();
    }

    init() {
        this.bindEvents();
        this.cargarProductos();
        this.mostrarNotificacion('¡Bienvenido a Revolico Campechuela! 🇨🇺', 'success');
    }

    bindEvents() {
        // Header
        document.getElementById('searchBtn').onclick = () => this.buscar();
        document.getElementById('searchInput').onkeypress = (e) => e.key === 'Enter' && this.buscar();
        document.getElementById('publishBtn').onclick = () => this.abrirModal('publishModal');
        document.getElementById('loginBtn').onclick = () => this.abrirModal('loginModal');

        // Filtros
        document.getElementById('categoryFilter').onchange = () => this.aplicarFiltros();
        document.getElementById('priceFilter').oninput = () => this.aplicarFiltros();
        document.getElementById('clearFilters').onclick = () => this.limpiarFiltros();
        document.getElementById('sortSelect').onchange = () => this.aplicarFiltros();

        // Categorías
        document.getElementById('categoriesGrid').onclick = (e) => {
            const catCard = e.target.closest('.category-card');
            if (catCard) {
                document.getElementById('categoryFilter').value = catCard.dataset.category;
                this.aplicarFiltros();
            }
        };

        // Modales
        document.querySelectorAll('.close').forEach(btn => btn.onclick = () => this.cerrarModales());
        window.onclick = (e) => e.target.classList.contains('modal') && this.cerrarModales();

        // Formularios
        document.getElementById('publishForm').onsubmit = (e) => {
            e.preventDefault();
            this.publicarAnuncio();
        };

        // Productos
        document.addEventListener('click', (e) => {
            const productCard = e.target.closest('.product-card');
            if (productCard) {
                const id = parseInt(productCard.dataset.id);
                this.abrirDetalleProducto(id);
            }
        });

        // Favoritos y contacto
        document.addEventListener('click', (e) => {
            if (e.target.id === 'favoriteBtn') this.toggleFavorito();
            if (e.target.id === 'phoneBtn') this.llamar();
        });
    }

    generarProductosPrueba() {
        return [
            {id:1,titulo:"iPhone 13 Pro 128GB Verde",precio:25000,categoria:"telefonos",ubicacion:"Campechuela Centro",descripcion:"Como nuevo, incluye caja y cargador. 1 año garantía.",telefono:"535212345",imagen:"https://images.unsplash.com/photo-1592899678534-257cafd2b91a?w=400",fecha:"2h",nuevo:true,vistas:127},
            {id:2,titulo:"Suzuki GSX-R 150 2023",precio:85000,categoria:"autos",ubicacion:"La Victoria",descripcion:"Impecable, 5000km, primer dueño, docs al día.",telefono:"535298765",imagen:"https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400",fecha:"1d",nuevo:true,vistas:89},
            {id:3,titulo:"Casa 3hab + solar 300m²",precio:450000,categoria:"casas",ubicacion:"Campechuela",descripcion:"Sólida, 3 hab, baño, cocina, patio grande.",telefono:"535234567",imagen:"https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400",fecha:"3d",nuevo:false,vistas:234},
            {id:4,titulo:"Xiaomi Redmi Note 12",precio:8500,categoria:"telefonos",ubicacion:"Santa Cruz",descripcion:"Nuevo en caja, garantía oficial.",telefono:"535276543",imagen:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",fecha:"5h",nuevo:true,vistas:56},
            {id:5,titulo:"Cama matrimonial + ropero",precio:8500,categoria:"otros",ubicacion:"Campechuela",descripcion:"Madera maciza, excelente estado.",telefono:"535287654",imagen:"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400",fecha:"1d",nuevo:false,vistas:43},
            {id:6,titulo:"LG Smart TV 55' 4K",precio:18500,categoria:"electronica",ubicacion:"La Victoria",descripcion:"Como nueva, control y cables.",telefono:"535265432",imagen:"https://images.unsplash.com/photo-1593642531955-b62e17bdaa9c?w=400",fecha:"4h",nuevo:false,vistas:78},
            {id:7,titulo:"Electricista - Reparaciones",precio:500,categoria:"servicios",ubicacion:"Campechuela",descripcion:"Reparaciones eléctricas, instalaciones. 24/7.",telefono:"535243210",imagen:"https://images.unsplash.com/photo-1558618047-3c8c76fdd9e4?w=400",fecha:"2d",nuevo:false,vistas:112},
            {id:8,titulo:"Jeans Levi's 501 Original",precio:2500,categoria:"ropa",ubicacion:"Santa Cruz",descripcion:"Talla 32, como nuevos.",telefono:"535278901",imagen:"https://images.unsplash.com/photo-1542272604-787c3835535d?w=400",fecha:"6h",nuevo:false,vistas:34},
            {id:9,titulo:"Chofer particular",precio:3000,categoria:"servicios",ubicacion:"Campechuela",descripcion:"Carro particular, viajes aeropuerto-ciudad.",telefono:"535219876",imagen:"https://images.unsplash.com/photo-1502877338535-766e3a6052c0?w=400",fecha:"1d",nuevo:false,vistas:67},
            {id:10,titulo:"Laptop HP i5 8GB RAM",precio:14500,categoria:"electronica",ubicacion:"La Victoria",descripcion:"Office 2021, 256GB SSD, excelente.",telefono:"535254321",imagen:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",fecha:"8h",nuevo:false,vistas:156}
        ];
    }

    cargarProductos(productos = this.productosFiltrados) {
        const grid = document.getElementById('productsGrid');
        grid.innerHTML = productos.map(producto => `
            <div class="product-card" data-id="${producto.id}">
                <div class="product-image">
                    <img src="${producto.imagen}" alt="${producto.titulo}" loading="lazy">
                    ${producto.nuevo ? '<div class="product-badge">🔥 NUEVO</div>' : ''}
                </div>
                <div class="product-info">
                    <div class="product-title">${producto.titulo}</div>
                    <div class="product-price">${producto.precio.toLocaleString()} <span style="font-size:0.8em;color:#6b7280">CUP</span></div>
                    <div class="product-location">
                        <i class="fas fa-map-marker-alt"></i> ${producto.ubicacion}
                    </div>
                    <div class="product-date">${producto.fecha} • ${producto.vistas} vistas</div>
                </div>
            </div>
        `).join('');
    }

    aplicarFiltros() {
        const categoria = document.getElementById('categoryFilter').value;
        const precioMax = parseInt(document.getElementById('priceFilter').value) || Infinity;
        const sort = document.getElementById('sortSelect').value;

        this.productosFiltrados = this.productos.filter(p => 
            (!categoria || p.categoria === categoria) &&
            p.precio <= precioMax
        );

        if (sort === 'price-low') {
            this.productosFiltrados.sort((a, b) => a.precio - b.precio);
        } else if (sort === 'price-high') {
            this.productosFiltrados.sort((a, b) => b.precio - a.precio);
        } else {
            this.productosFiltrados.sort((a, b) => b.id - a.id);
        }

        this.cargarProductos();
        document.getElementById('productsTitle').textContent = 
            `📱 ${this.productosFiltrados.length} anuncios encontrados`;
    }

    limpiarFiltros() {
        document.getElementById('categoryFilter').value = '';
        document.getElementById('priceFilter').value = '';
        document.getElementById('sortSelect').value = 'newest';
        this.productosFiltrados = [...this.productos];
        this.cargarProductos();
    }

    buscar() {
        const termino = document.getElementById('searchInput').value.toLowerCase();
        this.productosFiltrados = this.productos.filter(p => 
            p.titulo.toLowerCase().includes(termino) ||
            p.ubicacion.toLowerCase().includes(termino) ||
            p.categoria.toLowerCase().includes(termino)
        );
        this.cargarProductos();
        this.mostrarNotificacion(`🔍 ${this.productosFiltrados.length} resultados para "${termino}"`, 'info');
    }

    abrirModal(modalId) {
        document.getElementById(modalId).style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    cerrarModales() {
        document.querySelectorAll('.modal').forEach(modal => modal.style.display = 'none');
        document.body.style.overflow = 'auto';
    }

    async publicarAnuncio() {
        const anuncio = {
            id: Date.now(),
            titulo: document.getElementById('adTitle').value,
            categoria: document.getElementById('adCategory').value,
            precio: parseInt(document.getElementById('adPrice').value) || 0,
            descripcion: document.getElementById('adDescription').value,
            telefono: document.getElementById('adPhone').value,
            ubicacion: "Campechuela",
            fecha: "Ahora",
            nuevo: true,
            imagen: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
            vistas: 0
        };

        this.productos.unshift(anuncio);
        this.productosFiltrados.unshift(anuncio);
        
        // Guardar en localStorage
        const telefono = Object.keys(this.usuarios)[0] || 'anonimo';
        if (!this.anunciosUsuario[telefono]) this.anunciosUsuario[telefono] = [];
        this.anunciosUsuario[telefono].unshift(anuncio.id);
        localStorage.setItem('anuncios', JSON.stringify(this.anunciosUsuario));

        this.cargarProductos();
        this.cerrarModales();
        this.limpiarFormulario();
        
        this.mostrarNotificacion('🎉 ¡Anuncio publicado exitosamente! Ya aparece en la lista.', 'success');
    }

    limpiarFormulario() {
        document.getElementById('publishForm').reset();
    }

    abrirDetalleProducto(id) {
        const producto = this.productos.find(p => p.id === id);
        if (!producto) return;

        document.getElementById('modalTitle').textContent = producto.titulo;
        document.getElementById('modalPrice').textContent = `${producto.precio.toLocaleString()} CUP`;
        document.getElementById('modalLocation').innerHTML = `<i class="fas fa-map-marker-alt"></i> ${producto.ubicacion}`;
        document.getElementById('modalDescription').textContent = producto.descripcion;
        document.getElementById('modalImage').src = producto.imagen;
        
        // WhatsApp
        document.getElementById('whatsappBtn').href = `https://wa.me/53${producto.telefono}?text=Hola, me interesa tu ${producto.titulo} por ${producto.precio}CUP.`;
        
        // Favorito
        const esFavorito = this.favoritos.includes(id);
        const favBtn = document.getElementById('favoriteBtn');
        favBtn.innerHTML = esFavorito ? '<i class="fas fa-heart"></i> Quitar Favorito' : '<i class="far fa-heart"></i> Guardar Favorito';
        if (esFavorito) favBtn.classList.add('active');

        this.abrirModal('productModal');
    }

    toggleFavorito() {
        const id = parseInt(document.querySelector('.product-card[data-id]:last-of-type')?.dataset.id);
        const index = this.favoritos.indexOf(id);
        
        if (index > -1) {
            this.favoritos.splice(index, 1);
            this.mostrarNotificacion('❤️ Anuncio removido de favoritos', 'info');
        } else {
            this.favoritos.push(id);
            this.mostrarNotificacion('❤️ Anuncio guardado en favoritos', 'success');
        }
        
        localStorage.setItem('favoritos', JSON.stringify(this.favoritos));
    }

    llamar() {
        const telefono = document.querySelector('#productModal input')?.value || '535212345';
        window.open(`tel:${telefono}`, '_blank');
    }

    mostrarNotificacion(mensaje, tipo = 'info') {
        // Crear notificación flotante
        const notif = document.createElement('div');
        notif.style.cssText = `
            position: fixed; top: 20px; right: 20px; background: ${tipo === 'success' ? '#10b981' : tipo === 'error' ? '#ef4444' : '#3b82f6'};
            color: white; padding: 1rem 1.5rem; border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            z-index: 3000; transform: translateX(400px); transition: all 0.4s; font-weight: 500; max-width: 350px;
        `;
        notif.textContent = mensaje;
        document.body.appendChild(notif);

        setTimeout(() => notif.style.transform = 'translateX(0)', 100);
        setTimeout(() => {
            notif.style.transform = 'translateX(400px)';
            setTimeout(() => notif.remove(), 400);
        }, 4000);
    }
}

// Inicializar cuando cargue la página
document.addEventListener('DOMContentLoaded', () => {
    // Cargar FontAwesome
    if (!document.querySelector('link[href*="fontawesome"]')) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
        document.head.appendChild(link);
    }
    
    new RevolicoCampechuela();
});