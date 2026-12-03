# Estoque em consignado

App de uma página só para controlar produto deixado em consignado nas lojas: painel, mercados,
produto nas lojas, estoque por linha, vendas, acerto com o fornecedor, preços, combinado ×
efetivo, relatório dia a dia e vistoria.

**Abrir:** https://jeandsprestes.github.io/lucas-camamu/

Vem com **dados de exemplo, todos inventados** (geleias e granolas, a revendedora "Rita" e o
produtor "Tomás").

## Instalar como app

- **Android (Chrome):** abra o endereço e toque em ⋮ › **Instalar app** (ou "Adicionar à tela
  inicial"). O ícone vai para a tela inicial e o app abre em tela cheia, sem a barra do navegador.
- **iPhone (Safari):** toque em Compartilhar (o quadrado com a seta) › **Adicionar à Tela de Início**.
- **Computador (Chrome ou Edge):** clique no ícone de instalar, no fim da barra de endereço.
- Depois da primeira visita, o app **abre sem internet**. Com internet, as atualizações chegam
  sozinhas.
- Os dados continuam guardados **no aparelho**. No Android, o app instalado e o Chrome usam os
  mesmos dados. No **iPhone**, o app da Tela de Início guarda os dados **separados** do Safari: se
  você já registrou algo no Safari, use **Exportar dados** lá e **Importar dados** no app.

## Como usar

- Funciona no navegador, sem servidor e sem conta. Também dá para baixar o `index.html` e abrir
  com dois cliques.
- **Registrar** (botão laranja, sempre no canto da tela) faz tudo:
  - **movimentos**: conferi uma loja, repus / entreguei, loja pagou, comi / comprei, nota e, em
    **Mais…**, amostra, chegada de mercadoria, venda direta, pagamento ao fornecedor, ajuste,
    mudar combinado de uma loja e título do dia. Monte a lista e toque em **Salvar**;
  - **Cadastros**: produto e sabores (novo ou edição), mercado novo e dados do painel (título,
    quem revende, quem fornece). O cadastro é salvo na hora.
- Os dados ficam guardados **neste navegador** (localStorage).
- No rodapé:
  - **Baixar cópia (HTML)**: arquivo único, com os dados dentro;
  - **Exportar dados (JSON)**: backup;
  - **Importar dados (JSON)**: troca os dados pelos de um arquivo;
  - **zerar o app** (link pequeno, no fim): apaga tudo para começar do zero. Antes, baixa um
    backup e pede para digitar APAGAR.
- Limpar os dados do navegador apaga o que não foi exportado. Exporte de vez em quando.

## Combinado com a loja

Por produto, em cada loja, de um destes 3 jeitos. O app mostra a conta enquanto você digita.

| Jeito | Você preenche | O app calcula |
|---|---|---|
| **Loja tira % da prateleira** | prateleira e % da loja | quanto você recebe (R$ 20 com 30% → R$ 14) |
| **Loja põe % no meu preço** | seu preço e % da loja | a prateleira (R$ 14 com 30% → R$ 18,20) |
| **Loja compra** | preço que a loja paga | a entrega vira venda na hora |

Na loja que compra, a entrega sai do estoque e entra em vendido e em "a receber". Com "A loja pagou
na entrega" marcado, já fica recebido.

## Começar com os seus dados

1. No rodapé, toque em **zerar o app**.
2. O Registrar abre em **Dados do painel**: preencha e salve.
3. Cadastre cada **produto** com os sabores (separados por vírgula) e os **mercados**, com o
   combinado de cada produto.
4. Lance o estoque em **Mais… › Chegou mercadoria** e as entregas em **Repus / entreguei**.

Também dá para montar um arquivo a partir de `dados-modelo.json` (veja `dados-exemplo.json`) e
usar **Importar dados**.

## Arquivos

- `index.html`: o app inteiro (os ícones PNG vão dentro dele e do manifesto, em base64)
- `manifest.webmanifest`: nome, ícones e cores do app instalado
- `sw.js`: guarda o app no aparelho para abrir sem internet (os dados não passam por ele)
- `icones/icone.svg`, `icones/icone-mascara.svg`: o ícone em vetor (o segundo, com margem, para o
  Android recortar em círculo)
- `dados-exemplo.json`, `dados-modelo.json`: o exemplo e a forma vazia
