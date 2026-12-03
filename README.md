# Estoque em consignado

App de uma página só para controlar produto deixado em consignado nas lojas: painel, mercados,
produto nas lojas, estoque por linha, vendas, acerto com o fornecedor, preços, combinado ×
efetivo, relatório dia a dia e vistoria.

**Abrir:** https://jeandsprestes.github.io/lucas-camamu/

Vem com **dados de exemplo, todos inventados** (geleias e granolas, a revendedora "Rita" e o
produtor "Tomás").

## Como usar

- Funciona no navegador, sem servidor e sem conta. Também dá para baixar o `index.html` e abrir
  com dois cliques.
- **Registrar** (botão laranja, sempre no canto da tela) faz tudo:
  - **movimentos**: conferi uma loja, repus / entreguei, loja pagou, comi / comprei, nota e, em
    **Mais…**, amostra, chegada de mercadoria, venda direta, pagamento ao fornecedor, ajuste,
    mudar preço e título do dia. Monte a lista e toque em **Salvar**;
  - **Cadastros**: produto e sabores (novo ou edição), mercado novo e dados do painel (título,
    quem revende, quem fornece, quanto fica com a loja). O cadastro é salvo na hora.
- Os dados ficam guardados **neste navegador** (localStorage).
- No rodapé:
  - **Baixar cópia (HTML)**: arquivo único, com os dados dentro;
  - **Exportar dados (JSON)**: backup;
  - **Importar dados (JSON)**: troca os dados pelos de um arquivo;
  - **zerar o app** (link pequeno, no fim): apaga tudo para começar do zero. Antes, baixa um
    backup e pede para digitar APAGAR.
- Limpar os dados do navegador apaga o que não foi exportado. Exporte de vez em quando.

## Começar com os seus dados

1. No rodapé, toque em **zerar o app**.
2. O Registrar abre em **Dados do painel**: preencha e salve.
3. Cadastre cada **produto** com os sabores (separados por vírgula) e os **mercados**.
4. Lance o estoque em **Mais… › Chegou mercadoria** e as entregas em **Repus / entreguei**.

Também dá para montar um arquivo a partir de `dados-modelo.json` (veja `dados-exemplo.json`) e
usar **Importar dados**.
