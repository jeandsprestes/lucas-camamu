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
- **Registrar** (botão laranja): monte a lista e toque em **Salvar**. Os dados ficam guardados
  **neste navegador** (localStorage).
- No rodapé:
  - **Baixar cópia (HTML)**: arquivo único, com os dados dentro;
  - **Exportar dados (JSON)**: backup;
  - **Importar dados (JSON)**: troca os dados pelos de um arquivo.
- Limpar os dados do navegador apaga o que não foi exportado. Exporte de vez em quando.

## Usar com os seus dados

Preencha `dados-modelo.json` (veja `dados-exemplo.json` como referência) e use **Importar
dados** no app.

- `cfg`: `titulo`, `local`, `dono` (quem revende), `parceiro` (quem fornece), `rodape`, `chave`
  (nome curto que separa os dados deste app de outros no mesmo navegador).
- `taxaLoja`: fração da prateleira que fica com a loja (0.3 = 30%).
- `linhas`: uma por produto (`nome`, `desc`, `peso`, `custo`, `adesivo`, `vista`, `consig`,
  `consumidor`, `cota`, `validade` em `AAAA-MM-DD`, `null` = a confirmar).
- `itens`: um por sabor ou variação (`k`, `linha`, `nome`, `curto`, `rot`).
- `lojas`: opcional; também dá para cadastrar pelo app.
- `mov`: deixe `[]`; os movimentos nascem pelo app.
