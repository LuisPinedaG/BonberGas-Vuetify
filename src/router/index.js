import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import DashboardView from '../views/DashboardView.vue'
import PedidosView from '../views/PedidosView.vue'
import ProductosView from '../views/ProductosView.vue'
import CobranzasView from '../views/CobranzasView.vue'
import PrestamosView from '../views/PrestamosView.vue'
import RecojoView from '../views/RecojoView.vue'
import ComprasView from '../views/ComprasView.vue'
import ProveedoresView from '../views/ProveedoresView.vue'
import ReportesView from '../views/ReportesView.vue'

const routes = [
  { path: '/', component: LoginView },
  { path: '/dashboard', component: DashboardView },
  { path: '/pedidos', component: PedidosView },
  { path: '/Productos', component: ProductosView },
  { path: '/cobranzas', component: CobranzasView },
  { path: '/prestamos', component: PrestamosView },
  { path: '/recojo', component: RecojoView },
  { path: '/compras', component: ComprasView },
  { path: '/proveedores', component: ProveedoresView },
  { path: '/reportes', component: ReportesView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
