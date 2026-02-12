<template>
  <div class="productos-tabla">
    <h2>Lista de Productos</h2>
    <table v-if="productos.length > 0">
      <thead>
        <tr>
          <th>Código de Barras</th>
          <th>Nombre</th>
          <th>Categoría</th>
          <th>Stock</th>
          <th>Precio Unitario</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="producto in productos" :key="producto.codigoBarras">
          <td>{{ producto.barCode}}</td>
          <td>{{ producto.name }}</td>
          <td>{{ producto.category }}</td>
          <td>{{ producto.stock }}</td>
          <td>{{ producto.price }}</td>
        </tr>
      </tbody>
    </table>
    <p v-else>No hay productos para mostrar.</p>
  </div>
</template>

<script>
export default {
  name: 'ProductosTable',
  props: {
    productos: {
      type: Array,
      required: true,
      default: () => []
    }
  }
}
</script>

<style scoped>
.productos-tabla {
  margin-top: 20px;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  border: 1px solid #ddd;
  padding: 8px;
  text-align: left;
}
th {
  background-color: #f2f2f2;
}
</style>
