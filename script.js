document.addEventListener("DOMContentLoaded", function() {

  function soloLetras(input) {
    input.addEventListener("input", function() {
      this.value = this.value.replace(/[^a-zA-ZÁÉÍÓÚáéíóúÑñ\s]/g, "");
    });
  }

  function soloNumeros(input) {
  input.addEventListener("input", function() {
    this.value = this.value.replace(/[^0-9]/g, ""); 
  });
}

  soloLetras(document.getElementById("Nombres"));
  soloLetras(document.getElementById("apellidos"));
  soloNumeros(document.getElementById("tel")); 
  soloNumeros(document.getElementById("numero"))
});

