<template>
  <v-container>
    <h1>Pedidos BonberGas</h1>

    <!-- FILTROS -->
    <v-row class="mb-4" align="center">
      <v-col cols="12" md="3">
        <v-text-field
          v-model="busquedaCliente"
          label="Buscar cliente"
          clearable
        />
      </v-col>
      <v-col cols="12" md="3">
        <v-select
          v-model="filtroEstado"
          :items="['Todos', 'Pendiente', 'Entregado', 'Cobrado']"
          label="Estado"
          clearable
        />
      </v-col>
      <v-col cols="12" md="3">
        <v-select
          v-model="filtroPago"
          :items="['Todos', 'Contado', 'Fiado']"
          label="Forma de pago"
          clearable
        />
      </v-col>
      <v-col cols="12" md="3" class="text-right">
        <v-btn color="primary" @click="abrirModalNuevoPedido">
          + Nuevo Pedido
        </v-btn>
      </v-col>
    </v-row>

    <!-- TABLA PRINCIPAL DE PEDIDOS -->
    <v-data-table
      :headers="headers"
      :items="pedidosFiltrados"
      item-value="id_pedido"
      class="elevation-1"
      dense
    >
      <template #item.estado="{ item }">
        <v-chip :color="colorEstado(item.estado)" dark>{{ item.estado }}</v-chip>
      </template>

      <template #item.monto_total="{ item }">
        S/ {{ item.monto_total.toFixed(2) }}
      </template>

      <template #item.acciones="{ item }">
        <v-btn small color="primary" @click="abrirModalEditarPedido(item)">
          Ver / Editar
        </v-btn>
      </template>
    </v-data-table>

    <!-- MODAL PARA CREAR / EDITAR PEDIDO -->
    <v-dialog v-model="dialogPedido" max-width="900px">
      <v-card>
        <v-card-title>
          {{ esNuevoPedido ? 'Nuevo Pedido' : 'Editar Pedido' }}
        </v-card-title>

        <v-card-text>
          <v-row>
            <v-col cols="12" md="6">
              <v-autocomplete
                v-model="pedidoActual.id_cliente"
                :items="clientes"
                item-title="nombre"
                item-value="id"
                label="Cliente"
                :rules="[v => !!v || 'Debe seleccionar un cliente']"
                clearable
                :disabled="!esNuevoPedido"
                hint="No se puede cambiar cliente en edición"
              />
            </v-col>

            <v-col cols="12" md="3">
              <v-select
                v-model="pedidoActual.tipo_pago"
                :items="['Contado', 'Fiado']"
                label="Forma de pago"
                :rules="[v => !!v || 'Debe seleccionar forma de pago']"
                clearable
              />
            </v-col>

            <v-col cols="12" md="3">
              <v-text-field
                v-model.number="pedidoActual.pago_inicial"
                type="number"
                min="0"
                label="Pago inicial"
              />
            </v-col>
          </v-row>

          <v-row class="mb-3">
            <v-col cols="12">
              <v-textarea
                v-model="pedidoActual.observaciones"
                label="Observaciones"
                rows="2"
              />
            </v-col>
          </v-row>

          <h3>Productos</h3>

          <div v-for="(detalle, i) in detallesPedido" :key="i" class="mb-3">
            <v-row align="center">
              <v-col cols="5">
                <v-autocomplete
                  v-model="detalle.id_producto"
                  :items="productosConDetalle"
                  item-title="detalle"
                  item-value="id"
                  label="Producto"
                  :rules="[v => !!v || 'Seleccione producto']"
                  clearable
                />
              </v-col>

              <v-col cols="2">
                <v-text-field
                  v-model.number="detalle.cantidad"
                  type="number"
                  min="1"
                  label="Cantidad"
                  :rules="[v => v > 0 || 'Cantidad debe ser mayor a 0']"
                />
              </v-col>

              <v-col cols="3">
                <v-text-field
                  v-model.number="detalle.precio_unitario"
                  type="number"
                  min="0"
                  label="Precio Unitario"
                  :rules="[v => v >= 0 || 'Precio no puede ser negativo']"
                />
              </v-col>

              <v-col cols="2" class="text-center">
                <v-btn
                  icon
                  color="red"
                  @click="eliminarDetalle(i)"
                  :disabled="detallesPedido.length === 1"
                >
                  <v-icon>mdi-delete</v-icon>
                </v-btn>
              </v-col>
            </v-row>
          </div>

          <v-btn color="secondary" @click="agregarDetalle">
            + Agregar Producto
          </v-btn>

          <div class="mt-4 text-right">
            <strong>Total: S/ {{ totalDetalles.toFixed(2) }}</strong>
          </div>
        </v-card-text>

        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn text @click="cerrarModal">Cancelar</v-btn>
          <v-btn color="primary" @click="guardarPedido">Guardar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup>
import { ref, computed } from 'vue'

// VARIABLES DE FILTROS
const busquedaCliente = ref('')
const filtroEstado = ref('Todos')
const filtroPago = ref('Todos')

// DIALOGO Y MODO DE EDICIÓN
const dialogPedido = ref(false)
const esNuevoPedido = ref(true)

// DATOS SIMULADOS CLIENTES
const clientes = ref([
  { id: 1, nombre: 'Juan Pérez' },
  { id: 2, nombre: 'María García' },
])

// DATOS SIMULADOS PRODUCTOS
const productos = ref([
  { id: 1, nombre: 'Gas 10kg', marca: 'SolGas', tipo: 'GLP', peso_kg: 10 },
  { id: 2, nombre: 'Gas 45kg', marca: 'SolGas', tipo: 'GLP', peso_kg: 45 },
  { id: 3, nombre: 'Gas BonberGas 5kg', marca: 'BonberGas', tipo: 'GLP', peso_kg: 5 },
])

// PARA MOSTRAR CON DETALLE
const productosConDetalle = computed(() =>
  productos.value.map(p => ({
    ...p,
    detalle: `${p.nombre} - ${p.marca} - ${p.tipo} - ${p.peso_kg}kg`,
  }))
)

// PEDIDOS SIMULADOS
const pedidos = ref([
  {
    id_pedido: 1,
    id_cliente: 1,
    cliente: 'Juan Pérez',
    tipo_pago: 'Contado',
    pago_inicial: 0,
    monto_total: 90,
    estado: 'Pendiente',
    observaciones: '',
    detalles: [
      { id_producto: 1, nombre_producto: 'Gas 10kg', cantidad: 2, precio_unitario: 45 },
    ],
  },
])

// CABECERAS TABLA
const headers = [
  { title: 'Cliente', key: 'cliente' },
  { title: 'Forma Pago', key: 'tipo_pago' },
  { title: 'Estado', key: 'estado' },
  { title: 'Total', key: 'monto_total' },
  { title: 'Acciones', key: 'acciones', sortable: false },
]

// PEDIDO ACTUAL PARA EDICION O CREACION
const pedidoActual = ref({
  id_pedido: null,
  id_cliente: null,
  tipo_pago: '',
  pago_inicial: 0,
  monto_total: 0,
  estado: 'Pendiente',
  observaciones: '',
  detalles: [],
})

// COPIA PARA DETALLES QUE EDITAMOS EN EL MODAL
const detallesPedido = ref([])

// TOTAL DE LOS DETALLES
const totalDetalles = computed(() => {
  return detallesPedido.value.reduce((acc, det) => {
    if (det.cantidad && det.precio_unitario)
      return acc + det.cantidad * det.precio_unitario
    return acc
  }, 0)
})

// FUNCIONES PARA ABRIR MODAL
function abrirModalNuevoPedido() {
  esNuevoPedido.value = true
  pedidoActual.value = {
    id_pedido: null,
    id_cliente: null,
    tipo_pago: '',
    pago_inicial: 0,
    monto_total: 0,
    estado: 'Pendiente',
    observaciones: '',
    detalles: [],
  }
  detallesPedido.value = [
    { id_producto: null, cantidad: 1, precio_unitario: 0 },
  ]
  dialogPedido.value = true
}

function abrirModalEditarPedido(pedido) {
  esNuevoPedido.value = false
  pedidoActual.value = { ...pedido }
  detallesPedido.value = pedido.detalles.map(d => ({ ...d }))
  dialogPedido.value = true
}

// AGREGAR / ELIMINAR PRODUCTOS
function agregarDetalle() {
  detallesPedido.value.push({ id_producto: null, cantidad: 1, precio_unitario: 0 })
}

function eliminarDetalle(index) {
  if (detallesPedido.value.length > 1) detallesPedido.value.splice(index, 1)
}

// CERRAR MODAL Y LIMPIAR
function cerrarModal() {
  dialogPedido.value = false
  pedidoActual.value = {}
  detallesPedido.value = []
}

// GUARDAR PEDIDO NUEVO O EDITADO
function guardarPedido() {
  // Validar cliente y forma de pago
  if (!pedidoActual.value.id_cliente) {
    alert('Debe seleccionar un cliente')
    return
  }
  if (!pedidoActual.value.tipo_pago) {
    alert('Debe seleccionar forma de pago')
    return
  }

  // Validar detalles productos
  for (const det of detallesPedido.value) {
    if (!det.id_producto) {
      alert('Seleccione producto en todos los detalles')
      return
    }
    if (!det.cantidad || det.cantidad <= 0) {
      alert('Cantidad inválida en detalles')
      return
    }
    if (det.precio_unitario === null || det.precio_unitario < 0) {
      alert('Precio unitario inválido en detalles')
      return
    }
  }

  // Calcular total
  const total = detallesPedido.value.reduce((acc, d) => acc + d.cantidad * d.precio_unitario, 0)

  if (esNuevoPedido.value) {
    // Nuevo pedido
    const clienteObj = clientes.value.find(c => c.id === pedidoActual.value.id_cliente)
    pedidos.value.push({
      id_pedido: pedidos.value.length + 1,
      id_cliente: pedidoActual.value.id_cliente,
      cliente: clienteObj ? clienteObj.nombre : 'Desconocido',
      tipo_pago: pedidoActual.value.tipo_pago,
      pago_inicial: pedidoActual.value.pago_inicial || 0,
      monto_total: total,
      estado: pedidoActual.value.estado || 'Pendiente',
      observaciones: pedidoActual.value.observaciones || '',
      detalles: detallesPedido.value.map(det => {
        const prod = productos.value.find(p => p.id === det.id_producto)
        return {
          id_producto: det.id_producto,
          nombre_producto: prod ? prod.nombre : 'Desconocido',
          cantidad: det.cantidad,
          precio_unitario: det.precio_unitario,
        }
      }),
    })
  } else {
    // Editar pedido existente
    const index = pedidos.value.findIndex(p => p.id_pedido === pedidoActual.value.id_pedido)
    if (index !== -1) {
      pedidos.value[index].tipo_pago = pedidoActual.value.tipo_pago
      pedidos.value[index].pago_inicial = pedidoActual.value.pago_inicial || 0
      pedidos.value[index].observaciones = pedidoActual.value.observaciones || ''
      pedidos.value[index].monto_total = total
      pedidos.value[index].detalles = detallesPedido.value.map(det => {
        const prod = productos.value.find(p => p.id === det.id_producto)
        return {
          id_producto: det.id_producto,
          nombre_producto: prod ? prod.nombre : 'Desconocido',
          cantidad: det.cantidad,
          precio_unitario: det.precio_unitario,
        }
      })
    }
  }

  cerrarModal()
}

// COLOR DE CHIP POR ESTADO
function colorEstado(estado) {
  switch (estado) {
    case 'Pendiente':
      return 'orange'
    case 'Entregado':
      return 'green'
    case 'Cobrado':
      return 'blue'
    default:
      return 'grey'
  }
}

// FILTRO DE PEDIDOS SEGÚN INPUTS
const pedidosFiltrados = computed(() => {
  return pedidos.value.filter(p => {
    const clienteOk = p.cliente.toLowerCase().includes(busquedaCliente.value.toLowerCase())
    const estadoOk = filtroEstado.value === 'Todos' || p.estado === filtroEstado.value
    const pagoOk = filtroPago.value === 'Todos' || p.tipo_pago === filtroPago.value
    return clienteOk && estadoOk && pagoOk
  })
})
</script>
