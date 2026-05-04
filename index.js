// Semana 1 — array de lojas
let lojas = [
  { nome: "Açougue do João", cidade: "Curitiba", aberta: true },
  { nome: "Hortifruti Bela", cidade: "Curitiba", aberta: true },
  { nome: "Moda Maria", cidade: "Curitiba", aberta: false }
]

// percorre todas as lojas
lojas.forEach(function(loja) {
  console.log(loja.nome, "— aberta?", loja.aberta)
})