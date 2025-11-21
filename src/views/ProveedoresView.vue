<template>
  <v-container fluid> 
    <!-- Título -->
    <h1 class="d-flex align-center mb-4">
      <v-icon color="primary" class="mr-2">mdi-truck-delivery</v-icon>
      <span class="text-h5 font-weight-bold">Lista de Proveedores</span>
    </h1>

    <!-- RESUMEN GENERAL MEJORADO -->
    <v-card class="pa-4 mb-6 elevation-3">
      <v-row dense>
        <!-- TOTAL DEUDA -->
        <v-col cols="12" md="3">
          <v-card class="pa-3 d-flex align-center" color="blue lighten-5" variant="outlined">
            <v-avatar color="blue lighten-2" size="40">
              <v-icon color="white">mdi-currency-usd</v-icon>
            </v-avatar>
            <div class="ml-4">
              <div class="text-caption text-blue-darken-3">DEUDA TOTAL</div>
              <div class="text-h6 font-weight-bold text-blue-darken-4">S/ {{ totalDeudaProveedores.toFixed(2) }}</div>
            </div>
          </v-card>
        </v-col>

        <!-- VACÍOS 5KG -->
        <v-col cols="12" md="3">
          <v-card class="pa-3 d-flex align-center" color="orange lighten-5" variant="outlined">
            <v-avatar color="orange lighten-2" size="40">
              <v-icon color="white">mdi-gas-cylinder</v-icon>
            </v-avatar>
            <div class="ml-4">
              <div class="text-caption text-orange-darken-3">VACÍOS 5KG</div>
              <div class="text-h6 font-weight-bold text-orange-darken-4">{{ totalVacios5kg }} balones</div>
            </div>
          </v-card>
        </v-col>

        <!-- VACÍOS 10KG -->
        <v-col cols="12" md="3">
          <v-card class="pa-3 d-flex align-center" color="green lighten-5" variant="outlined">
            <v-avatar color="green lighten-2" size="40">
              <v-icon color="white">mdi-gas-cylinder</v-icon>
            </v-avatar>
            <div class="ml-4">
              <div class="text-caption text-green-darken-3">VACÍOS 10KG</div>
              <div class="text-h6 font-weight-bold text-green-darken-4">{{ totalVacios10kg }} balones</div>
            </div>
          </v-card>
        </v-col>

        <!-- VACÍOS 45KG -->
        <v-col cols="12" md="3">
          <v-card class="pa-3 d-flex align-center" color="purple lighten-5" variant="outlined">
            <v-avatar color="purple lighten-2" size="40">
              <v-icon color="white">mdi-gas-cylinder</v-icon>
            </v-avatar>
            <div class="ml-4">
              <div class="text-caption text-purple-darken-3">VACÍOS 45KG</div>
              <div class="text-h6 font-weight-bold text-purple-darken-4">{{ totalVacios45kg }} balones</div>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </v-card>


    

    <!-- Tabla Proveedores -->
    <v-card class="mb-6 pa-4 elevation-2">
      <v-card-title class="d-flex align-center">
        <!-- Filtro --> 
        <v-text-field
          v-model="filtroNombre"
          label="🔍 Buscar Proveedor"
          clearable
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          density="comfortable"
          color="primary"
        /> 
        <v-spacer></v-spacer>
        <!--<v-btn color="success" class="mr-2">
          <v-icon class="mr-1">mdi-file-excel</v-icon> Exportar Excel
        </v-btn>-->
        <v-btn color="primary" @click="abrirModalNuevoProveedor">
          <v-icon class="mr-1">mdi-plus</v-icon> Nuevo Proveedor
        </v-btn>
      </v-card-title>

      <v-divider class="my-2"></v-divider>
      <div style="overflow-x: auto;">
        <v-data-table
          :headers="headersProveedores"
          :items="proveedoresFiltradosOrdenados"
          class="elevation-1"
          density="compact" 
        >
          <!-- Encabezado -->
          <template #headers>
            <tr class="bg-grey-lighten-4">
              <th><strong>RUC</strong></th>
              <th><strong>Nombre</strong></th>
              <th><strong>Dirección</strong></th>
              <th><strong>Teléfono</strong></th>
              <th><strong>Deuda S/</strong></th>
              <th><strong>Se Debe Vacio 5kg</strong></th>
              <th><strong>Se Debe Vacio 10kg</strong></th>
              <th><strong>Se Debe Vacio 45kg</strong></th>
              <th><strong>Me Deben Vacio 5kg</strong></th>
              <th><strong>Me Deben Vacio 10kg</strong></th>
              <th><strong>Me Deben Vacio 45kg</strong></th>
              <th><strong>Estado</strong></th>
              <th><strong>Acciones</strong></th>
            </tr>
          </template>

          <!-- Deuda -->
          <template #item.deuda="{ item }">
            <v-chip class="font-weight-bold"
              :color="item.deuda > 0 ? 'red lighten-4' : 'green lighten-4'"
              :text-color="item.deuda > 0 ? 'red darken-4' : 'green darken-4'"
              small
            >
              S/ {{ (item.deuda || 0).toFixed(2) }}
            </v-chip>
          </template>

          <!-- Vacíos por peso -->
          <template #item.vaciosPendientes_5kg="{ item }">
            <v-chip class="font-weight-bold"
              :color="item.vaciosPendientes_5kg > 0 ? 'red lighten-4' : 'green lighten-4'" 
              small
            >
              {{ item.vaciosPendientes_5kg || 0 }} balones
            </v-chip>
          </template>

          <template #item.vaciosPendientes_10kg="{ item }">
            <v-chip class="font-weight-bold"
              :color="item.vaciosPendientes_10kg > 0 ? 'red lighten-4' : 'green lighten-4'"
              :text-color="item.vaciosPendientes_10kg > 0 ? 'red darken-4' : 'green darken-4'"
              small
            >
              {{ item.vaciosPendientes_10kg || 0 }} balones
            </v-chip>
          </template>

          <template #item.vaciosPendientes_45kg="{ item }">
            <v-chip class="font-weight-bold"
              :color="item.vaciosPendientes_45kg > 0 ? 'red lighten-4' : 'green lighten-4'"
              :text-color="item.vaciosPendientes_45kg > 0 ? 'red darken-4' : 'green darken-4'"
              small
            >
              {{ item.vaciosPendientes_45kg || 0 }} balones
            </v-chip>
          </template>

          <template #item.vaciosPrestados_5kg="{ item }">
            <v-chip class="font-weight-bold"
              :color="item.vaciosPendientes_45kg > 0 ? 'red lighten-4' : 'green lighten-4'"
              :text-color="item.vaciosPendientes_45kg > 0 ? 'red darken-4' : 'green darken-4'"
              small
            >
              {{ item.vaciosPendientes_45kg || 0 }} balones
            </v-chip>
          </template> 

          <template #item.vaciosPrestados_10kg="{ item }">
            <v-chip class="font-weight-bold"
              :color="item.vaciosPendientes_45kg > 0 ? 'red lighten-4' : 'green lighten-4'"
              :text-color="item.vaciosPendientes_45kg > 0 ? 'red darken-4' : 'green darken-4'"
              small
            >
              {{ item.vaciosPendientes_45kg || 0 }} balones
            </v-chip>
          </template> 

          <template #item.vaciosPrestados_45kg="{ item }">
            <v-chip class="font-weight-bold"
              :color="item.vaciosPendientes_45kg > 0 ? 'red lighten-4' : 'green lighten-4'"
              :text-color="item.vaciosPendientes_45kg > 0 ? 'red darken-4' : 'green darken-4'"
              small
            >
              {{ item.vaciosPendientes_45kg || 0 }} balones
            </v-chip>
          </template> 
          <!-- Estado -->
          <template #item.activo="{ item }">
            <v-chip class="font-weight-bold"
              :color="item.activo ? 'blue' : 'red'" dark small>
              {{ item.activo ? 'Activo' : 'Inactivo' }}
            </v-chip>
          </template>

          <!-- Acciones -->
          <template #item.acciones="{ item }">
            <v-tooltip text="Editar Proveedor">
              <template #activator="{ props }">
                <v-btn icon size="x-small" class="pa-0 ma-0" color="primary" v-bind="props" @click="editarProveedor(item)">
                  <v-icon size="18">mdi-pencil</v-icon>
                </v-btn>
              </template>
            </v-tooltip>

            <v-tooltip :text="item.activo ? 'Desactivar Proveedor' : 'Activar Proveedor'">
              <template #activator="{ props }">
                <v-btn icon size="x-small" class="pa-0 ma-0" :color="item.activo ? 'red' : 'green'" v-bind="props" @click="cambiarEstadoProveedor(item)">
                  <v-icon size="18">{{ item.activo ? 'mdi-cancel' : 'mdi-check-circle' }}</v-icon>
                </v-btn>
              </template>
            </v-tooltip>
 
            <v-tooltip text="Gestionar Prestamo">
              <template #activator="{ props }">
                <v-btn icon size="x-small" class="pa-0 ma-0" color="deep-purple" v-bind="props" @click="abrirModalPrestamo(item)">
                  <v-icon size="18">mdi-transfer</v-icon>

                </v-btn>
              </template>
            </v-tooltip>

            <v-tooltip text="Registrar Pago" v-if="(item.deuda || 0) > 0">
              <template #activator="{ props }">
                <v-btn icon size="x-small" class="pa-0 ma-0" color="green" v-bind="props" @click="abrirModalPagos(item)">
                  <v-icon size="18">mdi-cash</v-icon>
                </v-btn>
              </template>
            </v-tooltip>

            <v-tooltip text="Entregar Vacíos" v-if="(item.vaciosPendientes_5kg || item.vaciosPendientes_10kg || item.vaciosPendientes_45kg)">
              <template #activator="{ props }">
                <v-btn icon size="x-small" class="pa-0 ma-0" color="orange" v-bind="props" @click="abrirModalVacios(item)">
                  <v-icon size="18">mdi-gas-cylinder</v-icon>
                </v-btn>
              </template>
            </v-tooltip>
  
          </template>

          
        </v-data-table>
      </div>
    </v-card> 

    <!-- ============================================================================================================ -->
    <!-- ============================================================================================================ -->
    <!-- Modal Nuevo/Editar Proveedor -->
    <v-dialog v-model="dialogProveedor" max-width="600px">
      <v-card class="pa-4"> 
        <v-card-title class="d-flex align-center">
          <v-icon color="primary" class="mr-2"> {{ esNuevoProveedor ? 'mdi-account-plus' : 'mdi-account-edit' }} </v-icon> 
            <span class="text-h6 font-weight-bold">
              {{ esNuevoProveedor ? 'Nuevo Proveedor' : 'Editar Proveedor' }}
            </span>
        </v-card-title>

        <v-divider class="my-2"></v-divider>

        <!-- Campos del formulario -->
        <v-card-text>
          <v-row dense>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="proveedorActual.ruc"
                label="RUC"
                :rules="[v => !!v || 'Requerido']"
                variant="outlined"
                color="primary"
              />
            </v-col>

            <v-col cols="12" md="6">
              <v-text-field
                v-model="proveedorActual.nombre"
                label="Nombre"
                :rules="[v => !!v || 'Requerido']"
                variant="outlined"
                color="primary"
              />
            </v-col>

            <v-col cols="12">
              <v-text-field
                v-model="proveedorActual.direccion"
                label="Dirección"
                :rules="[v => !!v || 'Requerido']"
                variant="outlined"
                color="primary"
              />
            </v-col>

            <v-col cols="12" md="6">
              <v-text-field
                v-model="proveedorActual.telefono"
                label="Teléfono"
                :rules="[v => !!v || 'Requerido']"
                variant="outlined"
                color="primary"
              />
            </v-col>
          </v-row>
        </v-card-text>

        <v-divider class="my-2"></v-divider>

        <!-- Botones -->
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn variant="text" @click="dialogProveedor = false">
            <v-icon class="mr-1">mdi-close</v-icon> Cancelar
          </v-btn>
          <v-btn color="primary" @click="guardarProveedor">
            <v-icon class="mr-1">mdi-content-save</v-icon> Guardar
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- ============================================================================================================ -->
    <!-- ============================================================================================================ -->
    <!-- MODAL PAGOS ADAPTADO -->
    <v-dialog v-model="dialogPagos" max-width="1000px">
      <v-card class="pa-4">
        <v-card-title class="d-flex align-center">
          <v-icon color="primary" class="mr-2">mdi-cash-multiple</v-icon>
          Registrar Pago - 
          <span class="font-weight-bold ml-2">R.U.C {{ proveedorSeleccionado?.ruc }} - {{ proveedorSeleccionado?.nombre }}</span>
        </v-card-title>

        <v-divider class="my-2"></v-divider>

        <v-card-text>
          <!-- Tabla de compras pendientes -->
          <v-data-table
            :items="deudaPendientesPago"
            class="elevation-1 mb-4"
            density="compact"
            hide-default-footer
          >
            <template #headers>
              <tr class="bg-grey-lighten-4">
                <th>N° Compra </th> 
                <th>Fecha</th>
                <th>Monto Total</th>
                <th>MontoInicial</th>
                <th>Pagado</th>
                <th>Saldo</th>
                <th class="text-center">Monto a Pagar</th>
              </tr>
            </template>
 
            <template #item="{ item }">
              <tr>
                <td>
                  <v-chip
                      color="primary"
                      variant="outlined"
                      size="small"
                      class="font-weight-bold"
                    >
                      {{ item.serie }}-{{ item.correlativo }}
                    </v-chip></td> 
                <td>{{  item.fechaRegistro  }}</td>
                <td>
                  <v-chip color="blue lighten-4" text-color="blue darken-4" small>
                    S/ {{ item.montoTotal.toFixed(2) }}
                  </v-chip>
                </td>
                <td>
                  <v-chip color="green lighten-4" text-color="green darken-4" small>
                    S/ {{ item.pagoInicial.toFixed(2) }}
                  </v-chip>
                </td>
                <td>
                  <v-chip color="black lighten-4" text-color="black darken-4" small>
                    S/ {{ item.totalPagado.toFixed(2) }}
                  </v-chip>
                </td>
                <td>
                  <v-chip 
                    :color="item.saldo > 0 ? 'red lighten-4' : 'grey lighten-1'" 
                    :text-color="item.saldo > 0 ? 'red darken-2' : 'grey darken-4'" 
                    small
                  >
                    S/ {{ item.saldo.toFixed(2) }}
                  </v-chip>
                </td>
                <td class="text-center">
                  <v-text-field
                    v-model.number="item.montoPagar"
                    type="number"
                    :max="item.saldo"
                    min="0"
                    variant="outlined"
                    density="compact"
                    style="max-width: 120px"
                    color="primary"
                  />
                </td>
              </tr>
            </template>
          </v-data-table>

          <!-- Observaciones -->
          <v-textarea
            label="Observaciones"
            v-model="observacionesPago"
            rows="2"
            variant="outlined"
            auto-grow
            color="primary"
          />

          <!-- Total a pagar -->
          <v-divider class="my-2"></v-divider>
          <div class="text-right">
            <v-chip color="indigo lighten-4" text-color="indigo darken-3" large>
              💰 Total a pagar: S/ {{ totalAPagar.toFixed(2) }}
            </v-chip>
          </div>
        </v-card-text>

        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn variant="text" @click="dialogPagos = false">
            <v-icon class="mr-1">mdi-close</v-icon> Cerrar
          </v-btn>
          <v-btn color="primary" @click="guardarPagos" :disabled="totalAPagar <= 0">
            <v-icon class="mr-1">mdi-content-save</v-icon> Guardar Pago
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>


    <!-- ============================================================================================================ -->
    <!-- ============================================================================================================ -->
    <!-- MODAL VACÍOS -->
    <v-dialog v-model="dialogVacios" max-width="1100px">
      <v-card class="pa-4 rounded-lg elevation-10">

        <!-- TÍTULO CON ICONO -->
        <v-card-title class="d-flex align-center justify-space-between">
          <div class="d-flex align-center">
            <v-icon color="blue" class="mr-2">mdi-truck-delivery</v-icon>
            <span class="text-h6 font-weight-bold">
              Registrar Entrega Vacíos - {{ proveedorSeleccionado?.nombre }}
            </span>
          </div>
          <v-chip color="grey lighten-4" text-color="grey darken-4" small>
            <v-icon left small>mdi-truck</v-icon> Vacíos Pendientes: 
            {{ totalVaciosPendientes }}
          </v-chip>
        </v-card-title>

        <v-divider class="my-2"></v-divider>

        <!-- TABLA DETALLE -->
        <v-card-text>
        <v-data-table
          :items="comprasPendientesVacios"
          class="elevation-1"
          dense 
           density="compact" 
          hide-default-footer
        >
          <!-- CABECERA -->
          <template #headers>
            <tr class="bg-grey-lighten-4"> 
              <th><strong>Correlativo</strong></th>
              <th><strong>Fecha</strong></th>
              <th><strong>Producto</strong></th>
              <th><strong>Peso (kg)</strong></th>
              <th><strong>Total Comprados</strong></th>
              <th><strong>Entrega Inicial</strong></th>
              <th><strong>Entregados</strong></th>
              <th><strong>Vacíos Pendientes</strong></th>
              <th><strong>Entregar</strong></th>
            </tr>
          </template>

          <!-- FILAS -->
          <template #item="{ item: compra }">
            <tr> 
              <td style="width: 100px">
                <v-chip
                      color="primary"
                      variant="outlined"
                      size="small"
                      class="font-weight-bold"
                    >
                       {{ compra.numeroCompra }}
                    </v-chip>    
              </td>
              <td style="width: 120px" >{{ compra.fechaRegistro }}</td>
              <td style="width: 150px">{{ compra.producto }}</td>
              <td style="width: 100px">{{ compra.pesoKg }} kg</td>
              <td style="width: 100px">
                  <v-chip color="blue lighten-4" text-color="green darken-4" small> 
                    {{ compra.totalComprados }}
                  </v-chip>
                </td>
              <td style="width: 100px">
                  <v-chip color="green lighten-4" text-color="green darken-4" small> 
                    {{ compra.entregaInicial }}
                  </v-chip>
                </td>
              <td style="width: 100px;">
                  <v-chip color="black lighten-4" text-color="green darken-4" small> 
                    {{ compra.entregados }}
                  </v-chip>
                </td>
              <td style="width: 100px">
                <v-chip color="red lighten-4" text-color="orange darken-4" small>
                  {{ compra.vaciosPendientes }}
                </v-chip>
              </td>
              <td style="width: 120px;">
                <v-text-field
                  v-model.number="compra.cantidadEntregar"
                  type="number"
                  :max="compra.vaciosPendientes"
                  min="0"
                  variant="outlined"
                  dense
                  hide-details
                />
              </td>
            </tr>
          </template>
        </v-data-table>

         
        </v-card-text>
        <!-- Observaciones -->

        <v-textarea
          label="Observaciones"
          v-model="observacionesEntregaVacios"
          rows="2"
          variant="outlined"
          auto-grow
          color="primary"
        />

        <v-divider class="my-2"></v-divider>

        <!-- ACCIONES -->
        <v-card-actions class="justify-end">
          <v-btn variant="text" @click="dialogVacios = false">
            <v-icon class="mr-1">mdi-close</v-icon> Cerrar
          </v-btn>
          <v-btn color="primary" @click="guardarVacios">
            <v-icon class="mr-1">mdi-content-save</v-icon> Guardar Entrega
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

  <!-- ============================================================================================================ -->
  <!-- ============================================================================================================ -->
  <!-- MODAL GESTIONAR ENTREGA -->

    <v-dialog v-model="modalPrestamo" max-width="500px" persistent>
      <v-card>
        <!-- TÍTULO -->
        <v-card-title class="text-h6">
          <v-icon class="mr-2" :color="prestamo.tipoOperacion === 'DEVOLUCION' ? 'green' : 'blue'">
            {{ prestamo.tipoOperacion === 'DEVOLUCION' ? 'mdi-truck-check-outline' : 'mdi-truck-delivery-outline' }}
          </v-icon>
          {{ prestamo.tipoOperacion === 'DEVOLUCION' ? 'Devolución de Vacíos' : 'Préstamo de Vacíos' }}
        </v-card-title>

        <!-- PROVEEDOR -->
        <v-alert type="info" class="mb-2">
          Proveedor: <strong>{{ proveedorSeleccionado?.nombre }}</strong>
        </v-alert>

        <v-divider></v-divider>

        <v-card-text>
          <v-form ref="formPrestamo" v-model="valido">
            <!-- Tipo de operación -->
            <v-select
              v-model="prestamo.tipoOperacion"
              :items="['PRESTAMO', 'DEVOLUCION']"
              label="Tipo de operación"
              prepend-inner-icon="mdi-swap-horizontal"
              filled dense
            ></v-select>

            <!-- Tipo de balón -->
            <v-select
              v-model="prestamo.productoId"
              :items="productosVacios"
              item-text="nombre"
              item-value="id"
              label="Tipo de Balón"
              prepend-inner-icon="mdi-gas-cylinder"
              filled dense
              :rules="[v => !!v || 'Seleccione un balón']"
            />

            <!-- Cantidad -->
            <v-text-field
              v-model.number="prestamo.cantidad"
              type="number"
              min="1"
              :label="prestamo.tipoOperacion === 'DEVOLUCION' ? 'Cantidad a Devolver' : 'Cantidad a Prestar'"
              prepend-inner-icon="mdi-numeric"
              filled dense
              :rules="[v => !!v && v > 0 || 'Cantidad obligatoria']"
            />

            <!-- Observaciones -->
            <v-textarea
              v-model="prestamo.observacion"
              label="Observaciones"
              rows="2"
              auto-grow
              outlined dense
            />

            <!-- Saldo solo para devolución -->
            <v-alert
              v-if="prestamo.tipoOperacion === 'DEVOLUCION'"
              type="info"
              dense
              class="mt-3"
            >
              Saldo actual prestado: <strong>{{ saldoPrestado }}</strong> balones.
            </v-alert>
          </v-form>
        </v-card-text>

        <v-divider></v-divider>

        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn text @click="modalPrestamo = false">Cancelar</v-btn>
          <v-btn
            :color="prestamo.tipoOperacion === 'DEVOLUCION' ? 'green' : 'primary'"
            @click="guardarPrestamo"
          >
            {{ prestamo.tipoOperacion === 'DEVOLUCION' ? 'Registrar Devolución' : 'Guardar Préstamo' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>


  </v-container>

</template>

<script setup>
import { ref, onMounted , computed  } from 'vue'
import ProveedorResource from '../api/ProveedorResource.js'
import ProductoResource from '../api/ProductoResource.js'

const proveedores = ref([])  
const productos = ref([])
const filtroNombre = ref('') 
const dialogProveedor = ref(false)
const esNuevoProveedor = ref(true)
const proveedorActual = ref({
  id: null,
  ruc: '',
  nombre: '',
  direccion: '',
  telefono: '',
})

const proveedorSeleccionado = ref(null)
const totalVaciosPendientes = ref(0)
const dialogPagos = ref(false)
const dialogVacios = ref(false)

const deudaPendientesPago = ref([])
const comprasPendientesVacios = ref([])

const observacionesPago = ref('')
const observacionesEntregaVacios = ref('')
const pagosSeleccionados = ref([])
const vaciosSeleccionados = ref([])

const headersProveedores = [
  { title: 'RUC', value: 'ruc', sortable: true },
  { title: 'Nombre', value: 'nombre', sortable: true },
  { title: 'Dirección', value: 'direccion', sortable: true },
  { title: 'Teléfono', value: 'telefono', sortable: true },
  { title: 'Deuda S/', value: 'deuda', sortable: false },
  { title: 'Vacíos Pendientes 5kg', value: 'vaciosPendientes_5kg', sortable: false },
  { title: 'Vacíos Pendientes 10kg', value: 'vaciosPendientes_10kg', sortable: false },
  { title: 'Vacíos Pendientes 45kg', value: 'vaciosPendientes_45kg', sortable: false },
  { title: 'Vacíos Prestados 5kg', value: 'vaciosPrestados_5kg', sortable: false },
  { title: 'Vacíos Prestados 10kg', value: 'vaciosPrestados_10kg', sortable: false },
  { title: 'Vacíos Prestados 45kg', value: 'vaciosPrestados_45kg', sortable: false },
  { title: 'Estado', value: 'activo', sortable: false },
  { title: 'Acciones', value: 'acciones',  sortable: false },
]

const totalDeudaProveedores = 0 
const totalVacios5kg = 0 
const totalVacios10kg = 0 
const totalVacios45kg = 0 

const totalAPagar = computed(() =>
  deudaPendientesPago.value.reduce(
    (acc, c) => acc + (c.montoPagar || 0),
    0
  )
)

 // Método para abrir
function abrirModalPrestamo(proveedor) {

  proveedorSeleccionado.value = proveedor

  console.log(proveedorSeleccionado.value)

  prestamo.value = {
    proveedorId: proveedor.id,
    productoId: null,
    cantidad: 1,
    observacion: '',
    fecha: new Date().toISOString().substr(0, 10)
  }
  
  modalPrestamo.value = true

}

function abrirModalNuevoProveedor() {
  esNuevoProveedor.value = true
  proveedorActual.value = {
    id: null,
    ruc: '',
    nombre: '',
    direccion: '',
    telefono: '',
  }
  dialogProveedor.value = true
}
 
async function abrirModalPagos(proveedor) {

  proveedorSeleccionado.value = proveedor
  dialogPagos.value = true
  deudaPendientesPago.value = []
  // 👇 Pide las compras pendientes de pago del backend
  const res = await ProveedorResource.listarDeudaPendientesPago(proveedor.id)
  console.log(res)
  deudaPendientesPago.value = res.data
}
const productosVacios = computed(() =>
  productos.value.filter(p => p.tipo === 'Vacío')
)


async function abrirModalVacios(proveedor) {
  proveedorSeleccionado.value = proveedor
  dialogVacios.value = true
  console.log(proveedor.id)
  // 👇 Pide las compras con vacíos por devolver del backend
  const res = await ProveedorResource.listarComprasPendientesVacios(proveedor.id) 
  console.log(res.data)
  comprasPendientesVacios.value = res.data
}
 
async function guardarPagos() {
  const pagos = deudaPendientesPago.value
    .filter(c => c.montoPagar > 0)
    .map(c => ({
      compraId: c.id,
      monto: c.montoPagar,
      observaciones: observacionesPago.value
    }))

  if (pagos.length === 0) {
    alert('Debes ingresar al menos un monto a pagar.')
    return
  }

  // Validación: que ningún pago exceda la deuda
  const pagosInvalidos = deudaPendientesPago.value.filter(c => c.montoPagar > c.deuda)

  if (pagosInvalidos.length > 0) {
    alert('Hay pagos mayores a la deuda real. Verifica los montos.')
    return
  }

  console.log('Pagos a registrar:', pagos)
  await ProveedorResource.registrarPagos(pagos) // Aquí va tu llamada real
  dialogPagos.value = false
  cargarProveedores()
}

async function guardarVacios() {
  const entregas = comprasPendientesVacios.value
    .filter(c => c.cantidadEntregar > 0)
    .map(c => ({
      compraDetalleId: c.id,
      productoId: c.productoVacioId, // Ojo! define el campo correcto
      cantidad: c.cantidadEntregar,
      observaciones: observacionesEntregaVacios.value
    }))

  console.log(entregas)
  await ProveedorResource.registrarEntregasVacios(entregas)
  dialogVacios.value = false
  cargarProveedores()
}
const proveedoresFiltradosOrdenados = computed(() =>
  proveedores.value
    .filter(p => p.nombre.toLowerCase().includes(filtroNombre.value.toLowerCase())) 
)

async function cargarProveedores() {

  try {
    const res = await ProveedorResource.listarProveedores()
    proveedores.value = res.data
    console.log("Proveedores cargados:", proveedores.value)
  } catch (err) {
    console.error("Error al cargar proveedores:", err)
  }

}
async function cargarData() {
  cargarProveedores()
  productos.value = (await ProductoResource.listarProductos()).data
}

// Estado del modal
const modalPrestamo = ref(false)
// Objeto del préstamo
const prestamo = ref({
  proveedorId: null,
  productoId: null,
  cantidad: 1,
  observacion: '',
  fecha: new Date().toISOString().substr(0, 10)
})


function editarProveedor(item) {
  esNuevoProveedor.value = false
  proveedorActual.value = {
    id: item.id,
    ruc: item.ruc,
    nombre: item.nombre,
    direccion: item.direccion,
    telefono: item.telefono,
  }
  dialogProveedor.value = true
}

async function guardarProveedor() {
  if (
    !proveedorActual.value.ruc ||
    !proveedorActual.value.nombre ||
    !proveedorActual.value.direccion ||
    !proveedorActual.value.telefono
  ) {
    alert('Complete todos los campos correctamente.')
    return
  }

  try {
    if (esNuevoProveedor.value) {
      await ProveedorResource.save(proveedorActual.value)
    } else {
      console.log("editr")
      await ProveedorResource.update(proveedorActual.value)
    }
    dialogProveedor.value = false
    cargarProveedores()
  } catch (err) {
    console.error("Error al guardar proveedor:", err)
    alert("Error al guardar proveedor.")
  }
}

async function cambiarEstadoProveedor(item) {
  const nuevoEstado = item.activo ? 0 : 1
  const accion = nuevoEstado ? 'activar' : 'inactivar'

  if (!confirm(`¿Seguro que desea ${accion} el proveedor ${item.nombre}?`)) return
  console.log(item.id, nuevoEstado)
  try {
    await ProveedorResource.retirar(item.id, nuevoEstado)
 
    cargarProveedores()

  } catch (err) {
    console.error(`Error al ${accion} proveedor:`, err)
    alert(`Error al ${accion} proveedor.`)
  }
}

onMounted(() => {
  cargarData()
})
</script>
<style scoped>
  th:nth-last-child(1) {
    width: 200px;
    min-width: 200px;
  } 
  th:nth-last-child(11) {
    width: 200px;
    min-width: 200px;
  }
  th:nth-last-child(12) {
    width: 180px;
    min-width: 180px;
  }
</style>