function calcular(evento) {
  evento.preventDefault();

  const resultado = document.getElementById("resultado");

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const data = document.getElementById("data").value;
  const suite = Number(document.getElementById("suite").value);
  const diarias = Number(document.getElementById("diarias").value);

  let adicionais = 0;
  const marcados = document.querySelectorAll('input[name="adicional"]:checked');

  for (let i = 0; i < marcados.length; i++) {
    adicionais = adicionais + Number(marcados[i].value);
  }

  const total = (suite + adicionais) * diarias;

  resultado.innerHTML =
    "<h2>Orçamento da Reserva</h2>" +
    "<p><strong>Nome:</strong> " + nome + "</p>" +
    "<p><strong>E-mail:</strong> " + email + "</p>" +
    "<p><strong>Data:</strong> " + data + "</p>" +
    "<p><strong>Diárias:</strong> " + diarias + "</p>" +
    "<p><strong>Valor da suíte por diária:</strong> R$ " + suite.toFixed(2) + "</p>" +
    "<p><strong>Adicionais por diária:</strong> R$ " + adicionais.toFixed(2) + "</p>" +
    "<hr>" +
    "<h3>Valor total: R$ " + total.toFixed(2) + "</h3>";

  resultado.style.display = "block";
}