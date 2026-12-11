# Jovens Sarados — Laboratório dos Padroeiros

Mockup navegável reconstruído em Next.js 16.4.6, React 19.3.1, TypeScript e Motion.

## Desenvolvimento

`npm ci` e `npm run dev` iniciam o projeto. `npm run build` exporta as páginas em `out/`. `npm run typecheck` verifica os tipos.

## Experiências

- Início: Tau cinematográfico com movimento, jornadas e cinco pedras.
- Jardim: intenções pessoais, luzes e minuto de oração.
- Oratório: três situações, escolhas e missões.
- Coragem: quatro etapas com reflexões e progresso.
- Atlas: mapa Natural Earth, zoom, busca, seleção e fontes originais.
- Encontros: agenda, mapa, calendário e plano pessoal de participação.
- Minha caminhada: progresso real, notas e preferências.

## Dados

O protótipo usa localStorage (`js-caminhada-v2`). Não há backend, cadastro, sincronização, mural público nem envio de intenções. O plano de ir ao encontro não é inscrição. A publicação permanece restrita ao proprietário.

## Artes e referências

Cinco PNGs gerados para este projeto em `public/art`. O Tau parte da referência visual anteriormente fornecida; a fotografia definitiva ainda pode orientar uma substituição. Cenas ilustrativas, sem alegar fotografias da comunidade. Tipografia Outfit e DM Sans sob SIL OFL (licenças em `public/fonts`). Geografia Natural Earth via world-atlas, domínio público; gerar novamente com `node scripts/build-map.mjs`.

Horários e comunidade reaproveitados do briefing anterior: 17h Missa, 18h15 encontro JS, Paróquia Cristo Redentor, Várzea Paulista. Atlas usa o catálogo da Associação Carlo Acutis, com fontes vinculadas em cada destino.

## Validação desta versão

Build de produção, TypeScript e navegação no navegador. Testados criação e persistência de oração, reflexão e progresso após recarregar, resposta às escolhas do oratório, busca sem acento e seleção do atlas, plano de encontro e painel pessoal. Revisão visual desktop e viewport móvel de 390px; menu móvel e mapa sem rolagem horizontal interna. Sem integração de backend nesta entrega.

## Interações da Alegria e dos pequenos gestos

O Jardim também funciona na página de padroeiros. Intenções viram velas clicáveis, com sugestões de início e minuto de oração no cenário. As cinco pedrinhas incluem contas táteis do terço, preparação para adoração, frase pessoal, escolha de renúncia e exame do dia. Marcar um gesto ilumina sua raiz. As novas anotações aparecem na caminhada, e as abas do mesmo navegador acompanham as atualizações de armazenamento.

QA: velas, releitura, persistência, pausa e conclusão real do minuto; contas sequenciais; tabs por teclado; notas e escolhas; atualização entre duas abas; visual e controles móveis a 390px sem overflow horizontal.

## Terço guiado

A rota `/terco/` oferece o Terço Mariano (quatro grupos de mistérios, recomendação por dia em São Paulo, oração de Fátima opcional) o Terço da Misericórdia e a Coroa de São Miguel. Sequência e textos em `src/lib/rosary.ts`; interface em `src/components/Rosary.tsx`. Dez contas por dezena, retorno à oração anterior, pausa, retomada, texto ampliado e confirmação antes de recomeçar. O índice e a configuração ficam em `js-rosary-v1` no localStorage; não há backend, áudio ou sincronização entre aparelhos. A conclusão registra o gesto `stone-terco` na caminhada existente.

Validação: `node --experimental-strip-types --test tests/rosary.test.mjs` cobre os quatro grupos, as 53 Ave-Marias (3 iniciais + 50 das dezenas), a oração de Fátima opcional, as 50 invocações da Misericórdia e três finais, o fuso e a restauração validada. QA pelo navegador: ambos os modos até a conclusão, contas clicáveis, troca de mistério, retorno, pausa/recarregamento e retomada, confirmação de reinício, viewport móvel de 390px sem transbordamento horizontal.

Referências: Vaticano, https://www.vatican.va/special/rosary/documents/misteri_po.html ; Canção Nova, https://santuario.cancaonova.com/oracao/terco-da-misericordia/ . As reflexões dos mistérios são textos autorais de apoio, não citações bíblicas.


## Retratos e contas completas

Galeria dos quatro inspiradores, retratos nos cartões e apresentação individual antes de cada experiência. Fontes dos retratos em `src/components/PatronPortraits.tsx`, também acessíveis na interface: Jovens Sarados (Nossa Senhora da Alegria e João Paulo II), Associação Carlo Acutis e Salesianos de Dom Bosco. Os recortes transparentes de Maria e João Paulo II foram preparados com IA a partir dessas referências; as imagens originais são preservadas em `public/patrons/`. Carlo e Dom Bosco utilizam as fotografias dessas fontes.

O desenho compacto do Mariano mostra crucifixo, Pai-Nosso e três Ave-Marias iniciais no pendente, além do Pai-Nosso do mistério e dez contas reutilizadas a cada dezena. Cada conta está vinculada ao índice real da oração; a contagem reinicia somente no próximo mistério. As contas futuras ficam desabilitadas e as anteriores permitem voltar.

São Miguel segue a forma publicada pela Basílica de São Miguel Arcanjo: abertura, nove saudações aos coros (cada uma com Pai-Nosso, três Ave-Marias, Glória e invocação), quatro Pai-Nossos finais em honra de Miguel, Gabriel, Rafael e Anjo da Guarda, antífona, oração final e Sinal da Cruz. Referência: https://basilicasaomiguelarcanjo.org.br/oracoes/ . O desenho traz três contas por coro e quatro contas finais, sem aplicar a sequência mariana a essa devoção.

Validação adicional: 12 testes de sequência e mapeamento das contas, TypeScript e build. Navegador: três Ave-Marias iniciais, dez contas completas e reinício no segundo mistério; nove coros de São Miguel, retomada após recarregar e conclusão dos quatro Pai-Nossos e orações finais; retratos no desktop e em viewport de 390px sem overflow horizontal.


## Tau e entrada do terço

O PNG transparente `public/art/tau-icon.png` substitui o Tau vetorial da navegação e do rodapé. Recorte gerado a partir do Tau de madeira da arte principal, mantendo o contorno e a iluminação dourada; versão de 256px para exibição a 48px no desktop e 41px no celular.

A entrada do terço usa uma composição em arco com o cenário do Jardim e as contas desenhadas em código, seleção agrupada das três devoções, resumo que responde à escolha e início em destaque. No celular, o desenho torna-se uma apresentação compacta. A sequência de oração e a persistência continuam usando o mesmo modelo. QA: troca dos três modos, começo, pausa e retomada; largura móvel de 390px sem rolagem horizontal; 12 testes da sequência e verificação TypeScript.


## Oração, conclusão e vídeos

Leitor com progressão real das etapas, indicação da próxima oração, contas recolhíveis no mobile e novo encerramento com Tau, luz e agradecimento opcional salvo no navegador. Player do YouTube carregado apenas ao tocar em Dar play, fechado por desmontagem do iframe; sem sincronização automática com as contas. Quatro gravações marianas do Padre Paulo Ricardo, Misericórdia da Canção Nova e São Miguel do canal Gustavo Moreira, com identificação e link direto. Mapeamento em `src/lib/rosary-videos.ts`. O player de São Miguel carregou título, controles e duração na revisão de navegador; reprodução depende do YouTube e das regras do navegador. A miniatura tem fallback visual se não carregar.

## Maranatá

Rotas: `/maranata/`, `/maranata/convite/`, `/maranata/convites/`, `/maranata/participante/` e `/maranata/guia/`. Arte ilustrativa autoral em `public/art/maranata.png`. Convite com envelope, revelação animada, nome opcional em query string e botões arredondados com transparência. Formulário de personalização com prévia e cópia de link, sem enviar mensagens. Nome na URL não é token de acesso.

O portal é uma demonstração explicitamente identificada; os campos de login/senha estão desabilitados e nenhum dado de autenticação é recebido. O site permanece owner-private. Ainda não há cadastro de participantes, convites privados, recuperação de senha, banco ou controle de permissões individuais. Checklist usa o armazenamento local existente e não diferencia pessoas no mesmo navegador.

Guia editorial inicial, com versão de impressão/salvar PDF pelo navegador; roteiro proposto de vídeo de boas-vindas disponível no portal, sem fingir que o vídeo foi gravado. Data, local, chegada, programação, alimentação, transporte e hospedagem aguardam confirmação da equipe. Plano de produção e acesso em `docs/MARANATA.md`.

QA: prévia personalizada Rafael, envelope/carta/modal/portal, checklist, roteiro, guia; telas a 390px sem overflow horizontal. Terço São Miguel percorrido até a nova conclusão, agradecimento salvo e restaurado, vídeo abrindo e fechando, contas recolhíveis no mobile.
