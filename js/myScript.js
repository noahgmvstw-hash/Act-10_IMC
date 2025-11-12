class IMC {
  constructor(peso, altura) {
    this.peso = peso;
    this.altura = altura;
  }

  calcular() {
    return (this.peso / (this.altura * this.altura)).toFixed(2);
  }

  categoria(imc) {
    if (imc < 18.5) return "Bajo peso";
    else if (imc < 24.9) return "Normal";
    else if (imc < 29.9) return "Sobrepeso";
    else return "Obesidad";
  }
}

document.getElementById("calcular").addEventListener("click", () => {
  const peso = parseFloat(document.getElementById("peso").value);
  const altura = parseFloat(document.getElementById("altura").value);
  const resultado = document.getElementById("resultado");
  const imagen = document.getElementById("imagen");

  if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
    resultado.textContent = "Por favor ingresa valores válidos.";
    imagen.src = "";
    return;
  }

  const persona = new IMC(peso, altura);
  const imc = persona.calcular();
  const categoria = persona.categoria(imc);

  resultado.textContent = `Tu IMC es ${imc} - Categoría: ${categoria}`;

  switch (categoria) {
    case "Bajo peso": imagen.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkdKQX7-mJVfqstE70c3sS5MlNmSpgoCfMkw&s"; break;
    case "Normal": imagen.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGaLZi18CmlJdJ7WEH3zB7eFs_JeBywKYeVA&s"; break;
    case "Sobrepeso": imagen.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbjc-6I3sgNALDt_D44Mdfrt0biDPlhw6R8g&s"; break;
    case "Obesidad": imagen.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz1l7nl_VPf91eJKNIRFUTr7wufI2aIBoxnw&s"; break;
  }
});