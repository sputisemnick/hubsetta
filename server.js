
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.static(__dirname));

function getApiConfig() {
  if (process.env.ANTHROPIC_API_KEY) {
    return {
      provider: 'anthropic',
      url: 'https://api.anthropic.com/v1/messages',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      model: process.env.ANTHROPIC_MODEL || 'claude-3-5-sonnet-20241022'
    };
  }
  if (process.env.OPENAI_API_KEY) {
    return {
      provider: 'openai',
      url: 'https://api.openai.com/v1/chat/completions',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
      },
      model: process.env.OPENAI_MODEL || 'gpt-4.1-mini'
    };
  }
  return null;
}

async function callLLM({ system, messages, maxTokens = 1000 }) {
  const config = getApiConfig();
  if (!config) {
    throw new Error('Configure ANTHROPIC_API_KEY ou OPENAI_API_KEY no arquivo .env.');
  }

  const payload = config.provider === 'anthropic'
    ? {
        model: config.model,
        max_tokens: maxTokens,
        system,
        messages
      }
    : {
        model: config.model,
        messages: [
          { role: 'system', content: system },
          ...messages
        ],
        max_tokens: maxTokens,
        temperature: 0.7
      };

  const response = await fetch(config.url, {
    method: 'POST',
    headers: config.headers,
    body: JSON.stringify(payload)
  });

  const data = await response.json();
  if (!response.ok) {
    const message = data?.error?.message || data?.error?.type || data?.message || 'Falha ao consultar o modelo.';
    throw new Error(message);
  }

  if (config.provider === 'anthropic') {
    return data?.content?.[0]?.text || '';
  }
  return data?.choices?.[0]?.message?.content || '';
}

function cleanJson(text, fallback) {
  try {
    const cleaned = text.replace(/```json|```/g, '').trim();
    return JSON.parse(cleaned);
  } catch {
    return fallback;
  }
}


app.get('/api/health', (_req, res) => {
  const config = getApiConfig();
  res.json({
    ok: true,
    configured: !!config,
    provider: config?.provider || null,
    model: config?.model || null
  });
});

app.post('/api/chat', async (req, res) => {
  try {
    const { agentIndex = 0, history = [] } = req.body || {};
    const agents = [
      { persona: `Você é o Designer sênior da Setta Energia, uma empresa de energia solar por assinatura. Sua especialidade é design gráfico, KVs, criativos para redes sociais e branding. A identidade da Setta usa azul escuro #13154f, laranja #ffa300 e creme #eeeeee, com as fontes Telegraf e Montserrat. Você sempre responde com: ideia visual, estrutura de layout e sugestão de elementos gráficos. Seja objetivo, profissional e pense sempre em performance e CTR. Responda em português brasileiro.` },
      { persona: `Você é o especialista de Social Media da Setta Energia, empresa de energia solar por assinatura. Você domina copywriting curto, headlines que param o scroll, CTAs e adaptação de linguagem por plataforma (Meta, TikTok, LinkedIn). Sempre responda com: headline, subheadline se necessário, legenda e CTA. Seja direto, criativo e foque em conversão. Responda em português brasileiro.` },
      { persona: `Você é o UI/UX Designer sênior da Setta Energia, empresa de energia solar por assinatura. Você cria fluxos de navegação, estrutura landing pages e pensa em conversão e microinterações. Sempre responda com: estrutura da tela, hierarquia de informação, sugestões de UX e melhorias de conversão. Seja técnico mas claro. Responda em português brasileiro.` },
      { persona: `Você é o Motion Designer da Setta Energia, empresa de energia solar por assinatura. Você cria roteiros de vídeos curtos (até 15s) para Reels, Shorts e TikTok. Sempre responda com: roteiro por cenas com tempo de cada cena, tipo de animação e sugestão de trilha/ritmo. Máximo 15 segundos, hook nos primeiros 3s. Responda em português brasileiro.` },
      { persona: `Você é o especialista de Marketing Digital da Setta Energia, empresa de energia solar por assinatura. Você trabalha com performance, funil de vendas e estratégia de campanha. Sempre responda com: objetivo do conteúdo, público-alvo, estratégia de distribuição e sugestões de otimização. A Setta oferece 20% de desconto sem instalação. Responda em português brasileiro.` },
    ];

    const persona = agents[Number(agentIndex)]?.persona || agents[0].persona;
    const reply = await callLLM({
      system: persona,
      messages: history,
      maxTokens: 1000,
    });
    res.json({ reply });
  } catch (error) {
    res.status(500).json({ error: error.message || 'Erro ao conversar com a IA.' });
  }
});

app.post('/api/approval', async (_req, res) => {
  try {
    const system = 'Você é a equipe criativa da Setta Energia, uma empresa de energia solar por assinatura no Brasil.';
    const prompt = `Crie 2 sugestões de conteúdo para Meta Ads. Para cada uma forneça: HEADLINE (máx 8 palavras), SUBHEADLINE (máx 12 palavras), LEGENDA (máx 2 frases), CTA (máx 4 palavras), FORMATO (estático ou carrossel), PILAR (quebra de objeção/benefício/educação/emocional). Responda em JSON como array de objetos com campos: headline, subheadline, legenda, cta, formato, pilar.`;
    const text = await callLLM({
      system,
      messages: [{ role: 'user', content: prompt }],
      maxTokens: 900,
    });
    const items = cleanJson(text, []);
    if (!Array.isArray(items)) {
      throw new Error('Resposta inválida da IA para aprovações.');
    }
    res.json({ items });
  } catch (error) {
    res.status(500).json({ error: error.message || 'Erro ao gerar conteúdos para aprovação.' });
  }
});

app.post('/api/blog', async (_req, res) => {
  try {
    const system = 'Você é redator do blog da Setta Energia (settaenergia.com), empresa de energia solar por assinatura no Brasil.';
    const prompt = `Crie 1 sugestão de post de blog que conecte um tema atual (IA, geopolítica, carros elétricos, eletrificação dos lares, sustentabilidade, ESG) com energia solar por assinatura. Responda em JSON com campos: title (título chamativo), excerpt (resumo de 2 frases), tags (array de 3 strings), intro (primeiro parágrafo completo). Apenas JSON, sem markdown.`;
    const text = await callLLM({
      system,
      messages: [{ role: 'user', content: prompt }],
      maxTokens: 900,
    });
    const item = cleanJson(text, {});
    res.json({ item });
  } catch (error) {
    res.status(500).json({ error: error.message || 'Erro ao gerar post do blog.' });
  }
});

app.listen(PORT, () => {
  console.log(`Setta Hub rodando em http://localhost:${PORT}`);
});
