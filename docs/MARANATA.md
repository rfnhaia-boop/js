# Maranatá — convite, cadastro e área de membros

Fluxo: `/links/` → `/maranata/` → `/maranata/convite/` → `/maranata/cadastro/` → `/minha-area/`.

A landing usa arte original de capela na floresta, tipografia editorial e botões arredondados. As imagens são ilustrativas: não representam o local real do retiro. O convite abre com envelope animado, selo Tau e carta, respeitando movimento reduzido.

## Convites

- Aberto: `/maranata/convite/?origem=aberto`.
- Personalizado: `/maranata/convite/?origem=pessoal&nome=Convidado`; gerador existente em `/maranata/convites/`.
- O nome na URL apenas personaliza a carta. Não comprova identidade, garante vaga ou concede acesso. Não houve envio a participantes.
- Central administrativa com emissão, expiração e revogação de tokens individuais permanece para próxima etapa.

## Cadastro e acesso

Nome, e-mail de contato e cidade obrigatórios; WhatsApp opcional; autorização de uso dos dados. Primeiro o formulário e a revisão; depois acesso via conta ChatGPT e confirmação final do cadastro. Rascunho fica nesta aba por até 24 horas e é removido ao concluir. Não há campos de senha nem autenticação própria simulada.

Next.js gera o cliente; Worker atende as APIs; D1 guarda cadastro e checklist. Identidade vem exclusivamente dos cabeçalhos validados pela plataforma Sites. Leituras e escritas filtram pelo usuário autenticado. Cadastro é idempotente por conta. Mutações exigem JSON e mesma origem. O e-mail informado é contato, não identidade de acesso.

O site mantém audiência privada da proprietária. Essa proteção externa precede toda a experiência, mesmo que a etapa de cadastro dentro do produto fique depois do convite. Os links ainda não estão liberados para participantes externos. Para um produto público com e-mail/senha próprios será necessária infraestrutura compatível fora desta autenticação gerenciada.

A área reúne convite Maranatá, acolhida JS, guia, oração, materiais em preparação e checklist salvo por conta. Cadastro não confirma participação no retiro. `/minha-area/?demo=1` e `/maranata/cadastro/?demo=1` exibem exemplos explícitos sem gravar dados.

## Materiais e edição

Guia navegável/imprimível em `/maranata/guia/`, primeira versão para revisão da equipe. Roteiro de boas-vindas de 45–60 segundos em `/maranata/preparacao/`; vídeo ainda não gravado. Data, horário, local, valor, programação, transporte e requisitos da edição aguardam confirmação. Não foram copiados de outras edições.

Referências sobre o retiro: https://blog.cancaonova.com/cuiaba/2025/09/30/44maranatha/ e https://blog.cancaonova.com/riodejaneiro/i-retiro-maranatha-jovens-sarados-no-rio-de-janeiro/ .

## Implementação e verificação

`npm run build` gera Next.js + Worker em dist; `npm run test:members` verifica identidade, persistência, isolamento entre contas, idempotência, validação, origem e checklist usando SQLite e a migração real. Drizzle mantém o esquema e migrações. Após publicação, migrações aplicadas não devem ser alteradas.

Revisão visual desktop e celular 390 px; fluxo aberto, carta, dados, revisão, demonstração da área e acolhida. O modo de exemplo não verifica login real da plataforma. Para testes de API locais, usar o Worker com bindings locais; o servidor Next de desenvolvimento não atende essas APIs.
