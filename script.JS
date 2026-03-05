function reservarCita() {
  let fecha = document.getElementById("fecha").value;
  let hora = document.getElementById("hora").value;
  let tratamiento = document.getElementById("tratamiento").value;

  if (fecha === "" || hora === "") {
    alert("Seleccione fecha y hora");

    return;
  }

  let consultas = JSON.parse(localStorage.getItem("consultas")) || [];

  consultas.push({
    fecha: fecha,
    hora: hora,
    tratamiento: tratamiento,
  });

  localStorage.setItem("consultas", JSON.stringify(consultas));

  alert("Cita reservada correctamente");
}
function selecionarServicio(servicio) {

    const select = document.getElementById("tratamiento");

    if(select){
        select.value = servicio;
    }

    const reserva = document.querySelector(".reserva");

    if(reserva){
        reserva.scrollIntoView({
            behavior: "smooth"
        });
    }

}