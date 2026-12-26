---
name: convite-icm
description: Use para criar convites, posts, stories, avisos ou apresentações da Igreja Cristã Maranata (ICM), ICM Palmeiras ou CIAs, com a identidade visual oficial.
---

# Artes da Igreja Cristã Maranata

Tudo de que você precisa está nesta pasta. Leia `references/guia.md` inteiro antes de criar.

## Passos

1. Leia `references/guia.md` e veja pelo menos uma arte `assets/Artes/oficial-*.jpg`.
2. Confira se a pessoa informou evento, data, horário e local. Pergunte o que faltar em uma única mensagem. Nunca invente data, endereço ou versículo.
3. Monte a arte em HTML com `references/componentes.css`, que já traz fontes, cores e componentes, e as imagens de `assets/`. Se houver uma ferramenta de design editável, use-a com os mesmos valores.
4. Gere a imagem PNG no tamanho final e olhe para ela: texto legível, nada cortado, dados iguais aos informados.
5. Entregue uma opção, ou três se a pessoa quiser escolher. Lembre em uma linha de conferir os dados e passar pela aprovação antes de postar.

## Exemplo mínimo

Salve o HTML dentro de `references/` ou ajuste os caminhos.

```html
<link rel="stylesheet" href="componentes.css">
<div class="icm-arte">
  <div class="icm-assinatura"><img src="../assets/Logos/im-vermelho.png" alt="im"><span>Igreja Cristã Maranata Palmeiras</span></div>
  <div class="sobre" style="margin-top:140px;color:var(--vermelho)">Culto especial das</div>
  <h2 style="color:var(--azul-profundo);margin:16px 0 50px">Senhoras</h2>
  <span class="icm-selo">Quarta, dia 30/07, às 19:30h</span>
  <img class="banco" src="../assets/Elementos/banco-madeira.jpg" alt="" style="bottom:120px">
  <b style="position:absolute;bottom:64px;left:0;right:0">Rua Ophil Ribeiro, 393 - Palmeiras</b>
</div>
```

Fundos: `icm-arte` (claro), `icm-arte icm-arte--vermelha`, `icm-arte icm-arte--azul`.

## Padrões quando a pessoa não disser

- Formato: feed, 1080 x 1350. Stories: 1080 x 1920.
- Igreja local: Igreja Cristã Maranata Palmeiras. Endereço: Rua Ophil Ribeiro, 393 - Palmeiras. Confirme se o evento for em outro lugar.
- Fundo: claro com o banco de madeira. Vermelho para Ceia, Vigília e Madrugadas. Azul para evangelístico.
- Data: "Quarta, dia 30/07, às 19:30h".

## Regras que não mudam

- Use os arquivos do logotipo sem alterar. Branco sobre vermelho ou azul.
- Vermelho principal: #b41926. Nunca texto vermelho sobre azul.
- Dourado só como destaque, em uma palavra ou na data, sobre azul-profundo.
- Cores e marca das CIAs só em material infantil.
- Sem as fontes Raph e Rather, use League Gothic no título. Não troque por outra fonte manuscrita.
- Os grafismos (`bancos`, `pulpito`, `janela`) são padrões geométricos minimalistas dos arquivos em `assets/Grafismos/` — nunca desenhe púlpitos de madeira, bancos literais ou vitrais góticos por IA.
- Em chats sem renderizador HTML→PNG local (como Gemini/ChatGPT no celular), entregue o link pré-preenchido do Gerador Web (`https://isaacprates.github.io/artes-icm/app/?formato=...&tema=...&grafismo=...&titulo=...&data=...&ref=...`) em vez de colar código HTML cru.
