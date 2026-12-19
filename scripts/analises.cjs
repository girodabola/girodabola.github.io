'use strict';

const guia = `<h1>Quanto vale um jogo a menos?</h1>
<p class="meta">Análise do Giro · Guia de classificação</p>
<p>Seu time tem 34 pontos em 20 jogos. O rival soma 36 em 21. Quem está melhor? O rival tem a vantagem hoje. Para saber o que o jogo atrasado pode mudar, separe os pontos que já entraram na tabela dos que ainda estão em disputa.</p>
<h2>Simule a partida atrasada</h2>
<p>Considere uma liga com três pontos por vitória e um por empate. O rival já disputou uma partida a mais e fica parado nesta simulação.</p>
<form id="simular" style="padding:1.2rem;border:1px solid #53604a;border-radius:16px">
<label>Seu time <input name="time" type="number" min="0" max="999" required value="34"></label>
<label>Rival <input name="rival" type="number" min="0" max="999" required value="36"></label>
<div aria-live="polite" id="cenarios"></div>
<noscript>Com 34 contra 36, a derrota mantém dois pontos de desvantagem, o empate reduz a diferença para um e a vitória deixa seu time um ponto à frente.</noscript></form>
<style>#simular label{display:inline-flex;flex-direction:column;margin:0 1em .5em 0}#simular input{font:inherit;width:6em;padding:.5em;border:1px solid #888;border-radius:8px;background:#141915;color:white}#cenarios strong{color:#c6ff3d}</style>
<script>
const form=document.querySelector('#simular'),result=document.querySelector('#cenarios');
function calcular(){
 result.replaceChildren();
 if(!form.checkValidity()){result.textContent='Use pontos inteiros de 0 a 999.';return}
 const a=form.elements.time.valueAsNumber,b=form.elements.rival.valueAsNumber;
 for(const [nome,ganho] of [['Vitória',3],['Empate',1],['Derrota',0]]){
  const linha=document.createElement('p'),titulo=document.createElement('strong'),d=a+ganho-b;
  titulo.textContent=nome+' · '+(a+ganho)+' a '+b;
  linha.append(titulo, d===0?' — igualdade em pontos, confira os critérios de desempate':' — '+Math.abs(d)+(Math.abs(d)===1?' ponto':' pontos')+(d>0?' à frente':' atrás'));
  result.append(linha);
 }
}
form.oninput=calcular;form.onsubmit=e=>e.preventDefault();calcular();
</script>
<h2>Por que o aproveitamento conta outra história?</h2>
<p>Divida os pontos conquistados pelos pontos possíveis. No exemplo inicial, 34 de 60 equivalem a 56,7%. O rival conquistou 36 de 63, ou 57,1%. Mesmo com um jogo a menos, o primeiro clube precisa melhorar sua média para ultrapassar o segundo.</p>
<p>Agora troque 34 por 35. Com 58,3% de aproveitamento, seu time passa a ter a melhor média. Ainda assim, um empate na partida atrasada só iguala os pontos. Para assumir a frente sem depender do regulamento, precisa vencer.</p>
<h2>E se for confronto direto?</h2>
<p>Se os dois entrarem em campo, ambos terão mais uma partida na conta. Com 34 a 36, uma vitória coloca seu time à frente por 37 a 36. Uma derrota abre cinco de diferença, 34 a 39. Daí vem a expressão “jogo de seis pontos”. A diferença entre os dois cenários é de seis, embora o vencedor receba três.</p>
<p>Antes de projetar a próxima rodada, confira se a tabela já inclui os jogos encerrados e se houve punições ou decisões administrativas. <a href="/#jogos">Consultar jogos do portal</a> · <a href="/guia/">Entender saldo e classificação</a></p>`;

const notas = {
 'palmeiras-danilo-botafogo-negociacao-dezembro-2026': ['O tamanho da distância na negociação','Entre os 15 milhões de euros da avaliação e os 25 milhões pedidos há uma diferença de 10 milhões. Para chegar ao pedido, o comprador teria de elevar sua avaliação em cerca de 67%. Para aceitar a avaliação, o vendedor teria de reduzir o pedido em 40%. Os percentuais mudam porque partem de bases diferentes. A comparação supõe a mesma parcela dos direitos econômicos e condições de pagamento equivalentes. Sem esses detalhes, a diferença nominal diz pouco sobre o custo final.'],
 'fonte-7ae540f5ff8d76314dca7b4a':['O que oito participações em gols revelam?','Seis gols e duas assistências em 40 partidas dão uma participação direta a cada cinco jogos, em média. O tempo em campo muda a leitura. Em um cenário hipotético de 1.800 minutos, seriam 0,40 participações por 90 minutos. Em 3.600, o índice cairia para 0,20. Para avaliar como o atacante pode ser utilizado, vale acompanhar quantas vezes começa jogando e em que momento entra quando é reserva.'],
 'fluminense-planejamento-marcao-2027':['Como medir o espaço para Xerém','Um indicador útil para acompanhar a promessa é a parcela dos minutos de jogo dos atletas formados no clube. Em uma partida de 90 minutos, sem expulsões nem acréscimos, há 990 minutos disponíveis entre os onze postos. Três jovens atuando dez minutos cada ocupam cerca de 3% desse total. Um único titular em campo até o fim ocupa 9%. Contar apenas os jogadores utilizados inverteria a leitura.'],
 'ceara-kaique-rocha-2027':['Como avaliar a dupla de zaga','Para acompanhar a adaptação do reforço, observe quem sai para disputar o primeiro passe longo e quem protege as costas da defesa. Mesmo quando o zagueiro ganha a bola pelo alto, o adversário pode recuperar a sobra de frente para o gol. Anotar quem fica com a segunda bola ajuda a separar o desempenho individual no duelo da organização coletiva após o lance.']
};
function analise(slug){
 const nota=Object.hasOwn(notas,slug)&&notas[slug];
 return nota?'<aside><p class="category">Análise do Giro</p><h2>'+nota[0]+'</h2><p>'+nota[1]+'</p></aside>':'';
}
module.exports={guia,analise};
