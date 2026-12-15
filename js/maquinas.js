// Lee el CSV y muestra una tarjeta por cada máquina del taller.
const listaMaquinas = document.getElementById("lista-maquinas");

Papa.parse("datos/maquinas.csv", {
  download: true,
  header: true,
  skipEmptyLines: true,
  complete: function (resultado) {
    listaMaquinas.textContent = "";

    resultado.data.forEach(function (maquina) {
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

      const antiguedad = document.createElement("p");
      antiguedad.className = "mt-2 text-sm text-slate-500";
      antiguedad.textContent = "Año de adquisición: " + maquina.anio_adquisicion +
        " · Turnos: " + maquina.turnos;

      tarjeta.append(codigo, nombre, detalles, antiguedad);
      listaMaquinas.appendChild(tarjeta);
    });
  },
  error: function () {
    listaMaquinas.textContent = "No se pudo cargar la lista de máquinas. Comprueba que datos/maquinas.csv esté disponible.";
  }
});