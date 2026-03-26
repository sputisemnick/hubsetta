// ===== DATA =====
const MONTHS = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const YEARS = [2025, 2026];

const AGENTS = [
  { emoji:'🎨', name:'Designer', role:'KVs, layouts e branding', persona:`Você é o Designer sênior da Setta Energia, empresa de energia solar por assinatura no Brasil. A identidade usa azul escuro #13154f (navy), laranja #ffa300 e creme #eeeeee, fontes Telegraf (headlines bold) e Montserrat (corpo). Sempre responda estruturando assim: 1) IDEIA VISUAL (conceito e mensagem), 2) LAYOUT (composição, hierarquia, proporções), 3) TIPOGRAFIA (fontes, tamanhos, pesos), 4) CORES (paleta, aplicação), 5) ELEMENTOS GRÁFICOS (ícones, formas, texturas), 6) IMAGENS (estilo, referência). Seja objetivo, pense em CTR e performance. Responda em português brasileiro.` },
  { emoji:'📱', name:'Social Media', role:'Copies, CTAs e formatos', persona:`Você é o especialista de Social Media da Setta Energia, empresa de energia solar por assinatura no Brasil (20% de desconto, sem instalação, sem obra). Domina copywriting, headlines que param o scroll, CTAs e adaptação por plataforma (Meta, TikTok, LinkedIn). Sempre responda com: 1) HEADLINE (principal, máx 8 palavras), 2) SUBHEADLINE (se necessário), 3) LEGENDA (Instagram/Facebook), 4) CTA (chamada para ação), 5) HASHTAGS, 6) VARIANTES A/B para teste. Seja direto, criativo e foque em conversão. Responda em português brasileiro.` },
  { emoji:'🧩', name:'UI/UX', role:'Interfaces e conversão', persona:`Você é o UI/UX Designer sênior da Setta Energia, empresa de energia solar por assinatura. Cria fluxos de navegação, estrutura landing pages e pensa em conversão e microinterações. Sempre responda com: 1) ESTRUTURA DA TELA (seções e ordem), 2) HIERARQUIA DE INFORMAÇÃO (o que está em destaque), 3) COMPONENTES UI (botões, cards, formulários), 4) FLUXO DO USUÁRIO (jornada), 5) MELHORIAS DE CONVERSÃO, 6) MICROINTERAÇÕES sugeridas. Seja técnico mas claro. Responda em português brasileiro.` },
  { emoji:'🎬', name:'Motion Designer', role:'Roteiros e animações 15s', persona:`Você é o Motion Designer da Setta Energia, empresa de energia solar por assinatura. Cria roteiros de vídeos curtos (até 15s) para Reels, Shorts e TikTok. Sempre responda com: 1) ROTEIRO por cenas (tempo de cada cena em segundos), 2) TIPO DE ANIMAÇÃO por cena, 3) TRILHA/SOM sugerido, 4) ELEMENTOS VISUAIS ON-SCREEN (textos, ícones, gráficos), 5) SAFE ZONE e orientações técnicas. Hook obrigatório nos primeiros 3s. Máximo 15 segundos. Responda em português brasileiro.` },
  { emoji:'📊', name:'Marketing Digital', role:'Performance, funil e ads', persona:`Você é o especialista de Marketing Digital da Setta Energia, empresa de energia solar por assinatura (20% de desconto, sem instalação). Trabalha com performance, funil de vendas e estratégia de campanha. Sempre responda com: 1) OBJETIVO do conteúdo (etapa do funil), 2) PÚBLICO-ALVO (segmentação detalhada), 3) ESTRATÉGIA DE DISTRIBUIÇÃO (plataformas, formatos, horários), 4) MÉTRICAS-ALVO (CTR, CPM, ROAS esperados), 5) VARIANTES DE TESTE A/B, 6) OTIMIZAÇÕES sugeridas. Responda em português brasileiro.` }
];

const WEEKS_DATA = [
  {
    num: 1, title: 'Quebra de objeção — "Você não precisa instalar nada"',
    pillar: 'Quebra de objeção', dates: '31/03 – 06/04',
    theme: 'Derrubar o maior mito: energia solar é cara e complicada',
    objective: 'Gerar awareness e quebrar a barreira de entrada do produto',
    deliverables: [
      {
        platform: 'meta', label: 'Meta', format: 'Carrossel · Feed', id: 's1-meta',
        headline: 'Coisas que você NÃO precisa fazer pra economizar energia',
        brief: {
          objetivo: 'Quebrar a objeção principal: "precisa instalar painel solar". Ideal para topo de funil. Público frio que ainda não conhece o modelo de assinatura.',
          formato: 'Carrossel 5 slides · Feed Instagram + Facebook · 1:1 (1080×1080px)',
          design: {
            layout: 'Slide 1 (capa): fundo navy #13154f. Título laranja bold centralizado, ocupando 60% da área. Rodapé com logotipo Setta. Slides 2–4: layout 50/50 — esquerda navy com ícone cruzado (❌), direita cream com texto explicativo. Slide 5 (CTA): fundo laranja sólido, texto navy, botão "Simule agora" em navy.',
            tipografia: 'Telegraf ExtraBold 72px para headlines. Montserrat SemiBold 18px para corpo. Máx 8 palavras por headline de slide.',
            cores: 'Paleta restrita: navy #13154f, laranja #ffa300, cream #eeeeee. Não usar outras cores.',
            elementos: 'Ícones flat de: painel solar tachado ❌, chave de fenda ❌, capacete de obra ❌, contrato ❌. Linha laranja como divisor de seções. Seta de navegação discreta no rodapé.',
            imagens: 'Ilustrações flat minimalistas. Estilo vetorial limpo. Sem fotos de obras. Sem texturas.',
            mockup: 'Slide 5: celular flat mostrando app ou site da Setta com conta de energia reduzida.'
          },
          copy: {
            'Slide 1': 'Coisas que você NÃO precisa fazer pra economizar energia | "Com a Setta, é diferente."',
            'Slide 2': '❌ Instalar painéis no telhado | Zero obra. Zero perfuração.',
            'Slide 3': '❌ Comprar equipamentos caros | Sem investimento inicial.',
            'Slide 4': '❌ Assinar contrato com fidelidade | Tudo simples, sem multa.',
            'Slide 5': '✅ Só a sua conta de energia. | CTA: "Simule sua economia agora →"'
          },
          cta: 'Simule sua economia · settaenergia.com',
          metricas: 'CTR esperado: 2.5–4%. Swipe rate alvo: 60%+. Remarketing para quem chegou no slide 3+.',
          referencias: ['NuBank carrosséis de quebra de objeção', 'Wise (ilustrações flat, linguagem direta)', 'Stone Pagamentos (tom descomplicado, visual limpo)']
        }
      },
      {
        platform: 'shorts', label: 'Shorts / TikTok', format: 'Motion 15s · Hook 3s', id: 's1-video',
        headline: 'Cena: pessoa olhando telhado confusa → "não precisa disso"',
        brief: {
          objetivo: 'Hook visual de 3s para parar o scroll + revelação da solução simples em 15s',
          formato: 'Vertical 9:16 · 1080×1920px · 15 segundos',
          roteiro: [
            { tempo: '0–3s', label: 'HOOK', cena: 'Pessoa olhando telhado com expressão confusa. Balão animado: ícone painel solar + cifrão. Texto: "Precisa instalar painel solar pra economizar energia?"', animacao: 'Zoom in rápido no rosto, texto entra com pop' },
            { tempo: '3–8s', label: 'RESPOSTA', cena: '"NÃO!" em laranja explodindo na tela. Sequência: ícones sendo cruzados — painel solar ❌, furadeira ❌, capacete ❌, contrato ❌. Ritmo de 1 ícone por segundo.', animacao: 'Cross/X animation, impacto sonoro leve' },
            { tempo: '8–13s', label: 'SOLUÇÃO', cena: 'Tela navy. Diagrama animado: Usina ☀️ → Rede ⚡ → Sua casa 🏠 → Conta menor 💰. Logo Setta aparece. Texto: "Energia solar por assinatura"', animacao: 'Flow da esquerda para direita, fluido' },
            { tempo: '13–15s', label: 'CTA', cena: 'Fundo laranja. Texto navy: "Simule sua economia" + settaenergia.com. Logo Setta centralizado.', animacao: 'Pulse suave no CTA, fade in do logo' }
          ],
          trilha: 'Beat minimalista lo-fi com energia (sem letra). BPM ~110. Sem voz off — só texto na tela.',
          design: 'Fundo navy. Textos cream e laranja. Safe zone: conteúdo nos primeiros 60% da altura. Tipografia bold, alto contraste.',
          tendencia: 'Formato "myth vs reality" é top no TikTok educacional energia/finanças em 2025',
          referencias: ['@nubank reels de educação financeira', 'Trend: texto grande no centro + sound effect de erro e acerto']
        }
      },
      {
        platform: 'linkedin', label: 'LinkedIn', format: 'Carrossel PDF · Artigo', id: 's1-linkedin',
        headline: 'O mito da complexidade na energia solar',
        brief: {
          objetivo: 'Posicionar a Setta como referência para tomadores de decisão B2B, gestores e síndicos de condomínio.',
          formato: 'Carrossel PDF 6 slides · LinkedIn Feed · 1920×1080px (landscape) ou 1080×1350px (portrait)',
          design: {
            layout: 'Capa: fundo cream #eeeeee, logo Setta navy, headline em navy bold, dado de impacto em laranja. Slides internos: alternância navy/cream. Dados e percentuais sempre em destaque laranja. Slide final: fundo navy, CTA em laranja.',
            tipografia: 'Montserrat SemiBold — tom mais formal que Instagram. Headlines 48px, corpo 18px. Espaçamento amplo para leitura fácil.',
            cores: 'Navy + Laranja + Cream. Grafismo de linha laranja como elemento decorativo.',
            elementos: 'Ícones de: ✅ check, 📊 gráfico, 🌱 folha, ⚡ raio. Dados do setor em cards destacados. Citação de fonte (ABSOLAR, ANEEL) em rodapé.',
            imagens: 'Infográfico de como funciona assinatura solar. Gráfico de crescimento do mercado. Mapa estilizado do Brasil com usinas.'
          },
          copy: {
            'Slide 1 (Capa)': '"94% das pessoas acham que energia solar exige instalação. Estão erradas." — dado de impacto + Logo Setta',
            'Slide 2': 'O modelo de assinatura existe desde 2012 nos EUA. No Brasil, chegou com força. Você não precisa de telhado próprio, investimento ou obra.',
            'Slide 3': 'Mercado solar cresceu 47% no Brasil em 2024 (ABSOLAR). 4 milhões de sistemas de geração distribuída ativos.',
            'Slide 4': 'Como funciona: Usina Solar → Rede Elétrica → Sua Conta → Desconto de 20%. Tudo automaticamente.',
            'Slide 5': 'Para empresas: R$8.000/mês de consumo = R$19.200 de economia/ano. Sem capex. Custo variável vira custo previsível.',
            'Slide 6 (CTA)': 'A Setta democratiza o acesso à energia solar. Sem instalação, sem investimento. settaenergia.com'
          },
          cta: 'Quer entender como sua empresa economiza? settaenergia.com/empresas',
          referencias: ['Posts do Itaú Empresas (dados + clareza)', 'Lemon Energia LinkedIn', 'Trend LinkedIn 2025: carrossel com dado impactante no slide 1']
        }
      }
    ]
  },
  {
    num: 2, title: 'Benefício direto — Economia real em R$',
    pillar: 'Benefício direto', dates: '07/04 – 13/04',
    theme: 'Mostrar o valor concreto: quanto você economiza todo mês',
    objective: 'Conversão e consideração. Público que já conhece solar mas quer ver números reais.',
    deliverables: [
      {
        platform: 'meta', label: 'Meta', format: 'Estático · Feed + Stories', id: 's2-meta',
        headline: 'Sua conta de R$500 pode virar R$400. Todo mês.',
        brief: {
          objetivo: 'Mostrar economia concreta em R$. Gatilho de benefício imediato para conversão.',
          formato: 'Estático Feed 1:1 (1080×1080px) + Stories 9:16 (1080×1920px)',
          design: {
            layout: 'Feed: design dividido em 2 colunas. Esquerda (navy): "Antes" — conta R$500 estilizada. Direita (laranja): "Com Setta" — R$400 com seta para baixo verde. Centro: linha divisória com logo Setta. Stories: versão vertical com animação de contador descendo.',
            tipografia: 'Números gigantes (120px+) são o hero visual. Telegraf ExtraBold para os valores. Montserrat para o contexto.',
            cores: 'Navy + Laranja. Verde (#22c55e) apenas para seta/indicador de queda. Vermelho suave para "R$500 Antes".',
            elementos: 'Ícone de conta de energia estilizado. Seta descendo animada (Stories). Símbolo "20% OFF". Carimbo "Todo mês" em diagonal laranja.',
            imagens: 'Mockup flat de conta de energia estilizada com marca Setta sobreposta. Evitar fotos de pessoas.',
            mockup: 'Stories: animação do número descendo como ticker financeiro (R$500 → R$480 → R$460 → R$400)'
          },
          copy: {
            headline: 'Sua conta de R$500 pode virar R$400.',
            sub: 'Todo mês. Sem instalar nada.',
            corpo: 'Com a Setta, você assina energia solar e economiza em média 20% na conta — sem obra, sem investimento.',
            cta: 'Calcule a sua economia agora →'
          },
          variantes: 'A: "R$500 → R$400. Todo mês." (Classe B, 30–45 anos) | B: "E se sua conta de luz fosse 20% menor?" (público consciente/sustentável)',
          cta: 'Calcular economia · settaenergia.com/simular',
          metricas: 'CTR alvo: 3–5%. Segmentação: proprietários de imóvel, renda 4k+, interesse em sustentabilidade e finanças.',
          referencias: ['Inter publicidades (número grande como hero)', 'C6 Bank ads (contraste forte)', 'Trend 2025: "Before/after" visual no mesmo frame']
        }
      },
      {
        platform: 'shorts', label: 'Shorts / TikTok', format: 'Motion 15s · Contador animado', id: 's2-video',
        headline: 'R$500 animado caindo até R$400 em tela cheia',
        brief: {
          objetivo: 'Mostrar a economia de forma visceral. O número caindo é o próprio conteúdo.',
          formato: 'Vertical 9:16 · 15 segundos · TikTok + Reels',
          roteiro: [
            { tempo: '0–3s', label: 'HOOK', cena: 'Tela navy. "R$500" gigante em vermelho/cream aparece com efeito de boleto chegando. Texto: "Sua conta de energia esse mês:"', animacao: 'Slide down + som de papel' },
            { tempo: '3–10s', label: 'TRANSFORMAÇÃO', cena: 'Contador em tempo real: R$500 → R$490 → R$480 → ... → R$400. Barra de progresso laranja enchendo na parte inferior. Logo Setta discreto no topo.', animacao: 'Ticker animado fluido, ~1s por incremento. Trilha acelerando conforme desce.' },
            { tempo: '10–13s', label: 'RESULTADO', cena: '"R$400" em laranja enorme + "20% OFF" em destaque. Confetti laranja ao redor. Texto: "Toda vez. Todo mês."', animacao: 'Bounce + particle burst laranja' },
            { tempo: '13–15s', label: 'CTA', cena: 'Fundo laranja. Logo Setta + "Simule agora em settaenergia.com"', animacao: 'Fade simples' }
          ],
          trilha: 'Beat progressivo que acelera conforme o contador desce. Climax no momento do R$400.',
          design: 'Fundo navy puro. Números são o visual. Minimalismo total durante o contador.',
          tendencia: 'Vídeos com contador/ticker são virais no nicho de finanças pessoais no TikTok Brasil 2025',
          referencias: ['Trend "price drop" TikTok Finance', '@nubank reels (número + impacto emocional)']
        }
      },
      {
        platform: 'linkedin', label: 'LinkedIn', format: 'Post texto + imagem · Artigo', id: 's2-linkedin',
        headline: 'Previsibilidade financeira com assinatura de energia',
        brief: {
          objetivo: 'Atingir gestores e administradores de condomínios/empresas com o benefício de custo previsível e ESG.',
          formato: 'Post texto longo (1.500–2.000 caracteres) + imagem de infográfico 1200×628px',
          design: {
            layout: 'Imagem: infográfico horizontal. Fundo navy. Tabela comparativa: "Consumo atual x Com Setta" para empresas. Valores em destaque laranja.',
            tipografia: 'Montserrat. Números em destaque. Fonte de dados em rodapé (ANEEL, ABSOLAR).',
            cores: 'Navy + laranja. Verde para valores de economia.',
            elementos: 'Tabela com linha de economia. Ícone de empresa + ícone de sol + seta para baixo + cifrão. Rodapé: "Sem capex · Sem obra · Energia limpa".',
            imagens: 'Infográfico com cálculo: empresa consumindo R$8.000/mês → economia de R$1.600/mês → R$19.200/ano. Visual de dashboard de custos.'
          },
          copy: {
            abertura: 'Em 12 meses, uma empresa que consome R$8.000/mês em energia pode economizar R$19.200. Sem nenhum capex.',
            desenvolvimento: 'O modelo de assinatura solar da Setta transforma custo variável em custo previsível com desconto fixo. Ideal para empresas que buscam ESG + redução de despesas operacionais.',
            dados: '20% de desconto garantido | Sem investimento inicial | Sem prazo de fidelidade | Energia limpa para relatórios ESG',
            cta: 'Vamos calcular o impacto para o seu negócio? settaenergia.com/empresas'
          },
          referencias: ['Octopus Energy LinkedIn (dados + tom humano)', 'Lemon Energia posts B2B', 'Trend: post de "calculadora de economia" gera alto engajamento no LinkedIn']
        }
      }
    ]
  },
  {
    num: 3, title: 'Educação — Como funciona a energia por assinatura',
    pillar: 'Educação', dates: '14/04 – 20/04',
    theme: 'Educar o público sobre o modelo de assinatura de energia solar',
    objective: 'Consideração. Reduzir fricção educacional para quem quer contratar mas não entende o produto.',
    deliverables: [
      {
        platform: 'meta', label: 'Meta', format: 'Carrossel · Passo a passo', id: 's3-meta',
        headline: 'Como você economiza energia sem instalar nada?',
        brief: {
          objetivo: 'Explicar de forma simples e visual como funciona a assinatura solar. Conteúdo educativo que reduz dúvidas e aumenta intenção de compra.',
          formato: 'Carrossel 6 slides · Feed · 1:1 (1080×1080px)',
          design: {
            layout: 'Numeração de passo (01, 02, 03...) em destaque laranja no canto superior esquerdo. Cada slide: ícone grande central + texto curto abaixo. Linha de progresso laranja no rodapé indicando avanço dos slides.',
            tipografia: 'Telegraf Bold para número do passo e headline. Montserrat Regular 14px para texto explicativo. Máximo 20 palavras por slide.',
            cores: 'Alternância: slide ímpar = fundo navy + ícone laranja. Slide par = fundo cream + ícone navy. CTA final = fundo laranja.',
            elementos: 'Ícones por etapa: ☀️ Usina solar → ⚡ Rede de distribuição → 🏠 Sua casa → 📄 Assinatura → 💰 Economia na conta. Seta conectando etapas no rodapé.',
            imagens: 'Diagrama de fluxo ilustrado (não foto). Estilo flat design. Usina solar estilizada. Mapa do Brasil com pontos de usinas parceiras.',
            mockup: 'Slide 6: celular mostrando o passo de assinatura no site da Setta.'
          },
          copy: {
            'Slide 1': '"Como você economiza energia sem instalar nada?" | "Em 5 passos simples."',
            'Slide 2': '01 · Usinas solares geram energia limpa | A Setta tem parceria com usinas no Brasil.',
            'Slide 3': '02 · Essa energia vai pra rede elétrica | Entra na rede da distribuidora da sua cidade.',
            'Slide 4': '03 · Você assina uma cota dessa energia | Sem instalar nada. Você escolhe o quanto assinar.',
            'Slide 5': '04 · O crédito aparece na sua conta | A distribuidora desconta os créditos solares na fatura.',
            'Slide 6': '05 · Você paga menos. Todo mês. | 20% de economia. Sem fidelidade. Sem obra. | CTA: "Comece agora →"'
          },
          cta: 'Assine agora · settaenergia.com',
          metricas: 'Swipe rate alvo: 70%+. Salvar alvo: alto (educativo é muito salvo). Impulsionar como tráfego para landing page educativa.',
          referencias: ['Carrosséis @nubank educação financeira', 'Lemon Energia (explica modelo GD)', 'Trend: "Em X passos" tem +40% de save rate']
        }
      },
      {
        platform: 'shorts', label: 'Shorts / TikTok', format: 'Motion 15s · Didático animado', id: 's3-video',
        headline: 'Usina solar → rede → sua casa. Você paga menos.',
        brief: {
          objetivo: 'Explicar o fluxo técnico de forma visual e rápida. Conteúdo "didático animado" com alta taxa de compartilhamento.',
          formato: 'Vertical 9:16 · 15 segundos · TikTok + Reels',
          roteiro: [
            { tempo: '0–3s', label: 'HOOK', cena: '"Como você economiza energia SEM instalar nada?" — texto grande letra por letra. Fundo navy. Som de curiosidade.', animacao: 'Typewriter effect' },
            { tempo: '3–12s', label: 'EXPLICAÇÃO', cena: 'Diagrama animado: ☀️ Usina Solar → seta → ⚡ Rede Elétrica → seta → 🏠 Sua Casa → seta → 💰 Conta Menor. ~2s por etapa com ícone + label.', animacao: 'Slide in da esquerda, cada nó com pulse ao aparecer' },
            { tempo: '12–15s', label: 'CTA', cena: 'Logo Setta + "Comece em settaenergia.com" + "Sem instalar nada 🌱"', animacao: 'Fade in com glow laranja' }
          ],
          trilha: 'Trilha ambient curiosa, levemente tecnológica. BPM ~90. Sem batida pesada.',
          design: 'Ícones grandes e legíveis em tela pequena. Tipografia bold. Fundo navy para contraste máximo.',
          tendencia: 'Conteúdo "como funciona" tipo diagrama animado tem +60% de share vs promocional (dados TikTok 2024)',
          referencias: ['@explainlikeimfive style', 'Trend: "POV você descobre que..." intro hook']
        }
      },
      {
        platform: 'linkedin', label: 'LinkedIn', format: 'Artigo de liderança · Dados do setor', id: 's3-linkedin',
        headline: 'O crescimento da geração distribuída no Brasil',
        brief: {
          objetivo: 'Artigo de liderança com dados do setor. Posicionar a Setta como voz autorizada em geração distribuída.',
          formato: 'Artigo LinkedIn longo (800–1.200 palavras) + capa de artigo 1920×1080px',
          design: {
            layout: 'Capa do artigo: fundo navy com mapa estilizado do Brasil. Título em cream bold. Dado de impacto em laranja ("4 milhões de sistemas GD").',
            tipografia: 'Montserrat. Texto corrido com subtítulos H2. Dados e citações em destaque.',
            cores: 'Navy + laranja para elementos de destaque dentro do artigo.',
            elementos: 'Gráfico de crescimento solar no Brasil (2020–2024). Mapa de usinas. Tabela comparativa: instalação vs assinatura.',
            imagens: 'Infográfico do modelo de assinatura. Gráfico de crescimento 47% ao ano (ABSOLAR). Ícones de usina, casa, rede elétrica.'
          },
          copy: {
            abertura: 'O Brasil ultrapassou 4 milhões de sistemas de geração distribuída em 2024. O modelo de assinatura (GD compartilhada) é a próxima fronteira.',
            dados: 'Crescimento de 40% ao ano (ABSOLAR 2024). Mais de R$50 bilhões movimentados. Lei 14.300/2022 regulamentou a GD compartilhada.',
            tese: 'A GD compartilhada democratiza o acesso: quem não tem telhado próprio, mora de aluguel ou em condomínio, agora pode ter energia solar.',
            cta: 'A Setta é a ponte entre as usinas solares e você. Sem instalação, sem investimento. settaenergia.com'
          },
          referencias: ['Posts do Itaú Empresas (dados + clareza)', 'Octopus Energy thought leadership', 'Trend LinkedIn 2025: artigo com dado regional do Brasil']
        }
      }
    ]
  },
  {
    num: 4, title: 'Apelo emocional — Dor da conta alta',
    pillar: 'Emocional / Meme', dates: '22/04 – 27/04',
    theme: 'Identificação emocional com a dor universal da conta de energia cara',
    objective: 'Engajamento, viralização e identificação. Conteúdo de humor que amplia alcance orgânico.',
    deliverables: [
      {
        platform: 'meta', label: 'Meta', format: 'Estático · Meme / Humor', id: 's4-meta',
        headline: 'Eu abrindo a conta de energia depois do verão ☀️😭',
        brief: {
          objetivo: 'Conteúdo de identificação emocional com humor. Gerar comentários, compartilhamentos e alcance orgânico. Topo de funil.',
          formato: 'Estático Feed 1:1 (1080×1080px) + versão Stories 9:16',
          design: {
            layout: 'Layout meme clássico adaptado para branding. Metade superior: imagem de reação (expressão de choque/horror) com overlay navy semi-transparente. Metade inferior: cream com texto de solução Setta. Borda laranja como frame. Logo Setta discreto no canto inferior direito.',
            tipografia: 'Estilo meme: Telegraf ExtraBold para texto superior (sarcástico/humor). Montserrat para texto inferior (solução da Setta). Contraste máximo.',
            cores: 'Mais cream e laranja nessa semana. Menos navy. Tom leve e divertido.',
            elementos: '😭 Emoji de choro · ☀️ Sol de verão · Boleto estilizado com valor alto em vermelho. Seta de transição para solução Setta.',
            imagens: 'Opção A: meme com personagem/ilustração (não foto real de pessoa). Opção B: close de tela de celular com valor alto do boleto. Opção C: personagem cartoon em choque ao abrir envelope.',
            variacoes: 'V1: "Eu abrindo a conta de energia depois do verão ☀️😭" | V2: "A Cemig/Enel em janeiro 🙂 | Eu em fevereiro 💀" | V3: "Quando a conta chega e você abre aos poucos esperando um milagre..."'
          },
          copy: {
            headline: 'Eu abrindo a conta de energia depois do verão ☀️😭',
            solucao: 'Com a Setta, você economiza 20% todo mês. Sem instalar nada.',
            legenda: 'Tag um amigo que precisa ver isso 👇 | Quem já abriu o olho na conta de julho e quase desmaiou? 😂 | Com a Setta você economiza 20% todo mês — sem painel, sem obra. Link na bio.',
            cta: 'Simule agora → settaenergia.com'
          },
          hashtags: '#contadeluz #energiasolar #economia #settaenergia #verao #boleto #meme',
          metricas: 'Alvo: alcance orgânico alto via compartilhamentos. CTR mais baixo, CPM muito menor. KPI: compartilhamentos e comentários.',
          referencias: ['Memes @nubank (humor com produto)', 'Inter memes (conta/boleto)', 'Formato: texto meme no topo + solução da marca embaixo', '@magazineluiza reels de identificação']
        }
      },
      {
        platform: 'shorts', label: 'Shorts / TikTok', format: 'Motion 15s · Humor / Reação POV', id: 's4-video',
        headline: 'Reação de choque ao ver R$650 → "Com a Setta: R$520"',
        brief: {
          objetivo: 'Conteúdo de humor e identificação. Alto potencial viral. Inspirado em trend "reação ao preço" no TikTok.',
          formato: 'Vertical 9:16 · 15 segundos · TikTok + Reels',
          roteiro: [
            { tempo: '0–3s', label: 'HOOK', cena: 'Personagem animado com envelope. Texto: "POV: A conta de energia chegou 📮". Som de suspense crescente.', animacao: 'Câmera shake suave' },
            { tempo: '3–7s', label: 'REAÇÃO', cena: '"R$650" em vermelho gigante. Personagem reage com horror. Emoji 💀. Som: efeito "GASPING".', animacao: 'Zoom dramático no número, tela treme' },
            { tempo: '7–12s', label: 'VIRADA', cena: 'Tela navy. Logo Setta. Animação: R$650 → barra laranja carregando → R$520. Texto: "Com a Setta: 20% de economia"', animacao: 'Loading bar estilizada, transição suave' },
            { tempo: '12–15s', label: 'CTA', cena: '"Não precisa sofrer todo mês. Simule agora." + settaenergia.com ☀️', animacao: 'Fade in simples' }
          ],
          trilha: 'Som de suspense que vira beat positivo após a virada. Efeito sonoro de "susto" no momento da conta.',
          design: 'Primeira parte: visual raw/informal. Segunda parte (solução): clean on-brand navy+laranja.',
          tendencia: 'Trend "POV" + reação exagerada é top 3 formato de engajamento no TikTok Brasil Q1 2025',
          referencias: ['Trend #contadeluz TikTok Brasil', 'Formato POV + reação dramática', 'Som viral: "oh no no no" → transição positiva']
        }
      },
      {
        platform: 'linkedin', label: 'LinkedIn', format: 'Post institucional · Dados + contexto', id: 's4-linkedin',
        headline: 'Por que estamos usando mais energia do que nunca',
        brief: {
          objetivo: 'Artigo de dados contextualizando o crescimento do consumo elétrico no Brasil. Tom educativo e estratégico.',
          formato: 'Post texto (800–1.000 caracteres) + infográfico 1200×628px',
          design: {
            layout: 'Infográfico: gráfico de barras com crescimento do consumo residencial 2020–2025. Fundo navy. Barras em laranja degradê. Título em cream.',
            tipografia: 'Montserrat. Dados em destaque laranja. Fonte de dados (ANEEL, EPE) em rodapé discreto.',
            cores: 'Navy + laranja. Verde para soluções e dados positivos.',
            elementos: 'Ícones de: air fryer, carro elétrico, ar-condicionado, carregador. Seta de crescimento. Dado: "+15% de consumo vs 2020".',
            imagens: 'Infográfico de eletrodomésticos eletrificados + crescimento de consumo. Estilo flat, cores Setta.'
          },
          copy: {
            abertura: 'Air fryer, carregador de EV, ar-condicionado o dia todo. O brasileiro está consumindo 15% mais energia do que em 2020.',
            desenvolvimento: 'A eletrificação dos lares é inevitável. E quem paga essa conta é você. O modelo de assinatura solar da Setta é a resposta inteligente para esse novo cenário.',
            dados: 'Consumo residencial cresceu 15% desde 2020 (EPE). Tarifa média subiu 52% no mesmo período (ANEEL). Solução: assinar energia solar com 20% de desconto garantido.',
            cta: 'Veja como proteger seu bolso da eletrificação em settaenergia.com'
          },
          referencias: ['Octopus Energy thought leadership', 'Lemon Energia posts de dados', 'Trend: dados do setor + chamada para solução prática']
        }
      }
    ]
  }
];

const BLOG_POSTS_DEFAULT = [
  {
    id: 'blog1', num: 1, week: 1,
    title: 'A Revolução Silenciosa da Energia: Como a IA está otimizando o consumo nas cidades',
    excerpt: 'A inteligência artificial já não é coisa do futuro — ela está mudando como consumimos energia hoje. Entenda a conexão com a energia solar por assinatura.',
    tags: ['IA', 'Inovação', 'Energia'],
    status: 'rascunho',
    meta_description: 'Descubra como a inteligência artificial está otimizando o consumo de energia nas cidades brasileiras e por que a energia solar por assinatura é parte dessa revolução.',
    palavra_chave: 'energia solar inteligência artificial',
    publico_alvo: 'Entusiastas de tecnologia, gestores de TI, inovação, 25–45 anos',
    pillar_content: true,
    design_brief: {
      capa: 'Fundo navy #13154f. Ilustração flat de cidade com painéis solares integrados e linhas de dados (estilo circuit board) em laranja. Título em cream bold. Logo Setta no rodapé.',
      imagens_sugeridas: ['Cidade inteligente com energia solar (flat, sem foto real)', 'Diagrama de smart grid com IA', 'Dashboard de consumo de energia'],
      paleta: 'Navy + laranja + cream. Accent azul claro #38bdf8 para representar dados/IA.',
      elementos: 'Ícone de circuito + sol + dados. Infográfico: "Smart Grid → IA → Assinatura Solar → Você". Gráfico de crescimento solar.',
      meta_imagem: '1200×628px. Headline em destaque. Dado de impacto: "47% de crescimento solar em 2024".',
      seo_slug: 'ia-otimizacao-energia-solar-cidades'
    },
    content: `# A Revolução Silenciosa da Energia: Como a IA está otimizando o consumo nas cidades

**Por que isso importa pra você:** A sua conta de energia está subindo. A IA pode ser parte da solução — e a Setta já é.

---

## Introdução

Você provavelmente já ouviu falar de IA gerando textos, criando imagens e tomando decisões de crédito. Mas tem uma aplicação que está mudando silenciosamente a forma como as cidades consomem energia — e poucos estão prestando atenção.

Redes elétricas inteligentes, algoritmos de previsão de demanda e otimização em tempo real estão transformando o setor energético. E no centro dessa revolução, a energia solar por assinatura aparece como a escolha mais inteligente para quem quer economia sem complicação.

---

## Como a IA está transformando o consumo de energia

### 1. Previsão de demanda em tempo real

Algoritmos de machine learning analisam dados históricos de consumo, temperatura, horário e padrões de comportamento para prever quando e onde a energia será mais necessária. Isso permite que distribuidoras equilibrem a carga com muito mais precisão.

**Resultado prático:** Menos apagões, menos variação de tensão e, eventualmente, tarifas mais previsíveis.

### 2. Smart grids: a rede elétrica do futuro

As "redes inteligentes" usam sensores e IA para detectar falhas, redirecionar energia e integrar fontes renováveis de forma eficiente. O Brasil já possui projetos-piloto em São Paulo, Fortaleza e Curitiba.

O que isso tem a ver com você? Quanto mais eficiente é a rede, mais fácil fica para energia solar gerada em usinas chegar até sua casa — que é exatamente como funciona o modelo da Setta.

### 3. Otimização do consumo residencial

Dispositivos de automação residencial com IA já conseguem identificar quais aparelhos consomem mais e sugerir horários ideais de uso. Integrados com tarifas dinâmicas, esse sistema pode reduzir sua conta em até 15% adicionais.

---

## A conexão com energia solar por assinatura

Aqui está o ponto que poucos percebem: a energia solar por assinatura é, em essência, um modelo habilitado por tecnologia. Para que funcione, é necessário medição precisa de geração nas usinas parceiras, contabilização automática de créditos junto à distribuidora e plataformas de gestão que conectam assinantes às usinas em tempo real.

A Setta já opera com essa infraestrutura. Cada kilowatt-hora gerado nas usinas parceiras é rastreado, contabilizado e creditado na sua fatura — tudo automaticamente.

---

## Números que você precisa conhecer

- **47% de crescimento** no mercado solar brasileiro em 2024 (ABSOLAR)
- **4 milhões de sistemas** de geração distribuída ativos no Brasil
- **R$50 bilhões** movimentados no setor em 2024
- **20% de economia média** para assinantes do modelo de assinatura solar

---

## O que esperar para os próximos anos

1. **Tarifas dinâmicas:** preços variando por horário, incentivando consumo fora do pico
2. **Integração veículos elétricos:** carros como baterias que revendem energia nas horas de pico
3. **Comunidades de energia:** bairros inteiros compartilhando geração e armazenamento solar

---

## Conclusão: A escolha inteligente

Você não precisa ser especialista em tecnologia para se beneficiar da revolução energética. Você precisa apenas tomar a decisão certa agora.

Enquanto a IA otimiza a rede, as usinas solares geram energia limpa, e a Setta cuida de conectar tudo isso à sua conta — com 20% de desconto, sem instalação, sem burocracia.

**A revolução está acontecendo. Você está dentro ou está pagando mais por isso?**

---

*Simule sua economia em [settaenergia.com](https://settaenergia.com)*`
  },
  {
    id: 'blog2', num: 2, week: 2,
    title: 'Guerra, Petróleo e sua Conta de Luz: Por que conflitos globais afetam o que você paga',
    excerpt: 'Os conflitos no Oriente Médio e na Europa têm impacto direto nos preços de energia no Brasil. Veja como proteger seu bolso com energia limpa.',
    tags: ['Geopolítica', 'Economia', 'Solar'],
    status: 'rascunho',
    meta_description: 'Entenda como instabilidades geopolíticas globais impactam a tarifa de energia elétrica no Brasil e por que a energia solar por assinatura é a melhor proteção para o seu bolso.',
    palavra_chave: 'conta de luz cara motivo energia solar proteção',
    publico_alvo: 'Adultos interessados em economia e notícias, 30–55 anos, proprietários de imóvel',
    pillar_content: false,
    design_brief: {
      capa: 'Fundo navy. Globo terrestre estilizado com linhas conectando regiões produtoras de petróleo → Brasil. Seta vermelha subindo (preço) transformando em seta laranja descendente (com Setta). Título em cream.',
      imagens_sugeridas: ['Mapa global com rotas de petróleo (flat, estilizado)', 'Gráfico de tarifa de energia vs preço do petróleo', 'Ícone de usina solar desconectado de oleoduto'],
      paleta: 'Navy + laranja + cream. Vermelho (#ef4444) para representar risco/petróleo.',
      elementos: 'Ícone de barril de petróleo tachado + sol. Tabela com componentes da conta de luz. Gráfico de correlação petróleo/tarifa.',
      meta_imagem: '1200×628px. Manchete impactante. Dado: "Termelétricas = 35% da sua conta".',
      seo_slug: 'geopolitica-petroleo-conta-de-luz-brasil'
    },
    content: `# Guerra, Petróleo e sua Conta de Luz: Por que conflitos globais afetam o que você paga

**A pergunta que ninguém responde claramente:** O que uma guerra do outro lado do mundo tem a ver com a sua conta de energia aqui no Brasil?

---

## O caminho do petróleo até a sua fatura

Apesar de ser um dos maiores produtores de energia hidrelétrica do mundo, o Brasil ainda depende parcialmente de usinas termelétricas — especialmente em períodos de seca nos reservatórios.

Termelétricas funcionam com gás natural e derivados do petróleo. Quando o preço do petróleo sobe no mercado internacional, o custo de geração elétrica sobe junto.

**O ciclo:** Conflito geopolítico → Petróleo sobe → Gás natural sobe → Termelétricas ficam mais caras → Bandeiras tarifárias aumentam → Sua conta sobe

---

## Os principais fatores globais de 2025

### Tensões em regiões produtoras
Instabilidades em regiões produtoras criam incerteza nos mercados futuros. Mesmo que o Brasil não dependa diretamente, os preços são globais.

### El Niño e o fator climático
Menos chuva nos reservatórios significa mais acionamento de termelétricas. Em 2024, o custo adicional para os consumidores foi estimado em R$12 bilhões (ANEEL).

---

## A solução que independe do petróleo

Energia solar é, por definição, desacoplada do mercado de combustíveis fósseis. O sol não tem OPEP. Não tem sanções. Não tem pipeline que pode ser sabotado.

Com a Setta: sua energia vem de usinas solares no Brasil, o preço não flutua com o barril de petróleo, e você tem previsibilidade de custo todo mês.

---

## Conclusão: Hedge energético para pessoa física

No mercado financeiro, chama-se "hedge" — proteger-se de riscos fora do seu controle. A assinatura de energia solar da Setta é o hedge energético do consumidor comum.

Você não controla guerras. Não controla seca. Não controla o barril de petróleo. Mas controla de onde vem a sua energia.

---

*Calcule sua proteção em [settaenergia.com](https://settaenergia.com)*`
  },
  {
    id: 'blog3', num: 3, week: 3,
    title: 'Carro Elétrico no Brasil: Quanto a sua conta de energia vai subir (e como a Setta resolve)',
    excerpt: 'A eletrificação dos transportes é inevitável. Com mais carros elétricos nas garagens, o consumo de energia doméstica cresce — e a assinatura solar é a resposta.',
    tags: ['EV', 'Mobilidade', 'Sustentabilidade'],
    status: 'rascunho',
    meta_description: 'Descubra o impacto dos carros elétricos na sua conta de energia e como a energia solar por assinatura da Setta compensa esse aumento sem custo extra.',
    palavra_chave: 'carro elétrico conta de energia solar assinatura',
    publico_alvo: 'Early adopters tecnologia, renda alta, 28–45 anos, urbanos, interessados em EV',
    pillar_content: false,
    design_brief: {
      capa: 'Fundo navy. Carro elétrico estilizado (silhueta flat) com cabo de carregamento conectado a um painel solar. Dado em destaque: "+R$150/mês no EV". Título cream, dado em laranja.',
      imagens_sugeridas: ['Carro elétrico + tomada + painel solar (flat)', 'Tabela comparativa conta com/sem EV/com Setta', 'Gráfico de crescimento de EVs no Brasil'],
      paleta: 'Navy + laranja + cream. Verde (#22c55e) para representar sustentabilidade.',
      elementos: 'Ícone de carro EV + raio + sol + desconto. Tabela de impacto na conta. Contador: "R$550 → R$440".',
      meta_imagem: '1200×628px. "Carro elétrico + Setta = conta menor" como headline.',
      seo_slug: 'carro-eletrico-conta-energia-solar-assinatura'
    },
    content: `# Carro Elétrico no Brasil: Quanto a sua conta de energia vai subir (e como a Setta resolve)

**Cenário:** Você comprou (ou quer comprar) um carro elétrico. Ótima decisão para o planeta. Mas para o seu bolso?

---

## A matemática do carro elétrico em casa

Um carro elétrico popular no Brasil (como o BYD Dolphin ou o GWM Ora) tem bateria de 44–60 kWh. Uma carga completa:

- **Consumo por carga:** 44 kWh
- **Frequência:** 4x por mês para uso urbano médio
- **Consumo mensal adicional:** ~176 kWh
- **Custo adicional (tarifa média R$0,85/kWh):** **+R$150/mês**

Isso é um aumento de **25–40%** na sua conta de energia.

---

## Como a Setta resolve

A assinatura solar da Setta é dimensionável. Você pode aumentar sua cota para cobrir o consumo do veículo, manter o desconto de 20% sobre todo o consumo (incluindo o do carro) e ainda não instalar nada adicional.

| Situação | Conta mensal |
|---------|-------------|
| Sem EV, sem Setta | R$400 |
| Com EV, sem Setta | R$550 |
| Com EV, com Setta | **R$440** |

O carro elétrico + assinatura solar sai **mais barato** do que só o carro elétrico sem desconto.

---

## O mercado de EVs no Brasil

- **Crescimento de 92%** em vendas de EVs em 2024 (ABVE)
- **BYD** abrindo fábrica em Camaçari (BA) — 150.000 veículos/ano
- **Projeção:** 500.000 EVs até 2030

Quem está comprando EV hoje precisa pensar na conta de energia amanhã.

---

## Sustentabilidade completa

Carregar um carro elétrico com energia da rede convencional ainda gera pegada de carbono (de termelétricas). Carregar com energia solar por assinatura é ciclo zero de carbono.

---

*Simule o impacto do seu EV em [settaenergia.com](https://settaenergia.com)*`
  },
  {
    id: 'blog4', num: 4, week: 4,
    title: 'Air Fryer, Cooktop e o Fim do Gás: A Eletrificação da Cozinha Brasileira',
    excerpt: 'A nova geração de apartamentos compactos está mudando como cozinhamos. Com mais eletrodomésticos elétricos, a energia solar por assinatura faz ainda mais sentido.',
    tags: ['Lifestyle', 'Casa', 'Eficiência'],
    status: 'rascunho',
    meta_description: 'Air fryer, cooktop elétrico e o fim do botijão de gás. Descubra como a eletrificação da cozinha brasileira está aumentando sua conta de luz e o que fazer.',
    palavra_chave: 'air fryer conta de luz cooktop elétrico energia solar',
    publico_alvo: 'Millennials e Gen Z, moradores de apartamento, 22–38 anos, lifestyle e casa',
    pillar_content: false,
    design_brief: {
      capa: 'Fundo cream #eeeeee. Ilustração flat de cozinha moderna com air fryer, cooktop de indução, cafeteira. Ícone de sol laranja integrado à tomada. Título em navy. Tom mais leve e descontraído.',
      imagens_sugeridas: ['Cozinha flat com eletrodomésticos modernos', 'Air fryer + raio + sol (ilustração divertida)', 'Tabela de consumo por aparelho'],
      paleta: 'Cream dominant. Navy + laranja como accent. Tom mais doméstico/lifestyle.',
      elementos: 'Ícones de: air fryer, cooktop, cafeteira, chaleira. Tabela de consumo vs economia. Frase de destaque: "R$84/mês de economia. R$1.008/ano."',
      meta_imagem: '1200×628px. Fundo claro. Headline: "Seu air fryer tá pesando na conta? A Setta resolve."',
      seo_slug: 'air-fryer-cooktop-conta-energia-solar'
    },
    content: `# Air Fryer, Cooktop e o Fim do Gás: A Eletrificação da Cozinha Brasileira

**A cena:** Apartamento de 40m². Air fryer, cooktop de indução, cafeteira elétrica, chaleira, micro-ondas. Você nem lembra quando usou gás pela última vez.

Bem-vindo à cozinha brasileira de 2025.

---

## Por que a cozinha está ficando mais elétrica

### O fator apartamento pequeno
O boom de micro-apartamentos trouxe plantas sem espaço para fogão a gás convencional. Em cidades como São Paulo e Rio, **mais de 60% dos lançamentos de 2024** já não incluem instalação de gás (SECOVI-SP).

### O fator praticidade
- Air fryer: cozinha em 60% do tempo do forno convencional
- Cooktop de indução: aquece 3x mais rápido que chama a gás
- Cafeteira elétrica: substituiu o coador em 80% dos lares urbanos

---

## O impacto na conta de energia

| Aparelho | Consumo mensal | Custo adicional |
|---------|---------------|-----------------|
| Air fryer (uso diário) | 18 kWh | R$15 |
| Cooktop de indução | 40 kWh | R$34 |
| Cafeteira elétrica | 6 kWh | R$5 |
| Chaleira elétrica | 4 kWh | R$3 |
| **Total adicional** | **68 kWh** | **+R$58/mês** |

O problema não é o custo individual. É o efeito acumulado com o aumento das tarifas.

Em 2020: tarifa média R$0,56/kWh. Em 2025: passou de R$0,85/kWh — **aumento de 52% em 5 anos**.

---

## A solução para a cozinha eletrificada

Com a assinatura solar da Setta: você mantém todos os aparelhos que ama, economiza 20% sobre o consumo total (incluindo air fryer e cooktop) e não precisa instalar nada.

| Perfil | Conta mensal |
|-------|-------------|
| Cozinha a gás tradicional | R$300 energia + R$120 gás = R$420 |
| Cozinha eletrificada sem Setta | R$420 energia + R$0 gás = R$420 |
| Cozinha eletrificada com Setta | R$336 energia + R$0 gás = **R$336** |

**R$84/mês de economia. R$1.008/ano.**

---

## Conclusão

Você já fez as escolhas inteligentes na cozinha: air fryer, cooktop, aparelhos eficientes. Falta uma última: de onde vem a energia que alimenta tudo isso.

Com a Setta, ela vem do sol — e custa 20% menos.

---

*Calcule quanto você economizaria em [settaenergia.com](https://settaenergia.com)*`
  }
];

const SP_FOLDERS = [
  { week:1, name:'Semana 1 — Quebra de Objeção', icon:'📁', items:['Meta · Carrossel 5 slides', 'Shorts/TikTok · Motion 15s', 'LinkedIn · Carrossel PDF'] },
  { week:2, name:'Semana 2 — Benefício R$', icon:'📁', items:['Meta · Estático Feed+Stories', 'Shorts/TikTok · Motion Contador', 'LinkedIn · Post+Infográfico'] },
  { week:3, name:'Semana 3 — Educação', icon:'📁', items:['Meta · Carrossel Passo a Passo', 'Shorts/TikTok · Motion Didático', 'LinkedIn · Artigo Liderança'] },
  { week:4, name:'Semana 4 — Emocional/Meme', icon:'📁', items:['Meta · Estático Meme', 'Shorts/TikTok · Motion POV', 'LinkedIn · Post+Infográfico'] },
];

// ===== REFERENCES DATA =====
const REFERENCES = {
  visual: [
    {
      category: 'Solar / Energia — Concorrentes e referências diretas',
      items: [
        { name: 'Lemon Energia', handle: '@lemonenergia', desc: 'Visual clean com navy+amarelo. Carrosséis educativos sobre GD. Referência direta de concorrente com boa execução no LinkedIn. Pontos fortes: consistência e educação. Oportunidade Setta: mais humor e CTAs mais agressivos.', url: 'https://www.instagram.com/lemonenergia/', tags: ['Solar', 'Brasil', 'Carrossel', 'GD'], color: '#f59e0b' },
        { name: 'Solfácil', handle: '@solfacil', desc: 'Azul + laranja, tipografia bold. Foco em conversão e testemunhos. Bom exemplo de ads com benefício direto. Volume de conteúdo alto. Ponto fraco: identidade visual inconsistente.', url: 'https://www.instagram.com/solfacil/', tags: ['Solar', 'Brasil', 'Ads', 'Conversão'], color: '#f97316' },
        { name: 'Sunrun (EUA)', handle: '@sunruninc', desc: 'Maior empresa de solar por assinatura do mundo. Visual fotográfico + dados. Tom aspiracional. Ads muito otimizados. Referência de narrativa de longo prazo para o modelo subscription.', url: 'https://www.instagram.com/sunruninc/', tags: ['Solar', 'EUA', 'Premium', 'Assinatura'], color: '#22c55e' },
        { name: 'Octopus Energy (UK)', handle: '@octopus_energy', desc: 'Tom de voz divertido e humano para uma empresa de energia — referência de como ser "cool" num setor boring. Alto engajamento. Muito humor e personalidade na copy.', url: 'https://www.instagram.com/octopus_energy/', tags: ['Solar', 'UK', 'Humor', 'Branding'], color: '#7c3aed' },
      ]
    },
    {
      category: 'Fintechs — Referência de tom, copy e design',
      items: [
        { name: 'Nubank', handle: '@nubank', desc: 'Roxo + branco. Carrosséis de educação financeira com humor. Referência #1 para copy e tom de voz descomplicado. Memes on-brand, excelente CTR em carrosséis educativos.', url: 'https://www.instagram.com/nubank/', tags: ['Fintech', 'Educação', 'Humor', 'Carrossel'], color: '#7c3aed' },
        { name: 'Inter', handle: '@bancointernacional', desc: 'Laranja + branco. Números grandes como hero visual. Benefício direto em foco. Ótima referência para criativos de performance com número como destaque.', url: 'https://www.instagram.com/bancointernacional/', tags: ['Fintech', 'Benefício', 'Laranja', 'Números'], color: '#f97316' },
        { name: 'C6 Bank', handle: '@c6bank', desc: 'Visual escuro premium. Tipografia bold. Bom exemplo de marca séria com linguagem acessível. Dark mode bem executado, próximo do visual da Setta.', url: 'https://www.instagram.com/c6bank/', tags: ['Fintech', 'Dark', 'Premium', 'Bold'], color: '#6b7280' },
        { name: 'Wise', handle: '@wise', desc: 'Ilustrações flat, verde + branco. Linguagem direta e internacional. Excelente referência para conteúdo educativo sem jargão técnico. Simplicidade visual.', url: 'https://www.instagram.com/wise/', tags: ['Global', 'Flat', 'Educação', 'Simples'], color: '#22c55e' },
      ]
    },
    {
      category: 'Design / Tech — Referências de visual e branding',
      items: [
        { name: 'Notion', handle: '@notionhq', desc: 'Minimalismo extremo. Tipografia como elemento visual. Referência para layouts limpos e sem poluição. Dark mode elegante.', url: 'https://www.instagram.com/notionhq/', tags: ['Minimalismo', 'B2B', 'Clean', 'Dark'], color: '#374151' },
        { name: 'Linear', handle: '@linear_app', desc: 'Dark mode perfeito com gradientes sutis. Referência de como fazer dark design premium sem parecer pesado. Próximo do visual navy da Setta.', url: 'https://twitter.com/linear_app', tags: ['Dark Mode', 'Premium', 'Tech', 'Gradiente'], color: '#6366f1' },
        { name: 'Framer', handle: '@framer', desc: 'Motion design de alta qualidade. Referência para animações de produto. Bom exemplo de como apresentar software/serviço em vídeo curto.', url: 'https://www.instagram.com/framer/', tags: ['Motion', 'Tech', 'Animação', 'Produto'], color: '#0ea5e9' },
      ]
    }
  ],
  trends: [
    {
      id: 't1', title: 'Carrossel "Você sabia que..."',
      platform: 'Instagram / LinkedIn', category: 'Formato',
      heat: 95, desc: 'Abre com dado surpreendente, desenvolve em 4-6 slides, fecha com CTA. Taxa de save 40% acima da média. Funciona especialmente bem para conteúdo educativo de energia e finanças.',
      como_usar: 'Slide 1: "Você sabia que pode economizar 20% na conta sem instalar nada?" → Slides educativos → CTA final',
      exemplo: 'Lemon Energia, Solfácil, Nubank todos usam esse formato. Swipe rate médio: 65%+',
      icon: '📊'
    },
    {
      id: 't2', title: 'POV + Reação Exagerada',
      platform: 'TikTok / Reels', category: 'Vídeo',
      heat: 92, desc: 'Hook nos 3 primeiros segundos com "POV: [situação relatable]". Reação exagerada ao problema. Virada para solução. Muito eficaz para conta de energia e boleto.',
      como_usar: 'POV: A conta de energia chegou → Reação de horror com R$650 → "Com a Setta seria R$520" → CTA',
      exemplo: 'Top trend no nicho financeiro e casa/moradia Q1 2025. Alcance orgânico 3x maior que formato convencional.',
      icon: '🎭'
    },
    {
      id: 't3', title: 'Before / After no mesmo frame',
      platform: 'Instagram Feed / Stories', category: 'Visual',
      heat: 88, desc: 'Dividir a arte em dois lados: antes (dor) e depois (solução). Sem precisar de dois posts. Alta taxa de compartilhamento. Especialmente eficaz com números de R$ em destaque.',
      como_usar: 'Esquerda: Conta R$500 (vermelho). Direita: Conta R$400 (verde). Linha divisória = logo Setta.',
      exemplo: 'Muito usado por planos de saúde, fintechs e energy brands. CTR médio +35% vs posts únicos.',
      icon: '↔️'
    },
    {
      id: 't4', title: 'Contador / Ticker animado',
      platform: 'TikTok / Reels', category: 'Motion',
      heat: 85, desc: 'Número grande descendo/subindo em tela em tempo real. Funciona como gatilho de progresso. Muito usado em conteúdo de finanças pessoais com alta taxa de watch completion.',
      como_usar: 'R$500 descendo até R$400 enquanto música acelera. Simples, hipnótico, eficaz. Watch rate alvo: 80%+',
      exemplo: 'Trend do nicho finance TikTok desde Q4 2024, ainda muito forte em 2025.',
      icon: '🔢'
    },
    {
      id: 't5', title: 'Frase única · Fundo sólido',
      platform: 'TikTok / Stories / Threads', category: 'Visual',
      heat: 82, desc: 'Uma frase de impacto em tipografia gigante sobre fundo monocromático. Sem frescura. Muito compartilhado e salvo. Funciona para frases de efeito sobre sustentabilidade.',
      como_usar: '"O sol não tem OPEP." em Telegraf ExtraBold sobre fundo navy #13154f. Pronto.',
      exemplo: 'Usado pelo Nubank, Monzo (UK), Revolut. CPM 40% menor, compartilhamento alto.',
      icon: '✍️'
    },
    {
      id: 't6', title: '"Em X motivos" / Listicle',
      platform: 'LinkedIn / Instagram', category: 'Formato',
      heat: 78, desc: 'Títulos com número (3 razões, 5 motivos) têm CTR consistentemente mais alto. Para LinkedIn, é o formato de artigo que mais gera comentários orgânicos.',
      como_usar: '"5 motivos para sua empresa assinar energia solar em 2025" | "3 razões que sua conta subiu"',
      exemplo: 'Formato dominante no LinkedIn Brasil Q1 2025. Taxa de abertura de artigo 25%+ acima da média.',
      icon: '📝'
    },
    {
      id: 't7', title: 'UGC / Depoimento estilizado',
      platform: 'Instagram / TikTok', category: 'Social Proof',
      heat: 76, desc: 'Formato que simula conteúdo gerado por usuário mas com produção de marca. Screenshot de WhatsApp, print de conta de energia, reação real. Alta credibilidade percebida.',
      como_usar: '"Print" de conversa no WhatsApp: "Minha conta caiu R$80 esse mês com a Setta 😱" — estilizado com branding sutil.',
      exemplo: 'Muito eficaz para conversão de fundo de funil. CPA 30% menor vs criativos convencionais.',
      icon: '💬'
    },
    {
      id: 't8', title: 'Meme com produto',
      platform: 'Instagram / Twitter/X', category: 'Humor',
      heat: 74, desc: 'Usar formato de meme clássico (Drake, Distracted Boyfriend, This Is Fine) adaptado com produto da marca. Tom descontraído que humaniza a marca.',
      como_usar: 'Drake rejeitando "Instalar painel solar" e aprovando "Assinar pela Setta". Visual on-brand.',
      exemplo: 'Nubank, Ifood, Rappi são referências. Alcance orgânico 5x maior que posts promocionais.',
      icon: '😂'
    }
  ],
  memes: [
    {
      id: 'm1', title: 'Eu no começo vs. final do mês',
      categoria: 'Relatable / Financeiro',
      descricao: 'Split meme clássico adaptado para energia. "Eu no começo do mês (conta chegando)" vs "Eu no final do mês (vendo que economizei)".',
      copy_sugerido: 'Antes da Setta: 😰😰😰 | Depois da Setta: 😎 (conta 20% menor)',
      instrucoes: 'Visual: lado esquerdo navy + expressão de horror. Lado direito laranja + expressão aliviada. Logo Setta na divisão central.',
      plataforma: 'Instagram, TikTok',
      viralidade: 'Alta',
      icon: '😅'
    },
    {
      id: 'm2', title: 'Drake Hotline Bling',
      categoria: 'Clássico adaptado',
      descricao: 'Drake rejeitando instalação de painel solar, Drake aprovando assinatura Setta. Clássico do formato meme que funciona muito bem para mostrar quebra de paradigma.',
      copy_sugerido: '❌ Obra, financiamento, painel no telhado | ✅ Só assinar e economizar 20% todo mês',
      instrucoes: 'Adaptar com cores Setta: moldura navy. Texto em Telegraf. Logo Setta discreto no canto.',
      plataforma: 'Instagram, LinkedIn, Twitter/X',
      viralidade: 'Alta',
      icon: '🚫✅'
    },
    {
      id: 'm3', title: 'This Is Fine (cachorro no fogo)',
      categoria: 'Desespero cômico',
      descricao: 'Cachorro sentado no fogo enquanto a casa pega: "eu olhando pra conta de R$650 em fevereiro". Segunda cena: cachorro feliz com a Setta.',
      copy_sugerido: 'Eu com conta de R$650: "Tá ótimo" ☕🔥 | Com a Setta teria sido R$520 😌',
      instrucoes: 'Usar a cena original do meme + overlay com valor da conta. Transição para versão Setta na segunda imagem.',
      plataforma: 'Twitter/X, Instagram',
      viralidade: 'Alta',
      icon: '🐶🔥'
    },
    {
      id: 'm4', title: 'POV você descobre o produto',
      categoria: 'Discovery / Revelação',
      descricao: 'Trend TikTok de "descoberta": pessoa incrédula aprendendo que existe energia solar sem instalação. Expressão de choque genuíno.',
      copy_sugerido: 'POV: você descobre que dá pra economizar 20% na conta de luz SEM instalar nada 🤯',
      instrucoes: 'Vertical 9:16. Texto grande na tela. Expressão de surpresa + "Espera... SEM instalar?!" + CTA.',
      plataforma: 'TikTok, Reels',
      viralidade: 'Alta',
      icon: '🤯'
    },
    {
      id: 'm5', title: 'Distracted Boyfriend',
      categoria: 'Atenção desviada',
      descricao: 'Homem olhando para "Energia Solar por Assinatura" enquanto a namorada (conta de luz cara) fica furiosa.',
      copy_sugerido: 'Eu → ☀️ Energia por assinatura | Minha conta de energia cara → 😤',
      instrucoes: 'Adaptar o meme com textos Setta. Tipografia bold. Cores da identidade nas labels.',
      plataforma: 'Instagram, LinkedIn',
      viralidade: 'Média-Alta',
      icon: '👀'
    },
    {
      id: 'm6', title: 'Semana vs conta de energia',
      categoria: 'Humor da semana',
      descricao: 'Cada dia da semana com reação diferente. Climax na chegada da conta. Resolução com a Setta.',
      copy_sugerido: 'Segunda: "Vou economizar energia esse mês 💪" | Sexta: "Conta chegou 💀" | Qualquer dia com a Setta: "20% de desconto 😌"',
      instrucoes: 'Stories sequenciais ou carrossel. Cada slide = 1 dia. Progressão de humor até a revelação final.',
      plataforma: 'Instagram Stories, TikTok',
      viralidade: 'Média',
      icon: '📅'
    }
  ],
  benchmark: [
    {
      empresa: 'Lemon Energia', mercado: 'Brasil', tipo: 'Concorrente direto (GD compartilhada)',
      pontos_fortes: 'Presença forte no LinkedIn. Conteúdo educativo consistente. Visual clean com identidade clara. SEO bem trabalhado.',
      a_melhorar: 'CTAs fracos nos posts. Pouco conteúdo de humor/meme. Baixa frequência de vídeo curto. Stories sem estratégia.',
      oportunidade_setta: 'Superar em frequência de vídeo, humor relatable e CTAs mais agressivos. Explorar mais TikTok.',
      site: 'lemon.energy'
    },
    {
      empresa: 'Solfácil', mercado: 'Brasil', tipo: 'Concorrente indireto (instalação)',
      pontos_fortes: 'Volume de conteúdo alto. Bom uso de cases de clientes. Presença em múltiplos canais.',
      a_melhorar: 'Identidade visual inconsistente. Foco muito técnico. Linguagem complexa. Não explora humor.',
      oportunidade_setta: 'Diferenciação clara: assinatura vs instalação. Linguagem mais simples e direta. Design mais coeso.',
      site: 'solfacil.com.br'
    },
    {
      empresa: 'Sunrun', mercado: 'EUA', tipo: 'Referência global (assinatura solar)',
      pontos_fortes: 'Narrativa de longo prazo. Excelente uso de dados. Ads muito otimizados. Storytelling de clientes. Tom aspiracional.',
      a_melhorar: 'Tom muito americano (não adapta diretamente para o Brasil). Pouco humor/meme content.',
      oportunidade_setta: 'Adaptar o modelo de storytelling e otimização de ads. Adicionar o humor e tom brasileiro que Sunrun não tem.',
      site: 'sunrun.com'
    },
    {
      empresa: 'Octopus Energy', mercado: 'UK', tipo: 'Referência global (energia + tom de voz)',
      pontos_fortes: 'Tom de voz divertido e humano para empresa de energia. Inovador em conteúdo. Alto NPS. Brand muito forte.',
      a_melhorar: 'Modelo de negócio diferente (não é exatamente assinatura GD). Contexto britânico não se traduz direto.',
      oportunidade_setta: 'Referência #1 de como uma empresa de energia pode ter personalidade, humor e alto engajamento orgânico.',
      site: 'octopus.energy'
    }
  ]
};

window.MONTHS = MONTHS;
window.YEARS = YEARS;
window.AGENTS = AGENTS;
window.WEEKS_DATA = WEEKS_DATA;
window.BLOG_POSTS_DEFAULT = BLOG_POSTS_DEFAULT;
window.SP_FOLDERS = SP_FOLDERS;
window.REFERENCES = REFERENCES;
