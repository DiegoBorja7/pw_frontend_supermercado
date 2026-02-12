<template>
    <div class="producto-view">
        <h1>Gestión de Productos</h1>

        <!-- Botones para cambiar entre vistas -->
        <div class="button-group">
            <button :class="{ active: !mostrarFormulario }" @click="mostrarFormulario = false">
                📋 Ver Productos
            </button>
            <button :class="{ active: mostrarFormulario }" @click="mostrarFormulario = true">
                ➕ Registrar Producto
            </button>
        </div>

        <!-- Mostrar tabla de productos o formulario según el estado -->
        <ProductoForm v-if="mostrarFormulario" @producto-guardado="onProductoGuardado" />
        <ProductosTable v-else :productos="productos" />
    </div>
</template>

<script>
import ProductoForm from '@/components/ProductoForm.vue';
import ProductosTable from '@/components/Productos.vue';
import ProductoCliente from '@/clients/Supermercado';

export default {
    name: 'ProductoView',
    components: {
        ProductoForm,
        ProductosTable
    },
    data() {
        return {
            productos: [],
            mostrarFormulario: false  // Control de qué mostrar
        }
    },
    methods: {
        consultarProductos() {
            ProductoCliente.obtenerTodosLosProductos()
                .then(response => {
                    this.productos = response;
                })
                .catch(error => {
                    console.error('Error al obtener productos:', error);
                });
        },
        onProductoGuardado() {
            // Cuando se guarda un producto, recarga la lista y cambia a la vista de tabla
            this.consultarProductos();
            this.mostrarFormulario = false;
        }
    },
    mounted() {
        console.log('ProductoView se ha montado. Consultando productos...');
        this.consultarProductos();
    }
}
</script>

<style scoped>
.producto-view {
    padding: 20px;
}

.button-group {
    display: flex;
    gap: 10px;
    margin: 20px 0;
}

.button-group button {
    padding: 10px 20px;
    font-size: 16px;
    border: 2px solid #007bff;
    background-color: white;
    color: #007bff;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.3s ease;
}

.button-group button:hover {
    background-color: #f0f0f0;
}

.button-group button.active {
    background-color: #007bff;
    color: white;
    font-weight: bold;
}

hr {
    margin: 20px 0;
}
</style>