<template>
    <div class="producto-form">
        <h1>Formulario de Producto</h1>
        <form @submit.prevent="handleSubmit">
            <div class="form-group">
                <label for="codigoBarras">Código Barras</label>
                <input type="text" id="codigoBarras" v-model="producto.codigoBarras" required>
            </div>
            <div class="form-group">
                <label for="nombre">Nombre</label>
                <input type="text" id="nombre" v-model="producto.nombre" required>
            </div>
            <div class="form-group">
                <label for="categoria">Categoría</label>
                <input type="text" id="categoria" v-model="producto.categoria" required>
            </div>
            <div class="form-group">
                <label for="stock">Stock</label>
                <input type="number" id="stock" v-model.number="producto.stock" required>
            </div>
            <div class="form-group">
                <label for="precioUnitario">Precio Unitario</label>
                <input type="number" id="precioUnitario" v-model.number="producto.precioUnitario" step="0.01" required>
            </div>
            <button type="submit">Guardar</button>
        </form>
    </div>
</template>

<script>
export default {
    name: 'ProductoForm',
    data() {
        return {
            producto: {
                codigoBarras: '',
                nombre: '',
                categoria: '',
                stock: 0,
                precioUnitario: 0.0
            }
        }
    },
    methods: {
        handleSubmit() {
            // Aquí se manejaría el envío del formulario, por ejemplo, a una API
            console.log('Producto a guardar:', this.producto);
            alert('Producto guardado!');

            // Emitir evento al componente padre indicando que se guardó un producto
            this.$emit('producto-guardado', this.producto);

            // Resetear el formulario
            this.producto = {
                codigoBarras: '',
                nombre: '',
                categoria: '',
                stock: 0,
                precioUnitario: 0.0
            };
        }
    }
}
</script>

<style scoped>
.producto-form {
    max-width: 500px;
    margin: auto;
    padding: 20px;
    border: 1px solid #ccc;
    border-radius: 10px;
}

.form-group {
    margin-bottom: 15px;
}

.form-group label {
    display: block;
    margin-bottom: 5px;
}

.form-group input {
    width: 100%;
    padding: 8px;
    box-sizing: border-box;
}

button {
    padding: 10px 15px;
    background-color: #42b983;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
}

button:hover {
    background-color: #369f73;
}
</style>