# Voz Local — v2.1.7 | News Update

Portal de notícias local do Grupo J (Theo, Victoria e Giulia), da disciplina de Desenvolvimento Web Front-End. HTML5, CSS3, Fomantic UI 2.9.4 (CDN) e JavaScript Vanilla. Sem back-end próprio.

## Executar
Abra a pasta que contém index.html no VS Code e use o Live Server. Não é necessário instalar Node.js nem npm. Para um acesso consistente ao armazenamento local, use a mesma origem (URL e porta) entre as páginas.

## Hospedar no Render
1. Extraia o ZIP no computador. Abra a pasta extraída e confira que index.html, article.html, about.html, css/, js/, img/ e render.yaml estão no mesmo nível.
2. No GitHub, abra o novo repositório na branch main. Use Add file > Upload files; arraste os arquivos e as pastas de dentro da extração (não arraste o ZIP nem a pasta externa). Faça o commit. Confira que index.html está na raiz do repositório.
3. No Render, selecione New > Static Site e conecte o novo repositório.
4. Branch: main. Root Directory: vazio. Build Command: `test -f index.html && test -f article.html && test -f about.html && test -f css/custom.css && test -f js/script.js && test -f img/favicon.png && test -f css/fonts/playfair-bold.woff`. Publish Directory: `.`. O comando apenas confirma arquivos essenciais; não instala dependências nem compila nada.
5. Clique em Deploy Static Site. Após o deploy, abra a URL do novo serviço e confira o rodapé v2.1.7. Se necessário, pressione Ctrl+F5.

O render.yaml também permite criar o Static Site via Blueprint, com essas mesmas configurações. Não use Web Service, npm install, Start Command ou variáveis de e-mail. Se o comando de build falhar, confira se os arquivos e subpastas chegaram à raiz do GitHub com os nomes corretos. Preserve o serviço antigo até confirmar o novo.

## Estrutura
- index.html: notícias, carrossel, editorias e publicação manual.
- article.html: leitura completa, notícias relacionadas e comentários.
- about.html: equipe, apresentação, contato e FAQ.
- css/custom.css: estilo, temas, animações leves e responsividade.
- js/script.js: notícias iniciais e interações.
- img/: imagens e favicon.
- css/fonts/: fonte Playfair Display local (OFL); licença incluída.

## News Update (v2.1.7)
- Cinco novas matérias baseadas nos PDFs enviados, com suas imagens: Cidade (ativismo), Cultura (Natal dos Sonhos), Esporte (Copa Maria Bonita e Florenilson Amaral) e Educação (ALIP).
- As novas matérias recebem a data de inclusão no portal (22/12/2026), pois os PDFs não informam claramente a data de publicação original. Os textos mantêm as datas dos eventos quando informadas, sem atribuir links ou veículos não confirmados.
- Foto aérea de Piripiri adicionada à página Sobre, sem corte. Mantidas as notícias anteriores, filtros, carrossel, tema e contato.
- A editoria Esporte passa a ter duas notícias. Não é preciso alterar o serviço no Render.

## Contact Fix (v2.1.6)
- Endpoint Formspree confirmado no HTML: https://formspree.io/f/xrpkknwa.
- Envio assíncrono com fetch, sem navegação para o Formspree, registrado antes das demais funcionalidades da página.
- Botão só é ativado após o registro do evento; confirmação e erros aparecem no próprio formulário e em toast, sem apagar a mensagem em caso de erro.
- CSS e JavaScript versionados para evitar cache da versão anterior. Não é necessário mudar a configuração do Static Site.

## Deploy Fix (v2.1.5)
- ZIP com arquivos na raiz, sem pasta intermediária; configuração estática do Render com verificação dos arquivos essenciais.
- Referências versionadas ao CSS e JS para evitar o reaproveitamento de arquivos antigos pelo cache do navegador.
- Layout, notícias, carrossel de cinco segundos, barra de progresso, temas, interações e Formspree preservados.

## Continuous Motion (v2.1.4)
- Barra de progresso contínua e linear durante os cinco segundos de cada destaque, sem passos discretos, com cantos suaves.
- Removidas do CSS e do JavaScript as condições de movimento reduzido, a pedido do autor. A rolagem suave, as transições de imagem e de texto e os efeitos da interface deixam de depender dessa preferência.
- Mantém a suspensão da troca automática quando a aba está oculta ou o link do destaque recebe foco pelo teclado.
- Esta decisão reduz a adaptação a usuários que preferem menos movimento e pode comprometer requisitos de acessibilidade. As demais funcionalidades e dados permanecem intactos.

## Carousel Fix (v2.1.3)
- A preferência de movimento reduzido não bloqueia mais o temporizador do carrossel. As notícias avançam a cada cinco segundos mesmo quando o sistema desativa animações.
- Nesse modo, a troca ocorre sem efeitos decorativos e o indicador de progresso avança em cinco passos discretos. A rotação permanece suspensa apenas se a aba estiver oculta ou o link do destaque estiver focalizado pelo teclado.
- Corrigido o reinício ao mudar a preferência de movimento. Preservados o visual, os indicadores manuais e a rolagem nativa da versão anterior.

## Fluid Update (v2.1.2)
- Botão VL/Topo convertido em link HTML para `#topo`, com rolagem suave nativa pelo CSS (`scroll-behavior: smooth`); remove a animação quadro a quadro do JavaScript. O navegador controla a rolagem; a preferência de movimento reduzido a desativa.
- Destaques avançam a cada 5 segundos; barra de progresso fina de 4 px sincronizada, indicadores centralizados e transição por dissolução da fotografia com entrada suave do texto.
- Botão de pausa explícito removido a pedido. Rotação suspensa apenas se a aba estiver oculta, o link estiver focalizado pelo teclado ou houver preferência de movimento reduzido. O controle manual por indicadores permanece. A remoção do controle de pausa pode limitar a conformidade com critérios WCAG para conteúdo em movimento.
- Mantidos layout, paleta, imagens, conteúdo, Formspree e armazenamento da v2.1.1.

## Smooth Update (v2.1.1)
- Carrossel automático com intervalo de 7 segundos, indicador de progresso sincronizado, navegação manual e controle de pausa/retomada. A rotação não para apenas por passar o mouse; pausa ao focalizar o link pelo teclado, esconder a aba ou selecionar pausa. Respeita a preferência por movimento reduzido.
- Botão VL/Topo e marca da página inicial com rolagem suave em curva de aceleração/desaceleração, duração adaptada à distância (450–1050 ms), cancelamento por rolagem, toque ou teclado e modo instantâneo com movimento reduzido.
- Demais funcionalidades e identidade visual da v2.1.0 preservadas.

## Editorial Contrast Update (v2.1.0)
- Fundo bege mais escuro (`#d3c1a2`) e cards em papel claro; modo escuro com fundo carvão mais profundo (`#242422`).
- Fotografias da página inicial com dessaturação moderada (35% de cinza), recuperando a cor original ao passar o mouse, focalizar o link ou tocar/pressionar. As retículas sobre as fotos também desaparecem nesse estado.
- Botões ovais, bordas suavizadas nos campos e cartões e retículas decorativas nos quatro cantos.
- Barra de navegação compacta acompanha a rolagem, mantendo tema e menu acessíveis. Botão VL/Topo retorna ao início suavemente na página atual. A marca grande continua levando à página inicial nas outras páginas. O botão flutuante separado foi substituído por este controle.
- Preserva a configuração do Render, os dados do navegador, as seis interações obrigatórias e a integração Formspree.

## Editorial Update (v2.0.0)
- Identidade de jornal impresso: masthead tipográfico, monograma VL, novo favicon, manchetes serifadas, linhas editoriais e retículas CSS.
- Modo claro em papel bege e modo escuro em carvão com retículas pretas. Fotografias da página inicial tratadas em escala de cinza; capas das matérias preservadas em cores.
- Cabeçalho com data local, navegação e tema; clique na marca da página inicial rola suavemente ao topo sem recarregar. Nas demais páginas a marca leva à página inicial. Na v2.1.0, o botão VL/Topo foi incorporado à barra superior.
- Animações respeitam preferências de movimento reduzido. Fontes locais, sem bibliotecas adicionais de animação.
- Mantida a grade editorial mista 2C, dropdown mobile 1B, carrossel 3C, FAQ 4B e as seis interações obrigatórias.
- As cinco notícias e as imagens jornalísticas existentes permanecem inalteradas. Mantidos dados e chaves de armazenamento da v1.3.5.

## Atualizações preservadas da Clear Update (v1.3.5)
- Remoção da importação automática por URL, Microlink e servidor Node.js.
- Publicação manual com fonte opcional, sem banco de dados.
- Migração de notícias do armazenamento da v1.3.4 para um registro que identifica notícias estáticas já vistas; exclusões não reaparecem e novos IDs são incorporados.
- Sidebar abaixo do conteúdo em telas pequenas; menu dropdown, grade editorial 2C, carrossel 3C e FAQ 4B preservados.
- Tipografia mais legível, animações leves e suporte a preferência de movimento reduzido.
- Formulário de contato via Formspree, em segundo plano, sem abrir uma nova aba.

## Conteúdo e limitações
As notícias publicadas e exclusões são locais a cada origem e navegador; não são compartilhadas com outros usuários. Comentários duram enquanto a página permanece aberta. Edição de notícias iniciais: altere INITIAL_NEWS em js/script.js, usando um ID exclusivo por nova notícia. O formulário Formspree depende da conta, rede e configuração do serviço. O envio real deve ser testado pelo responsável pelo formulário. A previsão do tempo é ilustrativa/estática. Antes da entrega, preencher fotos, biografias, contatos autorizados dos autores, história da cidade e banners regionais.  Os nomes do grupo foram preenchidos, sem inventar informações pessoais. Os cartões agora apontam ao formulário de contato até que links reais e autorizados sejam fornecidos. Preserve a versão antiga como backup.
