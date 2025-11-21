<template>
  <v-container>
    <h1>Cobranzas Pendientes</h1>
    <v-data-table
      :headers="headers"
      :items="cobranzas"
      class="elevation-1"
    ></v-data-table>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'

const headers = [
  { text: 'Cliente', value: 'cliente' },
  { text: 'Monto', value: 'monto' },
  { text: 'Fecha', value: 'fecha' },
]

const cobranzas = ref([
  { cliente: 'Juan', monto: 'S/ 150', fecha: '2025-06-28' },
  { cliente: 'María', monto: 'S/ 200', fecha: '2025-06-27' },
])
</script>
