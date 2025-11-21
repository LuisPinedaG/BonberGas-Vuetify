<template>
  <v-container class="fill-height" fluid>
    <v-row justify="center" align="center">
      <v-col cols="12" md="4">
        <v-card>
          <v-card-title>Iniciar Sesión - BonberGas</v-card-title>
          <v-card-text>
            <v-text-field v-model="username" label="Usuario" />
            <v-text-field v-model="password" label="Contraseña" type="password" />
          </v-card-text>
          <v-card-actions>
            <v-btn color="primary" block @click="login">Entrar</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
 
<script setup>
import { ref, inject } from 'vue'
import { useRouter } from 'vue-router'

const username = ref('')
const password = ref('')
const router = useRouter()

const user = inject('user') // del App.vue

// Usuarios simulados
const fakeUsers = [
  { username: 'admin', password: '1234', role: 'admin' },
  { username: 'maria', password: 'maria123', role: 'secretaria' },
  { username: 'pedro', password: 'pedro123', role: 'repartidor' }
]

const login = () => {
  // Busca coincidencia
  const foundUser = fakeUsers.find(
    u => u.username === username.value && u.password === password.value
  )

  if (foundUser) {
    // Si coincide, guardar y redirigir
    localStorage.setItem('user', JSON.stringify(foundUser))
    user.value = foundUser
    router.push('/dashboard')
  } else {
    alert('Credenciales incorrectas. Prueba admin/admin123, maria/maria123 o pedro/pedro123')
  }
}
</script>


