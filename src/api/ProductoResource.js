// src/api/ProductoResource.js 
import Service from "./Service.js";

export default {
  listarProductos() {
    return Service.get("/api/productos/listarProductos");
  },
  listarTipoProductos(){ 
    return Service.get("/api/productos/listarTipoProductos"); 
  },
  save(producto) {
    return Service.post("/api/productos", producto);
  },
  update(id, producto) {
    return Service.put(`/api/productos/${id}`, producto);
  },
  delete(id) {
    return Service.delete(`/api/productos/${id}`);
  }
};
