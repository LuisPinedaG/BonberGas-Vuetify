<template>
  <v-container>
    <h1>Balones Prestados</h1>
    <v-data-table
      :headers="headers"
      :items="prestamos"
      class="elevation-1"
    ></v-data-table>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'

const headers = [
  { text: 'Cliente', value: 'cliente' },
  { text: 'Producto', value: 'producto' },
  { text: 'Cantidad Prestada', value: 'cantidad' },
]

const prestamos = ref([
  { cliente: 'Pedro', producto: 'Gas 10kg', cantidad: 1 },
  { cliente: 'Ana', producto: 'Gas 5kg', cantidad: 2 },
])
</script>
