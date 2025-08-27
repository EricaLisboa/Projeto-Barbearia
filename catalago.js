const telefone = "5575981440612"; // Número da barbearia com DDI + DDD
const container = document.getElementById("catalogo");

// Busca os produtos salvos localmente
const produtos = JSON.parse(localStorage.getItem('produtos')) || [];

// Se não houver produtos cadastrados
if (produtos.length === 0) {
  container.innerHTML = "<p style='text-align:center;'>Nenhum produto cadastrado ainda.</p>";
}

// Monta visualmente os produtos no HTML
produtos.forEach(produto => {
  const card = document.createElement("div");
  card.className = "produto";

  card.innerHTML = `
    <img src="${produto.imagem}" alt="${produto.nome}">
    <h3>${produto.nome}</h3>
    <p>${produto.descricao}</p>
    <span>${produto.preco}</span>
    <a class="botao" href="https://wa.me/${telefone}?text=${encodeURIComponent(produto.mensagem)}" target="_blank">
      Pedir pelo WhatsApp
    </a>
  `;

  container.appendChild(card);
});
