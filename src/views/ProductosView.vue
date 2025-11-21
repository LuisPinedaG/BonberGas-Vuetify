<template>
  <v-container> 
    <h1 class="mb-4">🗂️ Gestión de Productos</h1>

    <!-- Filtro -->
    <v-card class="pa-4 mb-6">
      <v-row>
        <v-col cols="12" md="4">
          <v-text-field
            v-model="filtroNombre"
            label="🔍 Buscar producto lleno"
            clearable
            prepend-inner-icon="mdi-magnify"
            variant="outlined"
            density="comfortable"
            color="primary"
          />
        </v-col>
      </v-row>
    </v-card>

    <!-- ================================================================================================== -->
    <!-- ================================================================================================== -->
    <!-- Tabla Balones Llenos -->
    <v-card class="mb-6 pa-4">
      <v-card-title class="d-flex align-center">
        <v-icon class="mr-2" color="primary">mdi-gas-cylinder</v-icon>
        Balones Llenos (Normal / Premium)
        <v-spacer></v-spacer>
        <v-btn color="primary" @click="abrirModalNuevoProducto">
          <v-icon class="mr-1">mdi-plus</v-icon> Nuevo Producto
        </v-btn>
      </v-card-title>

      <v-divider class="my-2"></v-divider>

      <v-data-table
        :headers="headersProductos"
        :items="productosLlenosFiltradosOrdenados"
        class="elevation-1"
        density="comfortable"
        :sort-by="['cantidad']"
        :sort-desc="true"
      >
        <template #headers>
          <tr>
            <th class="font-weight-bold">Nombre</th>
            <th class="font-weight-bold">Tipo</th>
            <th class="font-weight-bold">Peso (kg)</th>
            <th class="font-weight-bold">Stock</th>
            <th class="font-weight-bold">Nivel</th>
          </tr>
        </template>
        <template #item.nivel_stock="{ item }">
          <v-chip :color="nivelColor(item.nivel_stock)" dark small>
            {{ item.nivel_stock }}
          </v-chip>
        </template>

        <template #item.acciones="{ item }">
          <v-btn icon color="primary" size="small" @click="editarProducto(item)">
            <v-icon size="18">mdi-pencil</v-icon>
          </v-btn>
          <v-btn icon color="red" size="small" @click="eliminarProducto(item)">
            <v-icon size="18">mdi-delete</v-icon>
          </v-btn>
        </template>
      </v-data-table>
    </v-card>

    <!-- ================================================================================================== -->
    <!-- ================================================================================================== -->
    <!-- Tabla Balones Vacíos -->
    <v-card class="pa-4">
      <v-card-title class="d-flex align-center">
        <v-icon class="mr-2" color="orange">mdi-bottle-soda</v-icon>
        Balones Vacíos
      </v-card-title>

      <v-divider class="my-2"></v-divider>

      <v-data-table
        :headers="headersProductosVacios"
        :items="productosVaciosFiltrados"
        class="elevation-1"
        density="comfortable"
      >
        <template #headers>
          <tr>
            <th class="font-weight-bold">Nombre</th>
            <th class="font-weight-bold">Tipo</th>
            <th class="font-weight-bold">Peso (kg)</th>
            <th class="font-weight-bold">Stock</th>
            <th class="font-weight-bold">Nivel</th>
          </tr>
        </template>
        <template #item.nivel_stock="{ item }">
          <v-chip :color="nivelColor(item.nivel_stock)" dark small>
            {{ item.nivel_stock }}
          </v-chip>
        </template>
      </v-data-table>
    </v-card> 

    

    <!-- ================================================================================================== -->
    <!-- ================================================================================================== -->

    <!-- Modal Nuevo/Editar Producto -->
  <!-- MODAL NUEVO / EDITAR PRODUCTO REDISEÑADO -->
    <v-dialog v-model="dialogProducto" max-width="350px">
      <v-card class="pa-4">
        <!-- Título con icono -->
        <v-card-title class="d-flex align-center">
          <v-icon color="primary" class="mr-2">mdi-gas-cylinder</v-icon>
          {{ esNuevoProducto ? 'Nuevo Producto' : 'Editar Producto' }}
        </v-card-title>

        <!-- Separador -->
        <v-divider class="my-2"></v-divider>

        <!-- Contenido del formulario -->
        <v-card-text>
          <v-text-field
            v-model="productoActual.nombre"
            label="Nombre del Producto"
            :rules="[v => !!v || 'Requerido']"
            variant="outlined"
            color="primary"
            class="mb-3"
          />

          <v-select
            v-model.number="productoActual.pesoKg"
            :items="pesosDisponibles"
            label="Peso (kg)"
            :rules="[v => !!v || 'Seleccione un peso']"
            @update:modelValue="ajustarTipoSegunPeso"
            variant="outlined"
            color="primary"
            class="mb-3"
          />

          <v-select
            v-model="productoActual.tipo"
            :items="tiposProductoFiltrados"
            item-title="nombre"
            item-value="id"
            label="Tipo"
            :rules="[v => !!v || 'Requerido']"
            :disabled="tipoBloqueado"
            variant="outlined"
            color="primary"
            class="mb-3"
          />
        </v-card-text>

        <!-- Acciones -->
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn variant="text" @click="dialogProducto = false">
            <v-icon class="mr-1">mdi-close</v-icon> Cancelar
          </v-btn>
          <v-btn color="primary" @click="guardarProducto">
            <v-icon class="mr-1">mdi-content-save</v-icon> Guardar
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

  </v-container>
</template>

<!-- ====================================================================================================================== -->
<!-- =================================================== SCRIPT =========================================================== -->

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import ProductoService from "../api/ProductoResource.js"

const TipoProductos = ref([]) 
const productos = ref([]) 
const dialogProducto = ref(false)
const esNuevoProducto = ref(true)
const productoActual = ref({
  Id: null,
  nombre: '',
  tipoproductoId: '',
  pesoKg: null,
})
const pesosDisponibles = [5, 10, 45]
const filtroNombre = ref('') 
const tipoBloqueado = ref(false) 
 
const headersProductos = [
  { title: 'Nombre', value: 'nombre', sortable: true },
  { title: 'Tipo', value: 'tipo', sortable: true },
  { title: 'Peso (kg)', value: 'pesoKg', sortable: true },
  { title: 'Stock', value: 'cantidad', sortable: true },
  { title: 'Nivel', value: 'nivel_stock', sortable: false },
  { title: 'Acciones', value: 'acciones', sortable: false },
]

const headersProductosVacios = [
  { title: 'Nombre', value: 'nombre', sortable: true },
  { title: 'Tipo', value: 'tipo', sortable: true },
  { title: 'Peso (kg)', value: 'pesoKg', sortable: true },
  { title: 'Stock', value: 'cantidad', sortable: true },
  { title: 'Nivel', value: 'nivel_stock', sortable: false },
]

const productosConStock = computed(() => {

  return productos.value.map(p => {

    const cantidad = p.cantidad ?? 0

    let nivel = ''

    if (cantidad < 5) 
      nivel = 'Agotándose'
    else if (cantidad <= 15)
      nivel = 'Bajo'
    else nivel = 'Suficiente'
    return {
      ...p,
      cantidad,
      nivel_stock: nivel,
    }
  })

})


const tiposProductoFiltrados = computed(() => {
  if (productoActual.value.pesoKg === 10) {
    return TipoProductos.value.filter(tp =>
      tp.nombre === 'Normal' || tp.nombre === 'Premium'
    )
  }
  return TipoProductos.value.filter(tp => tp.nombre === 'Normal')
})

const productosLlenos = computed(() =>
  productosConStock.value.filter(p => p.tipo !== 'Vacío')
)

const productosVacios = computed(() =>
  productosConStock.value.filter(p => p.tipo === 'Vacío')
)

const productosLlenosFiltradosOrdenados = computed(() =>
  productosLlenos.value
    .filter(p => p.nombre.toLowerCase().includes(filtroNombre.value.toLowerCase()))
    .sort((a, b) => b.cantidad - a.cantidad)
)

const productosVaciosFiltrados = computed(() => productosVacios.value)

onMounted(() => {
  cargarTipoProductos()
  cargarProductos()
})

function nivelColor(nivel) {
  if (nivel === 'Agotándose') return 'red'
  if (nivel === 'Bajo') return 'orange'
  return 'green'
}

async function cargarTipoProductos() {
  try {
    const res = await ProductoService.listarTipoProductos()
    TipoProductos.value = res.data
    console.log("Tipo productos cargados:", TipoProductos.value)
  } catch (err) {
    console.error("Error al cargar tipo productos:", err)
  }
}

async function cargarProductos() {
  try {
    const res = await ProductoService.listarProductos()
    productos.value = res.data
    console.log("Productos cargados:", productos.value)
  } catch (err) {
    console.error("Error al cargar productos:", err)
  }
}

function abrirModalNuevoProducto() {
  esNuevoProducto.value = true
  productoActual.value = { id: null, nombre: '', tipo: '', pesoKg: null }
  tipoBloqueado.value = false
  dialogProducto.value = true
}

function editarProducto(item) {
  esNuevoProducto.value = false
  productoActual.value = {
    id: item.id,
    nombre: item.nombre,
    tipo: item.tipo,
    pesoKg: item.pesoKg,
  }
  ajustarTipoSegunPeso(item.pesoKg)
  dialogProducto.value = true
}


function ajustarTipoSegunPeso(peso) {
  if (peso === 5 || peso === 45) {
    productoActual.value.tipo = 'Normal'
    tipoBloqueado.value = true
  } else {
    tipoBloqueado.value = false
  }
}

async function guardarProducto() {
  if (!productoActual.value.nombre || !productoActual.value.tipo || !productoActual.value.pesoKg) {
    alert('Complete todos los campos correctamente.')
    return
  }

  try {
    if (esNuevoProducto.value) {
      await ProductoService.save({
        nombre: productoActual.value.nombre,
        tipo: productoActual.value.tipo,
        pesoKg: productoActual.value.pesoKg,
      })
    } else {
      await ProductoService.update(productoActual.value.id, {
        nombre: productoActual.value.nombre,
        tipo: productoActual.value.tipo,
        pesoKg: productoActual.value.pesoKg,
      })
    }
    dialogProducto.value = false
    cargarProductos()
  } catch (err) {
    console.error("Error al guardar producto:", err)
    alert("Error al guardar producto.")
  }
}

async function eliminarProducto(item) {
  if (!confirm(`¿Eliminar producto ${item.nombre}?`)) return

  try {
    await ProductoService.delete(item.id_producto)
    cargarProductos()
  } catch (err) {
    console.error("Error al eliminar producto:", err)
    alert("Error al eliminar producto.")
  }
}


</script>
