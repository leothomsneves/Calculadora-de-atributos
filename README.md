# Calculadora de Atributos — Tormenta 20

Calculadora de compra de atributos para criação de personagens de Tormenta 20.
Selecione a raça, distribua os 10 pontos e veja o total de cada atributo e o
custo em tempo real, sem fazer conta na mão.

**[Acesse a calculadora online](https://leothomsneves.github.io/Calculadora-de-atributos/)**

## Funcionalidades

- **73 raças** agrupadas por livro, com os modificadores aplicados automaticamente
- Escolhas flexíveis de atributo (ex.: +1 em três atributos à escolha), com
  limite de seleções controlado pela página
- Regras especiais tratadas: kallyanach (+2 em um atributo ou +1 em dois),
  natureza animal do duende, tamanho pequeno/grande e opção **Personalizado**,
  com modificadores livres
- Distribuição dos 10 pontos com a tabela de custo do livro base
  (valores de -1 a 4), custo por atributo e pontos restantes
- Coluna de bônus livre, somada ao total
- Layout responsivo, utilizável no celular

## Como usar

É uma página estática, sem dependências: baixe ou clone o repositório e abra o
`index.html` no navegador (ou sirva a pasta com qualquer servidor estático,
como a extensão Live Server do VS Code).

## Tecnologias

HTML, CSS e JavaScript puro, sem frameworks nem bibliotecas. As raças ficam
num banco de dados em objeto no `Script.js`, e a interface dinâmica
(checkboxes de escolha, tamanho e natureza animal) é gerada a partir dele.

## Estrutura

- `index.html` — página e seletor de raças
- `Estilos.css` — layout e responsividade
- `Script.js` — banco de raças, regras e cálculos
- `bg.jpg` — imagem de fundo

## Créditos

Tormenta 20 é propriedade da [Jambo Editora](https://jamboeditora.com.br/).
Projeto adaptado da
[Compra de Habilidades por Pontos (TRPG)](https://trpg.orcnroll.com/habilidadeporpontos/),
desenvolvido por Lucas Barreto.
