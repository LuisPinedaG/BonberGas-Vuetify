<template>
  <v-container fluid class="compras-container">
    <!-- HEADER CON GRADIENTE -->
    <div class="page-header">
      <div class="d-flex align-center justify-space-between">
        <div class="d-flex align-center">
          <div class="header-icon">
            <v-icon size="40" color="white">mdi-cart-variant</v-icon>
          </div>
          <div class="ml-4">
            <h1 class="text-h4 font-weight-bold text-white mb-1">
              Compras a Proveedores
            </h1>
            <p class="text-white-70 mb-0">Gestiona tus órdenes de compra y pagos</p>
          </div>
        </div>
        <v-btn
          color="white"
          variant="elevated"
          size="large"
          prepend-icon="mdi-plus-circle"
          @click="abrirModalNuevaCompra"
          :loading="cargando"
          class="nueva-compra-btn"
        >
          Nueva Compra
        </v-btn>
      </div>
    </div>
          
    <!-- FILTROS CON DISEÑO MEJORADO -->
    <v-card class="filtros-card" elevation="0">
      <v-card-text>
        <v-row align="center" dense>
          <v-col cols="12" md="3">
            <div class="filter-label">Proveedor</div>
            <v-autocomplete
              v-model="filtroProveedor"
              :items="proveedores"
              item-title="nombre"
              item-value="id"
              placeholder="Todos los proveedores"
              clearable
              dense
              hide-details
              variant="outlined"
              prepend-inner-icon="mdi-account-tie"
            />
          </v-col>

          <v-col cols="12" md="3">
            <div class="filter-label">Estado</div>
            <v-select
              v-model="filtroEstado"
              :items="[{ id_estado: 0, nombre: 'Todos' }, ...estadosCompra]"
              item-title="nombre"
              item-value="id_estado"
              placeholder="Todos los estados"
              clearable
              dense
              hide-details
              variant="outlined"
              prepend-inner-icon="mdi-filter-variant"
            />
          </v-col>

          <v-col cols="12" md="3">
            <div class="filter-label">N° de Compra</div>
            <v-text-field
              v-model="filtroNumeroCompra"
              placeholder="Buscar..."
              clearable
              dense
              hide-details
              variant="outlined"
              prepend-inner-icon="mdi-magnify"
            />
          </v-col>

          <v-col cols="12" md="3">
            <div class="filter-label">&nbsp;</div>
            <v-btn
              variant="text"
              color="primary"
              block
              @click="limpiarFiltros"
              prepend-icon="mdi-filter-remove"
            >
              Limpiar Filtros
            </v-btn>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- TABLA DE COMPRAS MEJORADA -->
    <v-card class="tabla-card" elevation="0">
      <v-data-table
        :headers="headers"
        :items="comprasFiltradas"
        :loading="cargando"
        loading-text="Cargando compras..."
        item-value="id"
        class="tabla-moderna"
        items-per-page="10"
      >
        <template #loading>
          <v-skeleton-loader type="table-row@5"></v-skeleton-loader>
        </template>

        <template #item.numero_compra="{ item }">
          <div class="numero-compra-cell">
            <v-icon size="20" color="primary" class="mr-2">mdi-file-document</v-icon>
            <strong>{{ item.serie }}-{{ item.correlativo }}</strong>
          </div>
        </template>

        <template #item.proveedor="{ item }">
          <div class="proveedor-cell">
            <v-avatar color="primary" size="32" class="mr-2">
              <span class="text-white text-caption">{{ obtenerIniciales(item.proveedor) }}</span>
            </v-avatar>
            <span class="font-weight-medium">{{ item.proveedor }}</span>
          </div>
        </template>

        <template #item.estado="{ item }">
          <v-chip
            :color="obtenerColorEstado(item.estadoId)"
            variant="flat"
            size="small"
            class="estado-chip"
          >
            <v-icon start size="16">{{ obtenerIconoEstado(item.estadoId) }}</v-icon>
            {{ item.estado }}
          </v-chip>
        </template>

        <template #item.fechaRegistro="{ item }">
          <div class="fecha-cell">
            <v-icon size="18" color="grey-darken-1" class="mr-1">mdi-calendar</v-icon>
            <span>{{ formatearFecha(item.fechaRegistro) }}</span>
          </div>
        </template>

        <template #item.monto_total="{ item }">
          <div class="monto-cell">
            <span class="monto-label">S/</span>
            <span class="monto-valor">{{ item.montoTotal.toFixed(2) }}</span>
          </div>
        </template>

        <template #item.pago_inicial="{ item }">
          <div class="monto-cell secondary">
            <span class="monto-label">S/</span>
            <span class="monto-valor">{{ item.pagoInicial.toFixed(2) }}</span>
          </div>
        </template>

        <template #item.saldo="{ item }">
          <v-chip
            :color="calcularSaldo(item) > 0 ? 'warning' : 'success'"
            variant="flat"
            size="small"
            class="saldo-chip"
          >
            <v-icon start size="16">
              {{ calcularSaldo(item) > 0 ? 'mdi-alert-circle' : 'mdi-check-circle' }}
            </v-icon>
            S/ {{ calcularSaldo(item).toFixed(2) }}
          </v-chip>
        </template>

        <template #item.acciones="{ item }">
          <div class="acciones-cell">
            <v-tooltip text="Ver detalles" location="top">
              <template v-slot:activator="{ props }">
                <v-btn
                  v-bind="props"
                  icon
                  size="small"
                  variant="text"
                  color="primary"
                  @click="abrirModalVerCompra(item)"
                >
                  <v-icon size="20">mdi-eye</v-icon>
                </v-btn>
              </template>
            </v-tooltip>

            <v-tooltip text="Anular compra" location="top" v-if="item.estadoId !== 3">
              <template v-slot:activator="{ props }">
                <v-btn
                  v-bind="props"
                  icon
                  size="small"
                  variant="text"
                  color="red"
                  @click="confirmarAnulacion(item)"
                >
                  <v-icon size="20">mdi-cancel</v-icon>
                </v-btn>
              </template>
            </v-tooltip>
          </div>
        </template>

        <template #no-data>
          <div class="no-data-container">
            <v-icon size="80" color="grey-lighten-2">mdi-package-variant</v-icon>
            <h3 class="text-h6 mt-4 text-grey">No hay compras registradas</h3>
            <p class="text-grey-darken-1">Comienza creando una nueva compra</p>
          </div>
        </template>
      </v-data-table>
    </v-card>

    <!-- MODAL MEJORADO -->
    <v-dialog v-model="dialogCompra" max-width="1200px" persistent scrollable>
      <v-card class="modal-compra">
        <!-- HEADER DEL MODAL -->
        <div class="modal-header">
          <div class="d-flex align-center justify-space-between w-100">
            <div class="d-flex align-center">
              <v-avatar color="white" size="48">
                <v-icon color="primary" size="28">mdi-cart-plus</v-icon>
              </v-avatar>
              <div class="ml-4">
                <h2 class="text-h5 font-weight-bold text-white mb-1">
                  {{ tituloModal }}
                </h2>
                <p class="text-white-70 mb-0">
                  {{ compraActual.serie }}-{{ compraActual.correlativo }}
                </p>
              </div>
            </div>
            
            <v-chip
              :color="estadoAutomatico === 'Completado' ? 'success' : 'warning'"
              variant="flat"
              size="large"
              class="estado-modal-chip"
            >
              <v-icon start>
                {{ estadoAutomatico === 'Completado' ? 'mdi-check-circle' : 'mdi-clock-outline' }}
              </v-icon>
              {{ estadoAutomatico }}
            </v-chip>
          </div>
        </div>

        <v-divider></v-divider>

        <!-- CONTENIDO DEL MODAL -->
        <v-card-text class="modal-content">
          <!-- INFORMACIÓN BÁSICA -->
          <div class="seccion-card">
            <h3 class="seccion-titulo">
              <v-icon color="primary" class="mr-2">mdi-information</v-icon>
              Información Básica
            </h3>
            
            <v-row dense class="mt-2">
              <v-col cols="12" md="4">
                <v-autocomplete
                  v-model="compraActual.proveedorId"
                  :items="proveedores"
                  item-title="nombre"
                  item-value="id"
                  label="Proveedor *"
                  :rules="[v => !!v || 'Seleccione un proveedor']"
                  clearable
                  :disabled="!esNuevaCompra || soloLectura"
                  variant="outlined"
                  density="comfortable"
                  prepend-inner-icon="mdi-account-tie"
                />
              </v-col>

              <v-col cols="12" md="8">
                <v-textarea
                  v-model="compraActual.observaciones"
                  label="Observaciones"
                  rows="2"
                  :readonly="soloLectura"
                  variant="outlined"
                  auto-grow
                  density="comfortable"
                  prepend-inner-icon="mdi-note-text"
                />
              </v-col>
            </v-row>
          </div>

          <!-- DETALLE DE PRODUCTOS -->
          <div class="seccion-card mt-4">
            <div class="d-flex align-center justify-space-between mb-3">
              <h3 class="seccion-titulo mb-0">
                <v-icon color="primary" class="mr-2">mdi-package-variant</v-icon>
                Detalle de Productos
              </h3>
              
              <v-btn
                v-if="!soloLectura"
                variant="tonal"
                color="primary"
                prepend-icon="mdi-plus"
                size="small"
                @click="agregarDetalle"
              >
                Agregar Producto
              </v-btn>
            </div>

            <div class="tabla-productos">
              <div class="tabla-productos-header">
                <div class="col-producto">Producto</div>
                <div class="col-cantidad">Cantidad</div>
                <div class="col-vacios">Vacíos</div>
                <div class="col-precio">Precio Unit.</div>
                <div class="col-subtotal">Subtotal</div>
                <div v-if="!soloLectura" class="col-accion">Acción</div>
              </div>

              <div 
                v-for="(detalle, i) in detallesCompra" 
                :key="i"
                class="tabla-productos-row"
              >
                <div class="col-producto">
                  <v-autocomplete
                    v-model="detalle.productoId"
                    :items="productosConDetalle"
                    item-title="detalle"
                    item-value="id"
                    clearable
                    :readonly="soloLectura"
                    variant="outlined"
                    density="compact"
                    hide-details
                  />
                </div>

                <div class="col-cantidad">
                  <v-text-field
                    v-model.number="detalle.cantidad"
                    type="number"
                    min="1"
                    :readonly="soloLectura"
                    variant="outlined"
                    density="compact"
                    hide-details
                  />
                </div>

                <div class="col-vacios">
                  <v-text-field
                    v-model.number="detalle.cantidadVacioEntregado"
                    type="number"
                    min="0"
                    :readonly="soloLectura"
                    variant="outlined"
                    density="compact"
                    hide-details
                    :disabled="isProductoVacio(detalle.productoId)"
                    :class="{
                      'campo-error': detalle.cantidadVacioEntregado > detalle.cantidad,
                      'campo-success': !isProductoVacio(detalle.productoId) && detalle.cantidadVacioEntregado === detalle.cantidad
                    }"
                  />
                </div>

                <div class="col-precio">
                  <v-text-field
                    v-model.number="detalle.precioUnitario"
                    type="number"
                    min="0"
                    step="0.01"
                    :readonly="soloLectura"
                    variant="outlined"
                    density="compact"
                    hide-details
                    prefix="S/"
                  />
                </div>

                <div class="col-subtotal">
                  <div class="subtotal-display">
                    S/ {{ calcularSubtotal(detalle).toFixed(2) }}
                  </div>
                </div>

                <div v-if="!soloLectura" class="col-accion">
                  <v-btn 
                    icon 
                    size="small"
                    variant="text"
                    color="red"
                    @click="eliminarDetalle(i)" 
                    :disabled="detallesCompra.length === 1"
                  >
                    <v-icon size="20">mdi-delete</v-icon>
                  </v-btn>
                </div>
              </div>
            </div>
          </div>

          <!-- RESUMEN FINANCIERO -->
          <div class="resumen-financiero mt-4">
            <v-row>
              <v-col cols="12" md="6">
                <div class="info-box">
                  <v-icon color="info" size="40">mdi-information-outline</v-icon>
                  <div class="ml-3">
                    <div class="info-label">Total de productos</div>
                    <div class="info-value">{{ detallesCompra.length }}</div>
                  </div>
                </div>
              </v-col>

              <v-col cols="12" md="6">
                <div class="resumen-totales">
                  <div class="total-row">
                    <span class="total-label">Monto Total:</span>
                    <span class="total-value primary">S/ {{ totalDetalles.toFixed(2) }}</span>
                  </div>

                  <v-divider class="my-2"></v-divider>

                  <div class="pago-inicial-input">
                    <v-text-field
                      v-model.number="compraActual.pagoInicial"
                      type="number"
                      min="0"
                      step="0.01"
                      label="Pago Inicial"
                      :readonly="soloLectura"
                      variant="outlined"
                      density="comfortable"
                      hide-details="auto"
                      prefix="S/"
                      :class="{
                        'campo-error': compraActual.pagoInicial > totalDetalles,
                        'campo-success': compraActual.pagoInicial === totalDetalles
                      }"
                    />
                  </div>

                  <v-divider class="my-2"></v-divider>

                  <div class="total-row saldo-row">
                    <span class="total-label">Saldo Pendiente:</span>
                    <span :class="['total-value', saldo > 0 ? 'warning' : 'success']">
                      S/ {{ saldo.toFixed(2) }}
                    </span>
                  </div>
                </div>
              </v-col>
            </v-row>
          </div>
        </v-card-text>

        <v-divider></v-divider>

        <!-- FOOTER DEL MODAL -->
        <v-card-actions class="modal-footer">
          <v-spacer></v-spacer>
          <v-btn
            variant="text"
            size="large"
            @click="cerrarModal"
            :disabled="guardando"
          >
            Cancelar
          </v-btn>
          <v-btn
            v-if="!soloLectura"
            color="primary"
            size="large"
            variant="elevated"
            @click="confirmarGuardar"
            :loading="guardando"
            prepend-icon="mdi-content-save"
          >
            Guardar Compra
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- DIALOG DE CONFIRMACIÓN MODERNO -->
    <v-dialog v-model="dialogConfirmacion" max-width="500px">
      <v-card class="dialog-confirmacion">
        <div :class="['dialog-header', confirmacion.color]">
          <v-icon size="48" color="white">{{ confirmacion.icon }}</v-icon>
        </div>

        <v-card-title class="text-h6 text-center pt-6">
          {{ confirmacion.titulo }}
        </v-card-title>

        <v-card-text class="text-center">
          <p class="text-body-1">{{ confirmacion.mensaje }}</p>
          
          <v-textarea
            v-if="confirmacion.requiereMotivo"
            v-model="motivoAnulacion"
            label="Motivo *"
            rows="3"
            variant="outlined"
            class="mt-4"
            :rules="[v => !!v || 'El motivo es requerido']"
          />
        </v-card-text>

        <v-card-actions class="pb-6 px-6">
          <v-btn
            variant="text"
            size="large"
            block
            @click="dialogConfirmacion = false"
          >
            Cancelar
          </v-btn>
          <v-btn
            :color="confirmacion.color"
            size="large"
            variant="elevated"
            block
            @click="confirmacion.accion"
            :loading="guardando"
          >
            {{ confirmacion.textoBoton }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- SNACKBAR MEJORADO -->
    <v-snackbar
      v-model="snackbar.show"
      :color="snackbar.color"
      :timeout="snackbar.timeout"
      location="top right"
      class="snackbar-custom"
    >
      <div class="d-flex align-center">
        <v-icon class="mr-3" size="24">{{ snackbar.icon }}</v-icon>
        <span class="text-body-1">{{ snackbar.message }}</span>
      </div>
      <template v-slot:actions>
        <v-btn
          variant="text"
          icon
          @click="snackbar.show = false"
        >
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </template>
    </v-snackbar>

  </v-container>
</template>
 
<script setup>
import { ref, computed, onMounted } from 'vue'
import ProductoResource from '../api/ProductoResource.js'
import ProveedorResource from '../api/ProveedorResource.js'
import CompraResource from '../api/CompraResource.js'

// ========== ESTADO ==========
const proveedores = ref([])
const productos = ref([])
const compras = ref([])
const cargando = ref(false)
const guardando = ref(false)

const estadosCompra = ref([
  { id_estado: 1, nombre: 'Por Concluir' },
  { id_estado: 2, nombre: 'Completado' },
  { id_estado: 3, nombre: 'Anulado' },
])

// ========== MODAL ==========
const dialogCompra = ref(false)
const esNuevaCompra = ref(true)
const soloLectura = ref(false)
const compraActual = ref({})
const detallesCompra = ref([])

// ========== FILTROS ==========
const filtroProveedor = ref(null)
const filtroEstado = ref(0)
const filtroNumeroCompra = ref('')

// ========== CONFIRMACIÓN ==========
const dialogConfirmacion = ref(false)
const motivoAnulacion = ref('')
const confirmacion = ref({
  titulo: '',
  mensaje: '',
  color: 'primary',
  icon: 'mdi-help-circle',
  textoBoton: 'Confirmar',
  accion: () => {},
  requiereMotivo: false
})

// ========== SNACKBAR ==========
const snackbar = ref({
  show: false,
  message: '',
  color: 'success',
  icon: 'mdi-check-circle',
  timeout: 3000
})

// ========== HEADERS TABLA ==========
const headers = [
  { title: 'N° Compra', value: 'numero_compra', sortable: true },
  { title: 'Proveedor', value: 'proveedor', sortable: true },
  { title: 'Estado', value: 'estado', sortable: true },
  { title: 'Fecha', value: 'fechaRegistro', sortable: true },
  { title: 'Monto Total', value: 'monto_total', sortable: true },
  { title: 'Pago Inicial', value: 'pago_inicial', sortable: true },
  { title: 'Saldo', value: 'saldo', sortable: true },
  { title: 'Acciones', value: 'acciones', sortable: false, align: 'center' },
]

// ========== COMPUTED ==========
const productosConDetalle = computed(() =>
  productos.value.map(p => ({
    ...p,
    detalle: `${p.nombre} - ${p.tipo} - ${p.pesoKg}kg`,
  }))
)

const comprasFiltradas = computed(() =>
  compras.value.filter(c =>
    (!filtroProveedor.value || c.proveedorId === filtroProveedor.value) &&
    (filtroEstado.value === 0 || c.estadoId === filtroEstado.value) &&
    (!filtroNumeroCompra.value || `${c.serie}-${c.correlativo}`.includes(filtroNumeroCompra.value))
  )
)

const totalDetalles = computed(() =>
  detallesCompra.value.reduce((acc, d) => acc + calcularSubtotal(d), 0)
)

const saldo = computed(() => totalDetalles.value - (compraActual.value.pagoInicial || 0))

const tituloModal = computed(() => {
  if (esNuevaCompra.value) return 'Nueva Compra'
  return 'Ver Compra'
})

const estadoAutomatico = computed(() => {
  const vaciosCorrectos = detallesCompra.value.every(det => {
    const prod = productosConDetalle.value.find(p => p.id === det.productoId)
    if (!prod) return false
    if (isProductoVacio(det.productoId)) return true
    return det.cantidad === det.cantidadVacioEntregado
  })

  const pagoCorrecto = compraActual.value.pagoInicial === totalDetalles.value

  return vaciosCorrectos && pagoCorrecto ? 'Completado' : 'Por Concluir'
})

// ========== FUNCIONES AUXILIARES ==========
function calcularSubtotal(detalle) {
  return (detalle.cantidad || 0) * (detalle.precioUnitario || 0)
}

function calcularSaldo(compra) {
  return compra.montoTotal - compra.pagoInicial
}

function obtenerColorEstado(estadoId) {
  const colores = {
    1: 'warning',
    2: 'success',
    3: 'error'
  }
  return colores[estadoId] || 'grey'
}

function obtenerIconoEstado(estadoId) {
  const iconos = {
    1: 'mdi-clock-outline',
    2: 'mdi-check-circle',
    3: 'mdi-cancel'
  }
  return iconos[estadoId] || 'mdi-help-circle'
}

function obtenerIniciales(nombre) {
  return nombre
    .split(' ')
    .map(n => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase()
}

function formatearFecha(fecha) {
  if (!fecha) return '-'
  const date = new Date(fecha)
  return date.toLocaleDateString('es-PE', { 
    day: '2-digit', 
    month: '2-digit', 
    year: 'numeric' 
  })
}

function isProductoVacio(productoId) {
  const prod = productosConDetalle.value.find(p => p.id === productoId)
  return prod ? prod.tipo === 'Vacío' : false
}

function mostrarNotificacion(mensaje, tipo = 'success') {
  const configuraciones = {
    success: { color: 'success', icon: 'mdi-check-circle' },
    error: { color: 'error', icon: 'mdi-alert-circle' },
    warning: { color: 'warning', icon: 'mdi-alert' },
    info: { color: 'info', icon: 'mdi-information' }
  }

  const config = configuraciones[tipo] || configuraciones.info

  snackbar.value = {
    show: true,
    message: mensaje,
    color: config.color,
    icon: config.icon,
    timeout: 4000
  }
}

function limpiarFiltros() {
  filtroProveedor.value = null
  filtroEstado.value = 0
  filtroNumeroCompra.value = ''
}

// ========== CARGA DE DATOS ==========
async function cargarData() {
  cargando.value = true
  try {
    const [proveedoresRes, productosRes, comprasRes] = await Promise.all([
      ProveedorResource.listarProveedores(),
      ProductoResource.listarProductos(),
      CompraResource.listarCompras()
    ])
    
    proveedores.value = proveedoresRes.data
    productos.value = productosRes.data
    compras.value = comprasRes.data
    
  } catch (error) {
    console.error('Error al cargar datos:', error)
    mostrarNotificacion('Error al cargar los datos', 'error')
  } finally {
    cargando.value = false
  }
}

// ========== MODAL NUEVA COMPRA ==========
function abrirModalNuevaCompra() {
  esNuevaCompra.value = true
  soloLectura.value = false
  
  const serie = 'C001'
  const ultimoCorrelativo = compras.value
    .filter(c => c.serie === serie)
    .map(c => parseInt(c.correlativo))
    .sort((a, b) => b - a)[0] || 0
  const correlativo = (ultimoCorrelativo + 1).toString().padStart(8, '0')

  compraActual.value = {
    id: null,
    serie,
    correlativo,
    proveedorId: null,
    estadoId: null,
    pagoInicial: 0,
    montoTotal: 0,
    observaciones: ''
  }

  detallesCompra.value = [{ 
    productoId: null, 
    cantidad: 1, 
    precioUnitario: 0, 
    cantidadVacioEntregado: 0 
  }]
  
  dialogCompra.value = true
}

// ========== MODAL VER COMPRA ==========
async function abrirModalVerCompra(compra) {
  cargando.value = true
  try {
    esNuevaCompra.value = false
    soloLectura.value = true
    
    const res = await CompraResource.obtenerCompraPorId(compra.id)
    compraActual.value = res.data
    detallesCompra.value = res.data.detalles || []
    
    dialogCompra.value = true
  } catch (error) {
    console.error('Error al cargar compra:', error)
    mostrarNotificacion('Error al cargar la compra', 'error')
  } finally {
    cargando.value = false
  }
}

// ========== DETALLES ==========
function agregarDetalle() {
  detallesCompra.value.push({ 
    productoId: null, 
    cantidad: 1, 
    precioUnitario: 0, 
    cantidadVacioEntregado: 0 
  })
}

function eliminarDetalle(i) {
  if (detallesCompra.value.length > 1) {
    detallesCompra.value.splice(i, 1)
  } else {
    mostrarNotificacion('Debe haber al menos un producto', 'warning')
  }
}

function cerrarModal() {
  dialogCompra.value = false
  compraActual.value = {}
  detallesCompra.value = []
}

// ========== VALIDACIONES ==========
function validarCompra() {
  if (!compraActual.value.proveedorId) {
    mostrarNotificacion('Debe seleccionar un proveedor', 'warning')
    return false
  }

  if (!detallesCompra.value.length) {
    mostrarNotificacion('Debe agregar al menos un producto', 'warning')
    return false
  }

  const productosSeleccionados = detallesCompra.value.filter(d => d.productoId)
  if (productosSeleccionados.length !== detallesCompra.value.length) {
    mostrarNotificacion('Todos los productos deben estar seleccionados', 'warning')
    return false
  }

  const productosIds = detallesCompra.value.map(d => d.productoId)
  const duplicados = productosIds.filter((id, idx) => productosIds.indexOf(id) !== idx)
  if (duplicados.length > 0) {
    mostrarNotificacion('No puede haber productos duplicados', 'warning')
    return false
  }

  for (let i = 0; i < detallesCompra.value.length; i++) {
    const detalle = detallesCompra.value[i]
    
    if (!detalle.cantidad || detalle.cantidad <= 0) {
      mostrarNotificacion(`La cantidad en la línea ${i + 1} debe ser mayor a 0`, 'warning')
      return false
    }

    if (!detalle.precioUnitario || detalle.precioUnitario < 0) {
      mostrarNotificacion(`El precio en la línea ${i + 1} no puede ser negativo`, 'warning')
      return false
    }

    if (detalle.cantidadVacioEntregado < 0) {
      mostrarNotificacion(`Los vacíos entregados en la línea ${i + 1} no pueden ser negativos`, 'warning')
      return false
    }

    if (detalle.cantidadVacioEntregado > detalle.cantidad) {
      mostrarNotificacion(
        `En la línea ${i + 1}, los vacíos entregados (${detalle.cantidadVacioEntregado}) no pueden ser mayores que la cantidad (${detalle.cantidad})`,
        'warning'
      )
      return false
    }
  }

  if (compraActual.value.pagoInicial < 0) {
    mostrarNotificacion('El pago inicial no puede ser negativo', 'warning')
    return false
  }

  if (compraActual.value.pagoInicial > totalDetalles.value) {
    mostrarNotificacion(
      `El pago inicial (S/ ${compraActual.value.pagoInicial.toFixed(2)}) no puede ser mayor al total (S/ ${totalDetalles.value.toFixed(2)})`,
      'warning'
    )
    return false
  }

  return true
}

// ========== CONFIRMACIÓN GUARDAR ==========
function confirmarGuardar() {
  if (!validarCompra()) return

  confirmacion.value = {
    titulo: 'Confirmar Nueva Compra',
    mensaje: `¿Está seguro de registrar esta compra por S/ ${totalDetalles.value.toFixed(2)}?`,
    color: 'primary',
    icon: 'mdi-content-save',
    textoBoton: 'Guardar',
    accion: guardarCompra,
    requiereMotivo: false
  }
  
  dialogConfirmacion.value = true
}

// ========== GUARDAR COMPRA ==========
async function guardarCompra() {
  guardando.value = true
  
  try {
    const total = totalDetalles.value
    compraActual.value.montoTotal = total
    compraActual.value.estadoId = estadoAutomatico.value === 'Completado' ? 2 : 1

    const nuevaCompra = {
      id: esNuevaCompra.value ? null : compraActual.value.id,
      serie: compraActual.value.serie,
      correlativo: compraActual.value.correlativo,
      proveedorId: compraActual.value.proveedorId,
      estadoId: compraActual.value.estadoId,
      pagoInicial: compraActual.value.pagoInicial || 0,
      montoTotal: total,
      observaciones: compraActual.value.observaciones,
      detalles: detallesCompra.value
    }

    if (esNuevaCompra.value) {
      await CompraResource.crearCompra(nuevaCompra)
      mostrarNotificacion('Compra registrada exitosamente', 'success')
    }

    const comprasRes = await CompraResource.listarCompras()
    compras.value = comprasRes.data

    dialogConfirmacion.value = false
    cerrarModal()
    
  } catch (error) {
    console.error('Error al guardar compra:', error)
    mostrarNotificacion(
      error.response?.data?.message || 'Error al guardar la compra',
      'error'
    )
  } finally {
    guardando.value = false
  }
}

// ========== CONFIRMACIÓN ANULACIÓN ==========
function confirmarAnulacion(compra) {
  motivoAnulacion.value = ''
  
  confirmacion.value = {
    titulo: 'Anular Compra',
    mensaje: `¿Está seguro de anular la compra ${compra.serie}-${compra.correlativo}? Esta acción no se puede deshacer.`,
    color: 'error',
    icon: 'mdi-alert-circle',
    textoBoton: 'Anular',
    accion: () => anularCompra(compra),
    requiereMotivo: true
  }
  
  dialogConfirmacion.value = true
}

// ========== ANULAR COMPRA ==========
async function anularCompra(compra) {
  if (!motivoAnulacion.value.trim()) {
    mostrarNotificacion('Debe indicar el motivo de anulación', 'warning')
    return
  }

  guardando.value = true
  
  try {
    await CompraResource.anularCompra(compra.id, motivoAnulacion.value)
    
    const comprasRes = await CompraResource.listarCompras()
    compras.value = comprasRes.data
    
    mostrarNotificacion('Compra anulada exitosamente', 'success')
    dialogConfirmacion.value = false
    
  } catch (error) {
    console.error('Error al anular compra:', error)
    mostrarNotificacion(
      error.response?.data?.message || 'Error al anular la compra',
      'error'
    )
  } finally {
    guardando.value = false
  }
}

// ========== LIFECYCLE ==========
onMounted(() => {
  cargarData()
})
</script>

<style scoped>
/* ========== VARIABLES Y RESET ========== */
.compras-container {
  background: #f5f7fa;
  min-height: 100vh;
  padding: 24px;
}

/* ========== HEADER CON GRADIENTE ========== */
.page-header {
  background: linear-gradient(135deg, #0EA5E9 0%, #06B6D4 100%);
  border-radius: 16px;
  padding: 32px;
  margin-bottom: 24px;
  box-shadow: 0 10px 30px rgba(14, 165, 233, 0.3);
}

.header-icon {
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.text-white-70 {
  color: rgba(255, 255, 255, 0.7);
}

.nueva-compra-btn {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  text-transform: none;
  font-weight: 600;
  letter-spacing: 0.5px;
}

/* ========== FILTROS ========== */
.filtros-card {
  background: white;
  border-radius: 12px;
  margin-bottom: 24px;
  border: 1px solid #e0e0e0;
}

.filter-label {
  font-size: 12px;
  font-weight: 600;
  color: #666;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}

/* ========== TABLA ========== */
.tabla-card {
  background: white;
  border-radius: 12px;
  border: 1px solid #e0e0e0;
  overflow: hidden;
}

.tabla-moderna :deep(th) {
  background: #f8f9fa !important;
  font-weight: 600 !important;
  color: #495057 !important;
  text-transform: uppercase;
  font-size: 12px;
  letter-spacing: 0.5px;
}

.tabla-moderna :deep(tr:hover) {
  background: #f8f9ff !important;
}

/* ========== CELDAS PERSONALIZADAS ========== */
.numero-compra-cell {
  display: flex;
  align-items: center;
  font-family: 'Courier New', monospace;
}

.proveedor-cell {
  display: flex;
  align-items: center;
}

.fecha-cell {
  display: flex;
  align-items: center;
  color: #666;
  font-size: 14px;
}

.monto-cell {
  font-family: 'Roboto Mono', monospace;
  font-weight: 500;
}

.monto-cell.secondary {
  color: #666;
}

.monto-label {
  font-size: 12px;
  color: #999;
  margin-right: 4px;
}

.monto-valor {
  font-size: 15px;
  font-weight: 600;
  color: #2c3e50;
}

.estado-chip, .saldo-chip {
  font-weight: 600;
  text-transform: uppercase;
  font-size: 11px;
  letter-spacing: 0.5px;
}

.acciones-cell {
  display: flex;
  gap: 4px;
  justify-content: center;
}

.no-data-container {
  padding: 60px 20px;
  text-align: center;
}

/* ========== MODAL ========== */
.modal-compra {
  border-radius: 16px !important;
  overflow: hidden;
}

.modal-header {
  background: linear-gradient(135deg, #0EA5E9 0%, #06B6D4 100%);
  padding: 24px 32px;
}

.estado-modal-chip {
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  padding: 8px 16px;
}

.modal-content {
  padding: 24px 32px;
  background: #fafbfc;
  max-height: 60vh;
  overflow-y: auto;
}

.modal-footer {
  padding: 16px 32px;
  background: white;
}

/* ========== SECCIONES ========== */
.seccion-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e0e0e0;
}

.seccion-titulo {
  font-size: 16px;
  font-weight: 700;
  color: #2c3e50;
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

/* ========== TABLA DE PRODUCTOS ========== */
.tabla-productos {
  background: white;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
  overflow: hidden;
}

.tabla-productos-header {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1.2fr 1fr 80px;
  background: #f8f9fa;
  padding: 12px 16px;
  font-weight: 700;
  font-size: 12px;
  text-transform: uppercase;
  color: #495057;
  border-bottom: 2px solid #dee2e6;
}

.tabla-productos-row {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1.2fr 1fr 80px;
  padding: 12px 16px;
  align-items: center;
  border-bottom: 1px solid #e9ecef;
  transition: background 0.2s;
}

.tabla-productos-row:hover {
  background: #f8f9ff;
}

.tabla-productos-row:last-child {
  border-bottom: none;
}

.col-producto { grid-column: 1; }
.col-cantidad { grid-column: 2; }
.col-vacios { grid-column: 3; }
.col-precio { grid-column: 4; }
.col-subtotal { grid-column: 5; }
.col-accion { grid-column: 6; text-align: center; }

.subtotal-display {
  background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%);
  padding: 8px 12px;
  border-radius: 6px;
  font-weight: 700;
  color: #1565c0;
  text-align: center;
  font-size: 14px;
}

/* ========== RESUMEN FINANCIERO ========== */
.resumen-financiero {
  background: white;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e0e0e0;
}

.info-box {
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%);
  padding: 20px;
  border-radius: 12px;
  height: 100%;
}

.info-label {
  font-size: 12px;
  color: #666;
  text-transform: uppercase;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.info-value {
  font-size: 24px;
  font-weight: 700;
  color: #1565c0;
  margin-top: 4px;
}

.resumen-totales {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 12px;
  border: 2px solid #e9ecef;
}

.total-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
}

.total-label {
  font-size: 14px;
  font-weight: 600;
  color: #495057;
}

.total-value {
  font-size: 20px;
  font-weight: 700;
  font-family: 'Roboto Mono', monospace;
}

.total-value.primary {
  color: #0EA5E9;
}

.total-value.warning {
  color: #ff9800;
}

.total-value.success {
  color: #4caf50;
}

.saldo-row {
  background: linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%);
  padding: 12px;
  border-radius: 8px;
  margin-top: 8px;
}

.pago-inicial-input {
  margin: 12px 0;
}

/* ========== CAMPOS CON VALIDACIÓN ========== */
.campo-error :deep(.v-field) {
  border: 2px solid #f44336 !important;
  background: #ffebee;
}

.campo-success :deep(.v-field) {
  border: 2px solid #4caf50 !important;
  background: #e8f5e9;
}

/* ========== DIALOG CONFIRMACIÓN ========== */
.dialog-confirmacion {
  border-radius: 16px !important;
  overflow: hidden;
}

.dialog-header {
  padding: 32px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.dialog-header.primary {
  background: linear-gradient(135deg, #0EA5E9 0%, #06B6D4 100%);
}

.dialog-header.error {
  background: linear-gradient(135deg, #f44336 0%, #e91e63 100%);
}

/* ========== SNACKBAR ========== */
.snackbar-custom {
  border-radius: 8px;
}

/* ========== ANIMACIONES ========== */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.tabla-productos-row,
.seccion-card {
  animation: fadeIn 0.3s ease;
}

/* ========== RESPONSIVE ========== */
@media (max-width: 960px) {
  .page-header {
    padding: 20px;
  }

  .tabla-productos-header,
  .tabla-productos-row {
    grid-template-columns: 1fr;
    gap: 8px;
  }

  .col-producto,
  .col-cantidad,
  .col-vacios,
  .col-precio,
  .col-subtotal,
  .col-accion {
    grid-column: 1;
  }

  .modal-content {
    padding: 16px;
  }
}

/* ========== SCROLLBAR PERSONALIZADO ========== */
.modal-content::-webkit-scrollbar {
  width: 8px;
}

.modal-content::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

.modal-content::-webkit-scrollbar-thumb {
  background: #0EA5E9;
  border-radius: 10px;
}

.modal-content::-webkit-scrollbar-thumb:hover {
  background: #06B6D4;
}
</style>