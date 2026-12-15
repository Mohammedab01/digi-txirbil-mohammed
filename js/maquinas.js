// Lee el CSV y muestra una tarjeta por cada máquina del taller.
const listaMaquinas = document.getElementById("lista-maquinas");
const funcionesMaquinas = {
  "TC-01": "Gira la pieza mientras la herramienta corta su exterior o interior para fabricar ejes y piezas cilíndricas.",
  "TC-02": "Torea piezas cilíndricas y, gracias a sus herramientas motorizadas, también puede fresar o taladrar sin cambiar de máquina.",
  "TC-03": "Mecaniza barras, especialmente piezas pequeñas o alargadas, con apoyo cercano a la zona de corte.",
  "CM-01": "Fresa y taladra piezas desde un husillo vertical, trabajando en tres ejes para crear caras, ranuras y agujeros.",
  "CM-02": "Fresa y taladra piezas desde un husillo vertical, trabajando en tres ejes para crear caras, ranuras y agujeros.",
  "CM-03": "Trabaja en cinco ejes para mecanizar superficies y ángulos complejos desde distintas orientaciones, reduciendo cambios de amarre.",
  "RE-01": "Rectifica piezas cilíndricas para ajustar su diámetro y conseguir un acabado muy preciso.",
  "FC-01": "Fresa superficies, ranuras y agujeros de forma convencional, con el manejo directo de la máquina."
};

Papa.parse("datos/maquinas.csv", {
  download: true,
  header: true,
  skipEmptyLines: true,
  complete: function (resultado) {
    listaMaquinas.textContent = "";

    const codigosVisibles = ["TC-01", "TC-02", "TC-03", "CM-01", "CM-02", "CM-03", "RE-01", "FC-01"];
    const maquinasTaller = resultado.data.filter(function (maquina) {
      return codigosVisibles.includes(maquina.codigo);
    });

    maquinasTaller.forEach(function (maquina) {
      const tarjeta = document.createElement("article");
      tarjeta.className = "bg-white border border-slate-200 rounded-lg p-5 shadow-sm";

      const codigo = document.createElement("p");
      codigo.className = "text-sm font-bold text-amber-700";
      codigo.textContent = maquina.codigo;

      const nombre = document.createElement("h3");
      nombre.className = "mt-2 text-xl font-bold text-slate-900";
      nombre.textContent = maquina.nombre;

      const detalles = document.createElement("p");
      detalles.className = "mt-3 text-slate-600";
      detalles.textContent = maquina.tipo + " · Sección: " + maquina.seccion;

      const funcion = document.createElement("p");
      funcion.className = "mt-3 text-slate-700 leading-relaxed";
      funcion.textContent = funcionesMaquinas[maquina.codigo] || "Máquina para mecanizar piezas según el plano.";

      const antiguedad = document.createElement("p");
      antiguedad.className = "mt-2 text-sm text-slate-500";
      antiguedad.textContent = "Año de adquisición: " + maquina.anio_adquisicion +
        " · Turnos: " + maquina.turnos;

      tarjeta.append(codigo, nombre, detalles, funcion, antiguedad);
      listaMaquinas.appendChild(tarjeta);
    });
  },
  error: function () {
    listaMaquinas.textContent = "No se pudo cargar la lista de máquinas. Comprueba que datos/maquinas.csv esté disponible.";
  }
});