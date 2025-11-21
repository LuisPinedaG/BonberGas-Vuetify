<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12" md="3">
        <v-card class="pa-4" color="green lighten-4">
          <div class="text-h6">Pedidos Hoy</div>
          <div class="text-h4 font-weight-bold">25</div>
        </v-card>
      </v-col>

      <v-col cols="12" md="3">
        <v-card class="pa-4" color="blue lighten-4">
          <div class="text-h6">Stock Disponible</div>
          <div class="text-h4 font-weight-bold">120</div>
        </v-card>
      </v-col>

      <v-col cols="12" md="3">
        <v-card class="pa-4" color="yellow lighten-4">
          <div class="text-h6">Cobranzas Pendientes</div>
          <div class="text-h4 font-weight-bold">S/ 2,500</div>
        </v-card>
      </v-col>

      <v-col cols="12" md="3">
        <v-card class="pa-4" color="red lighten-4">
          <div class="text-h6">Deuda Proveedores</div>
          <div class="text-h4 font-weight-bold">S/ 1,800</div>
        </v-card>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12">
        <v-card class="pa-4">
          <h3>Pedidos del Mes</h3>
          <LineChart />
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import LineChart from '../components/LineChart.vue'
</script>
