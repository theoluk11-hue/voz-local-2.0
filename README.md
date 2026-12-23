# Voz Local — v2.2.1 Advertising Update

Portal de notícias de Piripiri desenvolvido pelo Grupo J (Theo, Victoria e Giulia)
para a disciplina de Desenvolvimento Web Front-End.

## Tecnologias

- HTML5 semântico e CSS3 responsivo.
- Fomantic UI 2.9.4 via CDN, seguido do CSS personalizado.
- JavaScript Vanilla e armazenamento local do navegador.
- Formspree para o formulário de contato.
- GitHub e Render para a publicação.

## Estrutura do projeto

```text
voz-local/
├── index.html       Página inicial, carrossel, filtros e publicações
├── article.html     Leitura das notícias e comentários
├── about.html       História, equipe, contato e FAQ
├── css/
│   ├── custom.css   Identidade visual, componentes e responsividade
│   └── fonts/       Fonte local e licença
├── js/
│   └── script.js    Notícias iniciais e interações
├── img/             Fotografias e favicon
├── render.yaml      Configuração opcional de deploy
└── README.md
```

## Executar localmente

Abra a pasta que contém o index.html no VS Code e execute o Live Server.
Não é necessário instalar Node.js, npm ou um banco de dados.
Use a mesma URL e porta para manter o armazenamento entre páginas.

## Publicar ou atualizar no Render

1. Extraia o ZIP e envie todos os arquivos e subpastas ao GitHub.
2. Se já houver um Static Site ativo, substitua os arquivos na pasta que ele
   utiliza e envie o commit na branch configurada.
3. Para um serviço novo, escolha New > Static Site e conecte o repositório.

| Campo | Valor |
|---|---|
| Branch | main |
| Root Directory | Vazio, se index.html estiver na raiz; caso contrário, a pasta do site |
| Build Command | `echo "Voz Local"` |
| Publish Directory | `.` |

O render.yaml também permite uma configuração via Blueprint quando o projeto
está na raiz do repositório. Seu comando apenas verifica arquivos essenciais.
Não use Web Service, npm install ou npm start. Não é necessário configurar
variáveis de e-mail no Render.

## Funcionalidades

- Menu mobile expansível (1B), grade editorial mista (2C), carrossel com
  indicadores automáticos (3C) e FAQ em acordeão (4B).
- Dez notícias iniciais nas editorias Cidade, Cultura, Esporte e Educação.
- Filtros, publicação manual e remoção da última notícia.
- Leitura de matérias, notícias relacionadas e comentários.
- Tema claro/escuro, rolagem suave e animações leves.
- Formulário de contato com validação e envio assíncrono via Formspree,
  sem sair da página.
- Layout adaptável a celular, tablet e desktop.

## Manutenção e observações

- Para inserir uma notícia inicial, edite INITIAL_NEWS em js/script.js e
  escolha um ID único. As cinco matérias acrescentadas na v2.1.7 têm a
  data de inclusão de 22/12/2026, pois a data original não estava clara.
- Notícias publicadas manualmente e exclusões ficam no navegador; comentários
  permanecem enquanto a página está aberta. Não existe servidor de dados.
- A previsão do tempo é ilustrativa e estática.
- O envio de e-mail depende da conta Formspree e da rede; teste após o deploy.
- Fotos e biografias dos autores e contatos autorizados ainda podem ser
  preenchidos. A foto da cidade já está incluída.
- Cinco banners de comércio regional são ilustrativos: mercado, lanchonete,
  moda, papelaria e utilidades. Não representam anunciantes reais.
- A preferência por movimento reduzido e o botão de pausa do carrossel
  foram removidos nas versões anteriores a pedido do autor; isso limita
  a acessibilidade das animações.
- A v2.2.0 organiza a formatação, padroniza os nomes de funções auxiliares
  e mantém as funcionalidades, imagens, notícias e armazenamento da v2.1.7.
- A v2.2.1 substitui os espaços publicitários por banners tipográficos
  responsivos, com paleta própria para os dois temas.
