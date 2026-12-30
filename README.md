# Rumo ao Céu

App web gratuito de planos de leitura da Bíblia, em português e espanhol da Argentina.

**Abrir:** https://samusoarez.github.io/Rumo-ao-ceu/

## O que tem

- Bíblia completa pra leitura livre: 66 livros, com busca por livro e capítulo
- 22 planos de leitura, cada um com um personagem
- Trilha de leitura, estrelas e sequência de dias
- Miniaturas 3D de personagens bíblicos, pintadas conforme a leitura
- Versículo do dia com paisagem em formato de status
- Funciona sem internet depois da primeira visita e pode ser instalado na tela inicial

## Arquivos

| Arquivo | Função |
| --- | --- |
| `index.html` | Telas e estilos |
| `app.js` | Navegação, progresso, textos dos dois idiomas |
| `dados.js` | Planos e versículos do dia |
| `figuras.js` | Miniaturas 3D |
| `cena.js` | Paisagens do versículo |
| `b/pt`, `b/es` | Os 66 livros em cada idioma |
| `sw.js` | Uso sem internet |

Não tem etapa de build: qualquer envio para a branch `main` atualiza o site. O progresso fica salvo só no navegador de cada pessoa.

## Créditos

- Português: Bíblia Livre (BLIVRE), Creative Commons Atribuição 3.0 Brasil, com pequenas correções de digitação
- Espanhol: Reina-Valera 1909, domínio público, com ortografia atualizada
- 3D: [three.js](https://threejs.org), licença MIT
