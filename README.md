# Navalha & Brasa Barbearia — site demonstrativo

Site demonstrativo de portfólio para uma barbearia masculina fictícia, criado para mostrar como uma página profissional pode apresentar serviços, clube de assinatura e agendamento pelo WhatsApp sem fila e sem complicação para o cliente.

> Marca, preços, horários, barbeiros e contato são fictícios. Nenhum depoimento ou resultado de corte é prometido — a página deixa isso claro no conteúdo.

## O que a página tem

- **Hero premium escuro** em camadas de CSS (couro, madeira e brilho âmbar, sem arquivo de imagem), chamada forte e horários em destaque
- **Serviços com preços e duração**: 12 serviços em 4 categorias (Cortes, Barba, Combos, Cuidados), com filtro por categoria e selo nos mais procurados
- **Clube de assinatura demonstrativo**: 3 planos mensais fictícios (Essencial, Clássico com selo de destaque e Premium) com preço/mês, benefícios e cortes incluídos; a página deixa claro que nenhuma cobrança recorrente real é feita
- **Contador demonstrativo de cortes restantes** em cada plano: botões −/+ simulam o uso dos cortes do mês e o saldo fica salvo só no navegador (`localStorage`), rotulado como simulação local
- **Galeria de cortes ilustrativa**: 6 estilos nomeados (degradê navalhado, social clássico, buzz, barba desenhada, topo alto modelado e combo corte + barba) em painéis de gradientes/texturas CSS rotulados como ilustrativos demonstrativos — não são fotos de clientes; cada estilo pré-seleciona o serviço correspondente no agendamento
- **Avaliação gratuita do estilo na primeira visita** em destaque (hero e seção de agendamento): pré-seleciona o serviço de R$ 0 demonstrativo e o fluxo confirma sem etapa de pagamento, sem Pix/cartão e sem promessa de resultado
- **Escolha do barbeiro** no agendamento: três barbeiros fictícios demonstrativos ou "sem preferência", refletida no resumo ao vivo, na mensagem do WhatsApp, no lembrete e no retorno
- **Barbeiros com "meu barbeiro" favorito**: seção com cartões dos três barbeiros fictícios (especialidade demonstrativa), botão para marcar/remover o favorito nos cartões e no próprio agendamento; o favorito fica salvo só neste navegador (`localStorage` validado), já vem pré-selecionado ao abrir o agendamento e pode ser trocado ou removido a qualquer momento
- **Agenda da semana demonstrativa** dentro do agendamento, logo após a escolha do barbeiro: grade de segunda a domingo (sábado com grade reduzida, domingo fechado, horários de hoje que já passaram desabilitados) com os horários livres e ocupados do barbeiro escolhido — inclusive o favorito pré-selecionado —, legenda (livre / ocupado demonstrativo / já passou / fechado) e navegação de semana limitada à semana atual e ao teto de 60 dias do campo de data. Os ocupados são fictícios e determinísticos (hash de barbeiro + data + horário, sem sorteio: o mesmo estado ao recarregar, agendas diferentes por barbeiro, equilíbrio com pelo menos 2 livres futuros em dia aberto); em "sem preferência", o horário só aparece ocupado se todos os barbeiros estiverem ocupados. Tocar num horário livre preenche data e horário do formulário (com destaque, `aria-pressed` e anúncio para leitor de tela); trocar o barbeiro redesenha a agenda e limpa a seleção se o horário estiver ocupado para o novo barbeiro; os ocupados também aparecem desabilitados no campo de horário, com o sufixo "(ocupado — demonstrativo)", e o envio não aceita horário ocupado, passado ou domingo
- **Fila de espera com aviso demonstrativo**: formulário com nome opcional, barbeiro, serviço e dia/horário desejados (domingo bloqueado e horários passados escondidos, como no agendamento); a entrada fica salva neste navegador, mostra posição simulada estável, gera a mensagem pronta de aviso para copiar ou abrir no WhatsApp fictício e permite sair da fila — deixando claro que nenhum aviso automático real é enviado
- **Benefício de aniversário demonstrativo**: campo de dia e mês apenas (sem ano e sem dado sensível), salvo localmente e validado (29/02 aceito, com benefício em 28/02 nos anos sem dia 29); se for o dia, o mês atual ou faltarem até 30 dias, mostra acabamento de barba fictício com código demonstrativo `ANIV-BARBA-DEMO`, sem garantir benefício real; dá para remover a data salva
- **Produtos com sacola demonstrativa**: catálogo fictício de 8 itens (pomada, óleo de barba, balm, shampoo, cera, tônico pós-barba, pente e kit viagem) com preços; sacola em gaveta acessível (`dialog` com Esc e foco devolvido) com adicionar, remover, ajustar quantidade (1–9), subtotal e total (retirada demonstrativa grátis), salva neste navegador; finaliza reutilizando a etapa de pagamento demonstrativa existente (contexto de produtos, sem lembrete de horário) e gera a mensagem da sacola para o WhatsApp fictício — nenhuma venda real é feita
- **Cartão fidelidade digital demonstrativo**: cartão visual com 10 espaços de carimbo, botões para adicionar/remover carimbo simulando visitas e reiniciar, barra de progresso acessível e recompensa fictícia com código `FIDELIDADE-DEMO-10` ao completar; simulação salva só neste navegador
- **Agendamento pelo WhatsApp**: o cliente escolhe serviço, combo ou plano do clube, barbeiro, data e horário de preferência, nome e observações — a página monta a mensagem completa e abre o WhatsApp pronta para enviar
- **Lembrete do horário**: na tela de confirmação, a página monta uma mensagem pronta de lembrete com serviço, barbeiro, data e horário, com botão para abrir no WhatsApp (número fictício) e opção de copiar o texto — demonstrativo, sem envio automático
- **Lembrete de retorno demonstrativo**: após agendar (serviço, combo, clube ou avaliação), a confirmação sugere retorno em 21 dias com data calculada e mensagem pronta para copiar/abrir no WhatsApp fictício, deixando claro que nada é enviado automaticamente; a última visita fica salva só no navegador e, ao voltar, um aviso oferece agendar o retorno ou dispensar
- **Filtro que lembra a última categoria** escolhida (`localStorage`, validado contra as categorias reais) e restaura ao abrir
- **Tema claro/escuro**: segue o aparelho (`prefers-color-scheme`) e tem botão manual no topo cuja escolha fica salva neste navegador, com contraste legível nos dois temas (o hero permanece escuro premium nos dois)
- **Barra fixa no celular** com "Agendar horário" e "Ver o clube" sempre visíveis, com espaço reservado no fim da página para não cobrir o conteúdo
- **Prova social honesta e demonstrativa**: seção que mostra o que dá para conferir na própria página (preço visível, avaliação do estilo, sem promessa milagrosa) e deixa claro que depoimentos reais só entrariam com autorização — nenhum depoimento, nome ou avaliação fictícia
- **Horários que se ajustam ao dia**: sábado com grade reduzida, domingo bloqueado com aviso gentil, horários já passados escondidos no dia de hoje e limite de 60 dias para agendar
- **Resumo ao vivo** da escolha antes de enviar, com mensagens de erro claras e acessíveis
- **Etapa de pagamento demonstrativa** ao fechar o agendamento: Pix, cartão de crédito com parcelas ou pagar no local, com tela de confirmação antes de enviar pelo WhatsApp; planos do clube entram pelo valor da mensalidade, sem cobrança recorrente real
- **Seção sobre** com painel ilustrativo em CSS/SVG (sem fotos), diferenciais e posicionamento honesto sobre resultados
- **Quiz rápido "qual corte combina com você"**: três perguntas (estilo procurado, barba, frequência) que sugerem um serviço, combo ou plano do clube do catálogo, com preço e duração/cortes incluídos e botão que pré-seleciona a sugestão no agendamento; aviso honesto de que não é diagnóstico de cabelo ou pele
- **Atendimento inicial com orçamento por perguntas rápidas**: objetivo, serviços escolhidos (serviços e planos do clube), prazo e nome opcional geram resumo com total demonstrativo somado dos preços do catálogo, mensagem pronta para o WhatsApp fictício e opção de copiar — sem compromisso, valor final confirmado na conversa
- **Internet fraca/offline**: `sw.js` (service worker com cache versionado) guarda o essencial (HTML, CSS e JS) neste aparelho; navegação tenta a rede e cai para a cópia salva sem conexão, arquivos abrem do cache e atualizam em segundo plano; registro protegido só em http(s) — em `file://` nada é registrado e a página segue normal; aviso honesto na página quando está offline ou a conexão parece fraca
- **Horários de atendimento** e **perguntas frequentes** (avaliação, clube, agendamento com agenda da semana, remarcação, pagamento, retorno, fila de espera, barbeiro favorito, produtos e fidelidade/aniversário)
- Botão flutuante de WhatsApp, menu móvel, animações suaves de entrada e respeito a `prefers-reduced-motion`
- Movimento cinematográfico: hero em camadas com título revelado palavra por palavra, parallax leve, revelação escalonada por rolagem, contadores do próprio catálogo, barra de progresso de leitura e microinterações nos botões e cartões (CSS + JS puro, só `transform`/`opacity`, desligado com `prefers-reduced-motion`)

## Tecnologias

- HTML5 semântico, CSS3 (variáveis, grid, flexbox) e JavaScript puro, sem framework
- Fontes Oswald e Barlow (Google Fonts)
- SEO básico: meta description, Open Graph e dados estruturados (JSON-LD) de barbearia/salão
- Acessibilidade: foco visível reforçado, link para pular ao conteúdo, labels e ajudas ligadas aos campos (`aria-describedby`), contagem e resumo anunciados (`aria-live`), menu fechável com Esc devolvendo o foco, modal com foco inicial no título, Esc nativo e foco devolvido a quem abriu, FAQ com `details/summary`
- Sem arquivos de imagem: hero, galeria e painel "sobre" são gradientes, texturas CSS e SVG inline, rotulados como ilustrativos demonstrativos

## Como rodar

É um site estático: basta abrir o `index.html` no navegador ou servir a pasta com qualquer servidor simples:

```bash
python3 -m http.server 8000
# depois acesse http://localhost:8000
```

## Pagar agora ou no dia + área do profissional (demonstrativo)

No agendamento, o cliente escolhe **pagar agora** (Pix/cartão demonstrativo no site) ou **pagar no dia** do atendimento (confirmação direta, sem etapa de pagamento); a escolha aparece no resumo, na confirmação e na mensagem do WhatsApp fictício. Itens gratuitos (R$ 0) não mostram essa escolha.

A seção **“Meu dia”** demonstra a área do profissional: agenda do dia organizada a partir dos mesmos horários ocupados demonstrativos da agenda da semana (cliente e serviço fictícios por horário), lembrete do próximo atendimento, produtos vendidos pelo site no dia (fictícios) totais do dia, **controle financeiro demonstrativo** (faturamento diário, semanal e mensal de serviços + produtos, já pago vs. a receber no dia, gráfico de barras da semana em CSS e entradas do mês por serviço e por produto, tudo fictício e consistente com a agenda demonstrativa) e **estoque demonstrativo** dos produtos vendidos (quantidade fictícia, estoque mínimo, aviso de baixo/acabando/sem estoque e entrada/saída simuladas salvas só neste navegador, com restauração das quantidades), com navegação entre profissionais e dias. Num projeto real, essa área teria login do profissional e dados vindos do sistema da casa.

## Pagamento (demonstrativo)

A página tem uma etapa de pagamento no fechamento, com três opções:

- **Pix** — QR Code ilustrativo e código copia-e-cola fictício
- **Cartão de crédito** — formulário demonstrativo com máscara, conferência de formato e parcelas em até 6x (use o cartão de teste `4242 4242 4242 4242`)
- **Pagar no local, no dia do atendimento**

É uma **simulação visual**: nenhum pagamento real é processado, nenhuma cobrança recorrente do clube é criada, nenhum dado de cartão é enviado para servidor ou armazenado, e a tela de confirmação deixa isso explícito (pedido `DEMO-XXXXXX`).

Num projeto real, o pagamento entra por um **provedor/gateway reconhecido** (Pix e cartão, incluindo assinatura recorrente do clube): o cliente paga na página segura do provedor ou com os dados trafegando direto para ele — o site **nunca armazena número de cartão**. A confirmação do pagamento chega ao sistema por **webhook verificado** (assinatura conferida) do provedor, e só então o agendamento/assinatura é dado como pago, com cancelamento do clube claro e sem fidelidade escondida.

## Como adaptar para uma barbearia real

1. Troque a constante `WHATSAPP` no início do `script.js` pelo número oficial (código do país + DDD + número, só dígitos).
2. Ajuste as listas `SERVICOS`, `PLANOS` (clube), `PROFISSIONAIS` (barbeiros reais) e `PRODUTOS` (catálogo da sacola) no `script.js` com preços, durações e benefícios reais. Fila de espera, favorito, aniversário, sacola e fidelidade são simulações locais: numa barbearia real, fila/aviso, saldo de fidelidade e benefício de aniversário viriam do cadastro do cliente no sistema da casa.
3. Ajuste `HORARIOS_SEMANA` e `HORARIOS_SABADO` conforme a agenda da barbearia. A agenda da semana demonstrativa gera os ocupados fictícios por hash determinístico (`horariosOcupadosDemo`/`estadoSlotAgenda` no `script.js`): numa barbearia real, troque essa geração pela disponibilidade vinda do sistema da casa (agenda de cada barbeiro, com reserva/bloqueio do horário ao confirmar), mantendo a confirmação final no WhatsApp.
4. Substitua marca, textos e horários no `index.html`; se quiser fotos reais dos cortes, troque os painéis da galeria por fotos com autorização dos clientes e ajuste o `sw.js`.
5. Remova a faixa de "projeto demonstrativo" do topo e do rodapé.
6. Publique em qualquer hospedagem estática (Netlify, Vercel, GitHub Pages) e conecte o domínio da barbearia.

## Estrutura

```
demo-barbearia/
├── index.html      # página completa
├── estilo.css      # identidade visual escura premium (couro/madeira/âmbar), responsivo
├── script.js       # serviços, clube, barbeiros/favorito, agenda da semana demonstrativa, galeria, quiz, produtos/sacola, fidelidade/aniversário, orçamento, agendamento e fila de espera
└── sw.js           # cache versionado do essencial, v4 (internet fraca/offline)
```

## Segurança

- **Pagamento sem guardar cartão**: esta página nunca pede nem guarda número, validade ou CVV. O fluxo demonstrativo mostra Pix fictício e cartão apenas como simulação de parcelas; num projeto real, o cliente paga pelo Pix do negócio ou pelo link seguro da operadora de pagamento (ex.: PagBank ou InfinitePay), informa o cartão só na página da operadora e o dinheiro cai na conta cadastrada nela. Preço à vista, parcelas e taxa da operadora aparecem antes de confirmar.
- **Área do dono** (`#area-dono`, arquivos `seguranca.js` e `seguranca.css`): senha forte obrigatória (mínimo de 12 caracteres com maiúscula, minúscula, número e símbolo, sem senha comum, sequência óbvia ou nome do negócio), guardada só como hash com sal (PBKDF2) — nunca em texto puro. Verificação em duas etapas opcional com aplicativo autenticador (TOTP) e códigos de recuperação de uso único guardados como hash; o segredo do autenticador fica cifrado com a senha do dono. Sessão expira após 15 minutos de inatividade, tentativas erradas repetidas bloqueiam o acesso por alguns minutos, há registro de acessos e botão para desconectar de todos os aparelhos (trocar a senha também encerra as outras sessões).
- **Limite honesto da demonstração**: sem servidor, a credencial de teste e o registro ficam só neste navegador, e a redefinição de acesso demonstrativo apaga a senha de teste deste aparelho para ninguém ficar trancado fora da vitrine. Num projeto real de cliente, login, sessões, registro e recuperação rodam no servidor, com aviso ao dono em login novo — o desenho de segurança é o mesmo, com a proteção valendo em todos os aparelhos.
- **Painel do profissional protegido**: a área "Meu dia" (agenda, faturamento e estoque demonstrativos) só aparece depois do login do dono; sem login, a página mostra o aviso de área protegida.
