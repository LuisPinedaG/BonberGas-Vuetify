<template>
  <v-app>
    <Sidebar v-if="isLoggedIn" />

    <v-app-bar app color="primary" dark>
      <v-app-bar-nav-icon v-if="isLoggedIn" @click="toggleDrawer"></v-app-bar-nav-icon>
      <v-toolbar-title>Panel BonberGas</v-toolbar-title>
      <v-spacer></v-spacer>

      <!-- Mostrar usuario y rol -->
      <div v-if="isLoggedIn" class="mr-4">
        <v-icon left>mdi-account</v-icon>
        {{ user.username }} ({{ user.role }})
        <v-btn size="small" @click="logout">Cerrar Sesión</v-btn>
      </div>
    </v-app-bar>

    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<script setup>
import Sidebar from './components/Sidebar.vue'
import { ref, provide, computed } from 'vue'
import { useRouter } from 'vue-router'

const drawer = ref(true)
provide('drawer', drawer)

const toggleDrawer = () => {
  drawer.value = !drawer.value
}

const router = useRouter()

const user = ref(JSON.parse(localStorage.getItem('user')) || null)
provide('user', user) // 👉 Aquí se provee para los hijos

const isLoggedIn = computed(() => !!user.value)

const logout = () => {
  localStorage.removeItem('user')
  user.value = null
  router.push('/')
}
</script>

