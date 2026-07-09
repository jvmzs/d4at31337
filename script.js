const btnNao = document.getElementById('btnNao');
const btnSim = document.getElementById('btnSim');
const mensagem = document.getElementById('mensagem');
const container = document.getElementById('container');

const frases = [
  "Errou o botao",
  "Tenta dnv",
  "Resposta errada??",
  "E se vc clicar no sim??",
  "Vai ter que clicar em sim",
  "Aceita ai mano pfv"

];

let tentativas = 0;

function moverBotaoNao() {
  const larguraMax = container.clientWidth - btnNao.offsetWidth;
  const alturaMax = container.clientHeight - btnNao.offsetHeight;

  const novoX = Math.random() * larguraMax;
  const novoY = Math.random() * alturaMax;

  btnNao.style.left = novoX + 'px';
  btnNao.style.top = novoY + 'px';
  btnNao.style.transform = 'none';

  tentativas++;
  const indice = Math.min(tentativas - 1, frases.length - 1);
  mensagem.textContent = frases[indice];
}

btnNao.addEventListener('mouseenter', moverBotaoNao);

btnNao.addEventListener('touchstart', function (e) {
  e.preventDefault();
  moverBotaoNao();
});

btnNao.addEventListener('click', moverBotaoNao);

btnSim.addEventListener('click', () => {
  mensagem.textContent = 'Amem, pode domingo?? 😄';
  btnNao.style.display = 'none';
});
