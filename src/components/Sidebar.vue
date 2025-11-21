<template>
  <v-navigation-drawer
    v-model="drawer"
    app
    color="primary"
    dark
  >
    <v-list dense nav>
      <v-list-item>
        <v-list-item-title class="text-h6">
          BonberGas 🚚
        </v-list-item-title>
      </v-list-item>

      <v-divider></v-divider>

      <v-list-item
        v-for="item in menuItems"
        :key="item.title"
        link
        @click="$router.push(item.route)"
      >
        <template #prepend>
          <v-icon>{{ item.icon }}</v-icon>
        </template>

        <v-list-item-title>{{ item.title }}</v-list-item-title>
      </v-list-item>

    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
import { inject } from 'vue'
const drawer = inject('drawer')

const menuItems = [
  { title: 'Dashboard', icon: 'mdi-view-dashboard', route: '/dashboard' },
  { title: 'Pedidos', icon: 'mdi-cart', route: '/pedidos' },
  { title: 'Productos', icon: 'mdi-gas-cylinder', route: '/Productos' },
  { title: 'Cobranzas', icon: 'mdi-cash', route: '/cobranzas' },
  { title: 'Balones Prestados', icon: 'mdi-cylinder', route: '/prestamos' },
  { title: 'Recojo Vacíos', icon: 'mdi-bottle-soda', route: '/recojo' },
  { title: 'Compras', icon: 'mdi-truck-delivery', route: '/compras' },
  { title: 'Proveedores', icon: 'mdi-account-tie', route: '/proveedores' },
  { title: 'Reportes', icon: 'mdi-file-chart', route: '/reportes' }
]
</script>
