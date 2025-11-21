<template>
  <v-container>
    <h1>Recojo de Balones Vacíos</h1>
    <v-data-table
      :headers="headers"
      :items="recojo"
      class="elevation-1"
    ></v-data-table>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'

const headers = [
  { text: 'Cliente', value: 'cliente' },
  { text: 'Cantidad Vacíos', value: 'cantidad' },
  { text: 'Fecha Programada', value: 'fecha' },
]

const recojo = ref([
  { cliente: 'Luis', cantidad: 2, fecha: '2025-06-30' },
  { cliente: 'Sandra', cantidad: 1, fecha: '2025-07-01' },
])
</script>
