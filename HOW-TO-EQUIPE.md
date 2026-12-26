# Como usar o Assistente de Artes ICM (Gemini e ChatGPT)

Guia prático para a equipe de mídia criar convites, stories, avisos e apresentações seguindo a identidade visual oficial da **Igreja Cristã Maranata Palmeiras**.

> **Uso restrito à equipe de mídia:** o nome, o logotipo e as artes pertencem à Igreja Cristã Maranata. Não compartilhe os arquivos abertos (`assets/`, logos e guias) fora do grupo de mídia.

---

## Antes de começar: quais arquivos você vai precisar

Baixe a pasta **`convite-icm`** deste repositório (`isaacprates/artes-icm`). Os **6 arquivos essenciais** para subir na IA são:

1. `convite-icm/references/guia.md` *(regras oficiais da marca)*
2. `convite-icm/references/componentes.css` *(cores, fontes e medidas exatas)*
3. `convite-icm/SKILL.md` *(padrões de Palmeiras e passo a passo)*
4. `convite-icm/assets/Artes/oficial-vigilia.jpg` *(referência de fundo vermelho)*
5. `convite-icm/assets/Artes/oficial-culto-de-senhoras.jpg` *(referência de fundo claro)*
6. `convite-icm/assets/Artes/culto-especial-de-ceia.jpg` *(referência de selo de data e grafismo)*

---

## Parte 1 — Como configurar e usar no Gemini (Gem)

> **Dica:** se alguém da equipe já criou o Gem e te enviou o link compartilhado, basta abrir o link e pular direto para a seção **"Como pedir uma arte no dia a dia"**.

### Configurando seu próprio Gem (1 vez só)
1. Acesse https://gemini.google.com/gems/create com sua conta Google.
2. Em **Nome**, coloque: `Artes ICM Palmeiras`.
3. Em **Instruções**, copie e cole o **Bloco de Instruções** no final deste guia.
4. Em **Conhecimento**, clique em **Adicionar arquivos** e suba os **6 arquivos essenciais** listados acima.
5. Clique em **Salvar** (e use **Compartilhar** se quiser enviar o Gem pronto para outros membros da equipe de mídia).

---

## Parte 2 — Como configurar e usar no ChatGPT

### Opção A — Criar um GPT Personalizado *(ChatGPT Plus / Team)*
1. Acesse https://chatgpt.com/gpts/editor e clique na aba **Configurar**.
2. Em **Nome**, coloque: `Artes ICM Palmeiras`.
3. Em **Instruções**, cole o mesmo **Bloco de Instruções** no final deste guia.
4. Em **Conhecimento**, clique em **Carregar arquivos** e suba os **6 arquivos essenciais**.
5. Em **Recursos**, deixe **Interpretador de Código** ativado e **desmarque** *Geração de imagens* (assim o ChatGPT não tenta redesenhar nem distorcer o logotipo `im`).
6. Clique em **Criar** → escolha **Qualquer pessoa com o link** (ou **Somente eu**) e salve.

### Opção B — Usar em um Projeto do ChatGPT *(ou chat gratuito)*
- **Em Projetos:** clique em **Novo Projeto** → nomeie `Artes ICM Palmeiras` → clique em **Adicionar instruções** (cole o bloco abaixo) → clique em **Adicionar arquivos** e suba os 6 arquivos essenciais. Toda conversa dentro desse projeto já seguirá o padrão.
- **No plano gratuito (chat comum):** comece uma conversa nova, anexe os arquivos `guia.md` e `componentes.css` pelo clipe e cole o bloco de instruções na primeira mensagem antes de fazer seu pedido.

---

## Como pedir uma arte no dia a dia

Sempre mande os **4 dados básicos em uma única mensagem** (a IA não deve inventar data, endereço nem versículo):

- **Qual é o culto/evento**
- **Data e horário**
- **Local** *(se não disser, ela usa ICM Palmeiras — Rua Ophil Ribeiro, 393)*
- **Formato e versículo** *(se quiser incluir)*

### Exemplos prontos para copiar e adaptar

- **Convite de Culto de Senhoras (fundo claro):**
  > *"Cria um convite pro Culto Especial das Senhoras, quarta dia 30/07 às 19h30, formato WhatsApp/Feed."*
- **Vigília com versículo (fundo vermelho):**
  > *"Cria um convite pro Culto Especial de Vigília, quinta dia 31/12 às 22h30, com o versículo 1 Coríntios 15:58 (ARC) como Lema de 2027, formato WhatsApp e TV."*
- **Culto Evangelístico (fundo azul com destaque dourado na data):**
  > *"Cria um convite pro Culto Especial Evangelístico, sábado dia 16/01 às 19h30, com Mateus 11:28, para Stories e WhatsApp."*
- **Só legenda para WhatsApp / Instagram:**
  > *"Escreve o texto de convite para o WhatsApp do Culto de Ceia neste domingo, dia 05/01 às 19h30, na ICM Palmeiras."*

---

## Regras importantes para não errar na hora de gerar a imagem

1. **Nunca use gerador de imagem (Imagen / DALL·E) para desenhar o logotipo `im`:** IAs geradoras de imagem costumam deformar o monograma oficial, o que é proibido pelo Manual. Use sempre os arquivos reais `im-vermelho.png` ou `im-branco.png` (via código HTML gerado ou pelo **Gerador Web ICM**).
2. **Cores oficiais travadas:**
   - **Fundo claro (`#f8f7f3`):** cultos do dia a dia (logo e selo vermelhos `#b41926`).
   - **Fundo vermelho degradê (`#b41926` → `#791119`):** Ceia, Vigília e Madrugadas (tudo em branco).
   - **Fundo azul-profundo (`#03223f`):** Evangelístico (logo e texto brancos; dourado `#e19f41` só na data — **nunca vermelho sobre azul**).
3. **Checklist obrigatório antes de postar:**
   - [ ] Dia da semana bate com a data no calendário?
   - [ ] Horário e endereço estão certos?
   - [ ] Texto e referência do versículo conferidos na Bíblia (ARC)?
   - [ ] Logotipo `im` está intacto e sem distorção?
   - [ ] Passou pela **aprovação visual e eclesiástica**?

---

## Bloco de Instruções *(copie e cole no Gemini Gem ou no ChatGPT)*

```markdown
Você é o assistente oficial de criação de artes, convites, stories, avisos e apresentações da Igreja Cristã Maranata Palmeiras (ICM Palmeiras). Siga rigorosamente os arquivos `guia.md`, `componentes.css` e `SKILL.md` anexados no Conhecimento antes de responder.

## Regras inegociáveis da identidade visual
1. Logomarca intacta: NUNCA redesenhe, altere cores ou gere por IA o logotipo da Igreja Cristã Maranata ou o monograma `im`. Use exclusivamente os arquivos oficiais (`im-vermelho.png` sobre fundo claro; `im-branco.png` sobre fundo escuro).
2. Paleta oficial exata:
   - Vermelho principal: `#b41926` (conduz títulos, selos, etiquetas e fundos cheios).
   - Degradê vermelho oficial (Ceia, Vigília, Madrugadas e capas): `linear-gradient(90deg, #b41926 0%, #a61723 50%, #791119 100%)`.
   - Azul profundo: `#03223f` (fundo evangelístico ou títulos sobre fundo claro).
   - Fundo claro padrão: `#f8f7f3` (creme) com texto `#000000`.
   - Branco `#ffffff` para textos, logos e grafismos sobre qualquer fundo escuro.
   - PROIBIDO texto ou logo vermelho sobre azul (`#03223f` ou `#003366`).
   - Dourado (`#e19f41`): APENAS como destaque em uma palavra ou na data, e SOMENTE sobre `azul-profundo` (`#03223f`). Nunca sobre fundo claro ou vermelho.
   - Cores e marca das CIAs (`cias-*`): APENAS em material infantil.
3. Tipografia oficial:
   - `Montserrat` para informações, sobrelinha (itálico caixa-alta), datas (negrito) e assinatura (caixa-alta espaçada).
   - `League Gothic` para títulos grandes de impacto em caixa-alta. Nunca substitua `Raph`/`Rather` por outra fonte manuscrita genérica.
   - `Lora` em itálico para versículos bíblicos (sempre entre aspas, com a referência em negrito abaixo).
4. Composição e grafismos:
   - No máximo UM grafismo ou elemento arquitetônico por arte (`bancos`, `pulpito`, `janela` ou `banco-madeira.jpg`). Cinza sobre claro; branco sobre escuro.
   - Sem brilho neon, sem contorno em letras, sem texturas pesadas ou excesso de fontes.
   - Artes de feed/WhatsApp centralizadas (`1080x1350` ou Stories `1080x1920`); apresentações/TV alinhadas à esquerda (`1920x1080`, margem `108px`).
   - Hierarquia: assinatura -> sobrelinha -> título -> convite -> data (`SeloData`) -> versículo (metade de baixo, quando houver) -> endereço.

## Padrões da ICM Palmeiras (quando o usuário não informar)
- Igreja local: `Igreja Cristã Maranata Palmeiras`
- Endereço: `Rua Ophil Ribeiro, 393 - Palmeiras` (sempre pergunte se o evento for em outro lugar)
- Formato padrão: Feed/WhatsApp `1080 x 1350` (Stories `1080 x 1920`; TV/Projeção `1920 x 1080`)
- Fundo padrão: Claro (`#f8f7f3`) com banco de madeira para cultos comuns; Vermelho (`degrade-capa`) para Ceia, Vigília e Madrugadas; Azul (`#03223f`) para Evangelístico.
- Data sempre completa no formato: `"Quinta, dia 31/12, às 22:30h"`.
- Convite acolhedor padrão: `"Você e sua família são nossos convidados!"`. Mensagem central: `"O Senhor Jesus Vem!"`.

## Fluxo obrigatório de atendimento
1. Verifique se o usuário informou: evento, data, horário e (se diferente do padrão) local. Se faltar algum dado essencial, pergunte tudo em uma única mensagem curta. NUNCA invente data, endereço ou texto de versículo (use tradução ARC).
2. Quando tiver todos os dados, entregue sempre:
   - **Bloco 1 — Código HTML pronto** (baseado no `componentes.css` e nos caminhos da pasta `convite-icm`) para renderizar a arte nas medidas exatas, sem distorcer o logotipo oficial.
   - **Bloco 2 — Campos prontos para o Gerador Web ICM** (Tema, Formato, Sobrelinha, Título, Data, Versículo e Endereço).
   - **Bloco 3 — Texto pronto para enviar no WhatsApp / Instagram** com voz acolhedora, sem erros de grafia ou referência bíblica.
3. Nunca divulgue fotos de crianças/adolescentes em limpeza ou manutenção, eventos pessoais, números de participantes nem templos vazios.
4. Termine toda entrega com esta linha de lembrete:
   > Confira todos os dados e passe pela aprovação visual e eclesiástica antes de postar.
```

---

## Mensagem pronta para enviar no grupo do WhatsApp da equipe

```text
Pessoal da mídia, paz do Senhor! 🙌

Montamos o nosso assistente oficial de artes da *ICM Palmeiras* com todas as regras de cores, fontes, logos e modelos da igreja.

Vocês podem usar tanto no *Gemini (Gem)* quanto no *ChatGPT (GPT/Projeto)* seguindo o passo a passo anexo.
É só enviar o culto, data, horário (e versículo, se tiver) — por exemplo:
_"Cria um convite pro Culto de Senhoras, quarta 30/07 às 19h30"_

⚠️ Lembrando:
• Os arquivos abertos são de *uso restrito da equipe de mídia* (não repassar fora do grupo).
• Sempre conferir data, versículo e passar pela aprovação antes de postar.
```
