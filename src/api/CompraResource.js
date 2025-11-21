// src/api/compraResource.js 
import Service from "./Service.js";

export default {
  listarCompras() {
    console.log("llego")
    return Service.get("/api/compra/listar");
  },
  obtenerCompraPorId(compraId) {
    return Service.get(`/api/compra/obtenerCompra/${compraId}`);
  },
  crearCompra(compra) {
    return Service.post("/api/compra/guardar", compra);
  },
  update(compra) {
    return Service.post("/api/compra/editar", compra);
  },
  retirar(id,estado) {
    return Service.delete(`/api/compra/${id},${estado}`);
  }
};
