<template>
  <v-container>
    <v-data-table
      :headers="[
        { text: 'Cliente', value: 'cliente' },
        { text: 'Producto', value: 'producto' },
        { text: 'Cantidad', value: 'cantidad' }
      ]"
      :items="[
        { cliente: 'Juan', producto: 'Gas 10kg', cantidad: 2 },
        { cliente: 'María', producto: 'Gas 10kg', cantidad: 1 }
      ]"
    />
  </v-container>
</template>

<script setup>
// No necesitas nada aquí
</script>

<style>
/* sin scoped */
</style>
