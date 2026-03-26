// ===== BACKEND API =====
async function backendRequest(url, payload = {}) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data?.error || 'Erro ao conectar com o servidor.');
  }
  return data;
}

async function refreshBackendStatus(showSuccessToast = false) {
  const badge = document.getElementById('api-status-badge');
  try {
    const response = await fetch('/api/health');
    const data = await response.json();
    if (!response.ok) throw new Error(data?.error || 'Servidor indisponível.');

    if (badge) {
      if (data.configured) {
        badge.textContent = '● IA conectada';
        badge.style.color = 'var(--success)';
      } else {
        badge.textContent = '○ Servidor online · faltando .env';
        badge.style.color = 'var(--warning)';
      }
    }

    if (showSuccessToast) {
      showToast(data.configured ? '✓ Servidor conectado com IA' : 'Servidor online, mas falta configurar a API no .env');
    }
  } catch (error) {
    if (badge) {
      badge.textContent = '○ Servidor offline';
      badge.style.color = 'var(--danger)';
    }
    if (showSuccessToast) {
      showToast(error.message || 'Servidor offline');
    }
  }
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// ===== CHAT =====
async function sendMessage() {
  if (isTyping) return;

  const input = document.getElementById('chat-input');
  const text = input?.value?.trim();
  if (!text) return;

  input.value = '';
  const msgs = document.getElementById('chat-messages');
  msgs.innerHTML += `<div class="msg msg-user"><div class="msg-bubble">${escapeHtml(text).replace(/\n/g,'<br>')}</div><div class="msg-meta">Você · agora</div></div>`;

  const typing = document.createElement('div');
  typing.className = 'msg msg-agent';
  typing.id = 'typing-msg';
  typing.innerHTML = `<div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>`;
  msgs.appendChild(typing);
  msgs.scrollTop = msgs.scrollHeight;

  isTyping = true;
  chatHistory.push({ role: 'user', content: text });

  try {
    const agent = AGENTS[currentAgent];
    const data = await backendRequest('/api/chat', {
      agentIndex: currentAgent,
      history: chatHistory
    });

    const reply = data.reply || 'Sem resposta.';
    chatHistory.push({ role: 'assistant', content: reply });
    document.getElementById('typing-msg')?.remove();
    msgs.innerHTML += `<div class="msg msg-agent"><div class="msg-bubble">${escapeHtml(reply).replace(/\n/g,'<br>').replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>')}</div><div class="msg-meta">${agent.name} · agora</div></div>`;
  } catch (e) {
    document.getElementById('typing-msg')?.remove();
    chatHistory.pop();
    msgs.innerHTML += `<div class="msg msg-agent"><div class="msg-bubble" style="color:var(--danger)">${escapeHtml(e.message || 'Erro ao conversar com a IA.')}</div></div>`;
    refreshBackendStatus(false);
  } finally {
    isTyping = false;
    msgs.scrollTop = msgs.scrollHeight;
  }
}

// ===== APPROVAL =====
async function generateApproval() {
  const list = document.getElementById('approval-list');
  list.innerHTML = '<div style="text-align:center;padding:2rem;color:var(--text-muted);font-size:12px">⚡ Gerando conteúdo com IA...</div>';

  try {
    const data = await backendRequest('/api/approval');
    const items = Array.isArray(data.items) ? data.items : [];
    if (!items.length) throw new Error('A IA não retornou conteúdos válidos.');

    state.approvals = items.map(item => ({
      ...item,
      status: item.status || 'pending'
    }));
    saveState();
    renderApprovals();
    showToast('✓ Conteúdo gerado com IA');
  } catch (e) {
    list.innerHTML = `<div style="text-align:center;padding:2rem;color:var(--danger);font-size:12px">${escapeHtml(e.message || 'Erro ao gerar conteúdos.')}</div>`;
    refreshBackendStatus(false);
  }
}

// ===== BLOG AI =====
async function generateBlogPost() {
  showToast('⚡ Gerando post do blog com IA...');
  try {
    const data = await backendRequest('/api/blog');
    const item = data.item || {};
    state.blog.push({
      id: 'blog' + Date.now(),
      num: state.blog.length + 1,
      week: Math.ceil((state.blog.length + 1) / 4),
      title: item.title || 'Novo post',
      excerpt: item.excerpt || '',
      tags: Array.isArray(item.tags) && item.tags.length ? item.tags : ['Blog'],
      status: 'rascunho',
      palavra_chave: item.palavra_chave || '',
      publico_alvo: item.publico_alvo || '',
      content: `# ${item.title || 'Novo post'}\n\n${item.intro || item.excerpt || ''}\n\n## Desenvolvimento\n\n## Conclusão\n`
    });
    saveState();
    renderBlog();
    showToast('✓ Post gerado! Clique para editar.');
  } catch (e) {
    showToast(e.message || 'Erro ao gerar post.');
    refreshBackendStatus(false);
  }
}

Object.assign(window, {
  sendMessage,
  generateApproval,
  generateBlogPost,
  refreshBackendStatus
});
