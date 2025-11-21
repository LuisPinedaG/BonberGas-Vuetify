// src/store/index.js
import { createStore } from "vuex";
import VuexPersistence from "vuex-persist";
import ModuloSeguridad from "./components/seguridad/store.js";

// Configuración persistencia local
const vuexLocal = new VuexPersistence({
  key: "bonber-gas",
  storage: window.localStorage
});

const vuexMain = {
  namespaced: true,
  state: {},
  mutations: {}
};

// Crea el store para Vue 3
const store = createStore({
  plugins: [vuexLocal.plugin],
  modules: {
    seguridad: ModuloSeguridad,
    proyeccionVenta: vuexMain
  },
  getters: {
    appName: () => process.env.VITE_APP_NAME || "BonberGas"
  }
});

export default store;
