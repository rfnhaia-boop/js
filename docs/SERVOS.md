# Área dos servos

Fluxo: `/servos/` → login da plataforma → solicitação → liberação pela coordenação → `/servos/area/` → ministério.

A landing acolhe tanto quem está chegando quanto quem já serve. As fotos de jovens e da mesa da Comunicação são artes ilustrativas criadas para esta experiência; não representam pessoas, salão ou equipamentos reais da comunidade.

## Acesso

O visitante entra com ChatGPT e solicita acesso informando nome, situação (`novo` ou `já serve`) e ministério. Nome, e-mail da conta, ministério e estado da solicitação ficam no D1. A coordenação, identificada no servidor pelo ID estável configurado na variável secreta `SERVOS_COORDINATOR_USER_ID`, pode liberar ou pausar acessos e ajustar o ministério. Um nome, e-mail ou parâmetro de URL nunca concede acesso.

O site permanece privado para a proprietária. O acesso da própria área dos servos funciona depois da barreira geral do Sites; para convidar servos reais, a audiência do site precisará ser definida conscientemente numa etapa posterior.

## Ministérios

Comunicação está funcional. Música, Acolhida, Intercessão, Liturgia e Estrutura aparecem como espaços em preparação. Essa lista é uma proposta inicial e deve ser confirmada pela coordenação antes de receber conteúdo definitivo.

## Comunicação

Servos da Comunicação criam posts com título, formato, data prevista opcional, legenda e imagem PNG/JPEG/WebP de até 8 MB. O post começa em rascunho, vai para revisão e somente a coordenação publica no mural interno. O autor ou a coordenação pode devolver para rascunho. Controle de versão evita que duas edições sobrescrevam uma à outra.

As imagens ficam no R2 e os registros no D1. As rotas verificam a identidade fornecida pela plataforma, o ministério, o estado do acesso e a autoria. Mutações exigem mesma origem. Publicar no mural não envia nada ao Instagram, não agenda redes sociais e não dispara mensagens. A integração social fica para uma próxima etapa.

Modo de demonstração: `/servos/area/?demo=1` e `/servos/comunicacao/?demo=1`. Pessoas e posts são fictícios; nada é persistido.
