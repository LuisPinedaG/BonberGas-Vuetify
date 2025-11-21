// src/api/ProveedorResource.js 
import Service from "./Service.js";

export default {
  listarProveedores() {
    console.log("llego")
    return Service.get("/api/proveedor/listar");
  },
  update(proveedor) {
    return Service.post("/api/proveedor/editar", proveedor);
  },
  save(proveedor) {
    return Service.post("/api/proveedor/guardar", proveedor);
  },
  retirar(id,estado) {
    return Service.delete(`/api/proveedor/${id},${estado}`);
  },
  listarDeudaPendientesPago(proveedorId){ 
    return Service.get(`/api/proveedor/deuda/${proveedorId}`);
  }, 
  listarComprasPendientesVacios(proveedorId){ 
    return Service.get(`/api/proveedor/vaciosPedientes/${proveedorId}`);
  },
  registrarPagos(Pagos){
    return Service.post("/api/proveedor/registrarPagos", Pagos);
  },
  registrarEntregasVacios(vacios) {
    return Service.post("/api/proveedor/registrarEntregasVacios", vacios);
  }
};
