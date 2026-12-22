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

## Imóveis e lançamentos

- **Imóveis à venda:** a lista fica em `src/data/imoveis.json`, no projeto que gera o site. O site mostra só os imóveis de terceiros que estão no Instagram, com as informações das legendas: Macknight, Estância Hípica, casa e terreno do Solar das Esmeraldas. Os outros 16 do Drive ficam guardados em `src/data/imoveis-aguardando-instagram.json`, com as fotos já tratadas, e voltam quando forem postados. As fotos ficam em `assets/img/imoveis/`: `<id>-c.jpg` é a capa e `<id>-0.jpg` em diante, a galeria.
  - Fonte: a pasta "Imóveis terceiros" do Drive da Charlene, com as fichas .docx e a planilha, cruzada com o Instagram.
  - Nomes de proprietários, endereços com quadra e lote e dados das fichas de captação não aparecem no site.
  - O preço só aparece quando já é divulgado no anúncio ou no Instagram. Nos outros casos, o site mostra "Sob consulta".
- **Lançamentos:** ficam na lista `LANC` em `src/build.py`, com capas em `assets/img/lanc/`. Os valores "a partir de" vêm das tabelas das construtoras.
  - Residencial Cachoeira e Jardim do Éden ainda não têm foto e mostram "Fotos em breve".
- **Ficaram de fora por falta de dados ou de fotos no Drive:**
  - Casa Silmara (Sumaré) e terreno do Jardim Manacás (SBO): sem ficha.
  - Chácara Green Village e terreno do Estância Hípica: sem fotos.
  - Portal Torres de Boreal, Riviera Home Resort, Vila Botanique, Di Capri, Residencial Vicensi e Wyn Residence: só aparecem no Instagram, sem fotos no Drive.

## Publicação

- **Site oficial:** https://classeaprimeimoveis.com.br, na conta de hospedagem u345407687.
- **Deploy:** o site sai deste repositório (branch `main`) por deploy automático da Hostinger. Cada push atualiza o site no ar. A antiga prévia em classeaprimeimoveis.nickgomes.com foi excluída em 21/12/2026.
- **Endereços:** as páginas abrem sem ".html", por exemplo /quem-somos e /imoveis. O `.htaccess` serve a página certa e redireciona (301) os endereços antigos com ".html" para os novos, mantendo os parâmetros.
- **SEO:** o `canonical`, o `sitemap.xml` e o `robots.txt` apontam para o .com.br, para o Google indexar o domínio oficial.

## Conteúdos e depoimentos

- Os 6 artigos da página Conteúdos ficam em `src/artigos.py` (no projeto do site) e viram páginas próprias, como `/fgts-na-compra-do-imovel`. Regras revisadas em 22/12/2026.
- As capas dos artigos são fotos de banco gratuito (Pexels), em `assets/img/conteudos/`, sem etiqueta.
- Os depoimentos do início e da página Depoimentos são textos de exemplo validados pela cliente, com a nota "Histórias de exemplo". Trocar por depoimentos reais (com autorização dos clientes) e retirar a nota.
