# Classe A Prime Imóveis · site institucional

Site da Classe A Prime Imóveis, imobiliária de assessoria imobiliária em Nova Odessa (SP) e região.
Feito por Nick Gomes.

## Páginas

| Arquivo | Página |
| --- | --- |
| `index.html` | Início, com a prévia de cada parte do site |
| `quem-somos.html` | Quem somos, como trabalhamos, valores, serviços e visão de futuro |
| `imoveis.html` | Imóveis à venda, com filtro por tipo |
| `simulador.html` | Endereço antigo: redireciona para a aba Simulação e contato |
| `vender.html` | Anuncie ou avalie seu imóvel |
| `equipe.html` | Equipe |
| `depoimentos.html` | Depoimentos e entregas de chaves |
| `conteudos.html` | Conteúdos |
| `corretores.html` | Seja corretor parceiro |
| `contato.html` | Simulação e contato: pedido de simulação enviado à Charlene pelo WhatsApp (o site não calcula parcelas nem salva dados), canais e dúvidas |

## Arquivos compartilhados

- `assets/styles.css`: visual de todas as páginas (cores, tipografia, layout e animações).
- `assets/site.js`: menu, animações, pedido de simulação, formulários, imóveis, perguntas frequentes e assistente virtual.
- `assets/img/`: fotos da Charlene, favicon (`favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`) e ícones 192/512. O `favicon.ico` também fica na raiz.
- O logo do cabeçalho e do rodapé é vetorial (letras em contorno), definido no `<symbol id="logo">` de cada página.
- `assets/img/ilus/`: **imagens ilustrativas** de bancos gratuitos (Pexels), só para a prévia: imóveis de exemplo, entregas de chaves e capas dos conteúdos. Cada uma aparece com o selo "Imagem ilustrativa".
- Assistente virtual: se chama **Prime** e mostra um balão de boas-vindas uma vez por visita.
- `assets/fonts/`: fontes hospedadas no próprio site (Plus Jakarta Sans e Playfair Display no texto; Yeseva One e Poppins só no logo).

## Contatos usados no site

- WhatsApp que recebe os formulários e a assistente: (19) 99224-4516 (`WA` no topo de `assets/site.js`).
- E-mail: classeaprime.imoveis@gmail.com.

## Pendências antes de publicar

- Trocar **todas** as imagens de `assets/img/ilus/` por fotos reais antes de publicar no domínio final. As fotos das entregas de chaves são de pessoas de banco de imagem e não podem ir ao ar como se fossem da imobiliária. As fotos da Charlene e da Viviane Berni (equipe, `assets/img/viviane-berni.jpg`) já são reais.
- Imóveis reais da carteira (hoje são 6 exemplos, na lista `IMOVEIS` de `assets/site.js`).
- Lançamentos em destaque (carrossel do início): hoje são 6 exemplos (lista `LANC` em `src/build.py`, fotos `assets/img/ilus/lanc-*.jpg`). Trocar pelos lançamentos reais que a Charlene enviar, com construtora, cidade, tipologia e valor inicial.
- Equipe: por enquanto só a Viviane Berni (corretora de imóveis). Pedir o CRECI dela, se ela quiser mostrar no site. O topo do início mostra o CRECI jurídico 056028-J.
- Trocar os 3 **depoimentos ilustrativos** (início e página de depoimentos, lista `DEPO` em `src/build.py`) por depoimentos reais de clientes, com autorização. Os atuais são fictícios e não podem ir ao ar.
- Confirmar a grafia Cemara/Semara e se as comissões dos corretores podem ficar públicas.

## Publicação

Site estático: basta publicar o conteúdo deste repositório na raiz do domínio (por exemplo, pela implantação automática do GitHub na Hostinger).
