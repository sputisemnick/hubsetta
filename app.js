// ===== STATE =====
let state = JSON.parse(localStorage.getItem('setta-hub') || 'null') || {
  currentMonth: 'Abril 2025',
  deliverables: {},
  sharepoint: {},
  blog: JSON.parse(JSON.stringify(BLOG_POSTS_DEFAULT)),
  approvals: []
};

let currentAgent = 0;
let chatHistory = [];
let isTyping = false;
let currentBlogEdit = null;
let currentRefTab = 'visual';

function saveState() {
  localStorage.setItem('setta-hub', JSON.stringify(state));
}

// ===== NAVIGATION =====
function navigate(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document.querySelector(`[onclick="navigate('${page}')"]`)?.classList.add('active');

  const titles = {
    dashboard: 'Dashboard', calendar: 'Calendário', plan: 'Plano de Conteúdo',
    agents: 'Agentes IA', creation: 'Criar Conteúdo', approval: 'Aprovações', blog: 'Blog',
    sharepoint: 'SharePoint', references: 'Referências & Trends'
  };
  document.getElementById('topbar-title').textContent = titles[page] || page;
  document.getElementById('topbar-meta').textContent = `Setta Energia · ${state.currentMonth}`;

  if (page === 'plan') renderPlan();
  if (page === 'blog') renderBlog();
  if (page === 'sharepoint') renderSharePoint();
  if (page === 'dashboard') updateDashboard();
  if (page === 'references') renderReferences(currentRefTab);
}

// ===== PLAN =====
function renderPlan() {
  const container = document.getElementById('weeks-container');
  container.innerHTML = '';
  WEEKS_DATA.forEach((week, wi) => {
    const div = document.createElement('div');
    div.className = 'week-block';
    div.innerHTML = `
      <div class="week-header" onclick="toggleWeek(${wi})" id="wh-${wi}">
        <div class="week-num">${week.num}</div>
        <div class="week-title-text">${week.title}</div>
        <div class="week-pillar">${week.pillar}</div>
        <div class="week-dates">${week.dates}</div>
        <div class="week-chevron">▼</div>
      </div>
      <div class="week-body" id="wb-${wi}">
        <div class="week-objective-bar">
          <span class="week-obj-label">🎯 Objetivo:</span>
          <span class="week-obj-text">${week.objective}</span>
        </div>
        <div style="display:grid;grid-template-columns:90px 1fr 140px 150px 80px 36px;gap:12px;padding:0.6rem 1.25rem;border-bottom:1px solid var(--border-light)">
          <div style="font-size:9px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--text-muted)">Plataforma</div>
          <div style="font-size:9px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--text-muted)">Conteúdo</div>
          <div style="font-size:9px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--text-muted)">Status</div>
          <div style="font-size:9px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--text-muted)">Link SharePoint</div>
          <div style="font-size:9px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--text-muted)">Brief</div>
          <div></div>
        </div>
        ${week.deliverables.map(d => renderDeliverable(d)).join('')}
      </div>`;
    container.appendChild(div);
  });
  toggleWeek(0);
}

function getLinkedinTheme(wi) {
  const themes = ['O mito da complexidade na energia solar', 'Previsibilidade financeira com assinatura', 'O crescimento da geração distribuída no Brasil', 'Por que estamos usando mais energia'];
  return themes[wi];
}

function renderDeliverable(d) {
  const ptClass = { meta: 'pt-meta', shorts: 'pt-tiktok', linkedin: 'pt-linkedin' }[d.platform] || 'pt-meta';
  const ptLabel = { meta: '📘 Meta', shorts: '🎵 Shorts/TikTok', linkedin: '💼 LinkedIn' }[d.platform] || d.label;
  const hasBrief = d.brief ? true : false;
  return `<div class="deliverable-row" style="grid-template-columns:90px 1fr 140px 150px 80px 36px">
    <span class="platform-tag ${ptClass}">${ptLabel}</span>
    <div class="del-content">
      <div class="del-headline">${d.headline}</div>
      <div class="del-format">${d.format}</div>
    </div>
    <select class="status-select" onchange="updateStatus('${d.id}', this.value)">
      <option value="todo" ${getStatus(d.id) === 'todo' ? 'selected' : ''}>A fazer</option>
      <option value="doing" ${getStatus(d.id) === 'doing' ? 'selected' : ''}>Em andamento</option>
      <option value="done" ${getStatus(d.id) === 'done' ? 'selected' : ''}>Entregue</option>
      <option value="approved" ${getStatus(d.id) === 'approved' ? 'selected' : ''}>Aprovado</option>
    </select>
    <input class="sp-link-input" placeholder="Colar link SharePoint..." value="${getSPLink(d.id)}" onchange="updateSPLink('${d.id}', this.value)">
    ${hasBrief ? `<button class="btn-brief" onclick="openBrief('${d.id}')">📋 Brief</button>` : '<div></div>'}
    <button class="check-btn ${getStatus(d.id) === 'done' || getStatus(d.id) === 'approved' ? 'checked' : ''}" onclick="quickCheck('${d.id}', this)">✓</button>
  </div>`;
}

function toggleWeek(idx) {
  const header = document.getElementById('wh-' + idx);
  const body = document.getElementById('wb-' + idx);
  header.classList.toggle('open');
  body.classList.toggle('open');
}

function getStatus(id) { return (state.deliverables[id] || {}).status || 'todo'; }
function getSPLink(id) { return (state.deliverables[id] || {}).spLink || ''; }

function updateStatus(id, val) {
  if (!state.deliverables[id]) state.deliverables[id] = {};
  state.deliverables[id].status = val;
  saveState();
  updateDashboard();
  showToast('Status atualizado');
}

function updateSPLink(id, val) {
  if (!state.deliverables[id]) state.deliverables[id] = {};
  state.deliverables[id].spLink = val;
  saveState();
  showToast('Link salvo');
}

function quickCheck(id, btn) {
  const cur = getStatus(id);
  const newStatus = (cur === 'done' || cur === 'approved') ? 'todo' : 'done';
  if (!state.deliverables[id]) state.deliverables[id] = {};
  state.deliverables[id].status = newStatus;
  btn.classList.toggle('checked', newStatus === 'done');
  const row = btn.closest('.deliverable-row');
  if (row) { const sel = row.querySelector('.status-select'); if (sel) sel.value = newStatus; }
  saveState();
  updateDashboard();
  showToast(newStatus === 'done' ? '✓ Marcado como entregue' : 'Desmarcado');
}

// ===== BRIEF MODAL =====
function openBrief(deliverableId) {
  // Find deliverable across all weeks
  let found = null;
  for (const week of WEEKS_DATA) {
    const d = week.deliverables.find(x => x.id === deliverableId);
    if (d) { found = d; break; }
  }
  if (!found || !found.brief) return;

  const b = found.brief;
  const modal = document.getElementById('brief-modal');
  const body = document.getElementById('brief-modal-body');

  let html = `
    <div class="brief-section">
      <div class="brief-section-title">🎯 Objetivo</div>
      <p>${b.objetivo || '—'}</p>
    </div>
    <div class="brief-section">
      <div class="brief-section-title">📐 Formato</div>
      <p>${b.formato || found.format}</p>
    </div>`;

  if (b.design) {
    html += `<div class="brief-section">
      <div class="brief-section-title">🎨 Diretrizes de Design</div>
      <div class="brief-design-grid">`;
    if (b.design.layout) html += `<div class="brief-design-item"><div class="brief-di-label">Layout</div><div class="brief-di-val">${b.design.layout}</div></div>`;
    if (b.design.tipografia) html += `<div class="brief-design-item"><div class="brief-di-label">Tipografia</div><div class="brief-di-val">${b.design.tipografia}</div></div>`;
    if (b.design.cores) html += `<div class="brief-design-item"><div class="brief-di-label">Cores</div><div class="brief-di-val">${b.design.cores}</div></div>`;
    if (b.design.elementos) html += `<div class="brief-design-item"><div class="brief-di-label">Elementos Visuais</div><div class="brief-di-val">${b.design.elementos}</div></div>`;
    if (b.design.imagens) html += `<div class="brief-design-item"><div class="brief-di-label">Imagens / Ilustrações</div><div class="brief-di-val">${b.design.imagens}</div></div>`;
    if (b.design.mockup) html += `<div class="brief-design-item"><div class="brief-di-label">Mockup</div><div class="brief-di-val">${b.design.mockup}</div></div>`;
    html += `</div></div>`;
  }

  if (b.roteiro) {
    html += `<div class="brief-section">
      <div class="brief-section-title">🎬 Roteiro</div>
      <div class="brief-roteiro">`;
    b.roteiro.forEach(r => {
      html += `<div class="roteiro-scene">
        <div class="scene-time">${r.tempo}</div>
        <div class="scene-body">
          <div class="scene-label">${r.label}</div>
          <div class="scene-desc">${r.cena}</div>
          ${r.animacao ? `<div class="scene-anim">Animação: ${r.animacao}</div>` : ''}
        </div>
      </div>`;
    });
    html += `</div></div>`;
    if (b.trilha) html += `<div class="brief-section"><div class="brief-section-title">🎵 Trilha Sonora</div><p>${b.trilha}</p></div>`;
    if (b.tendencia) html += `<div class="brief-section"><div class="brief-section-title">📈 Tendência / Contexto</div><p>${b.tendencia}</p></div>`;
  }

  if (b.copy) {
    html += `<div class="brief-section">
      <div class="brief-section-title">✍️ Copy</div>
      <div class="brief-copy-grid">`;
    for (const [key, val] of Object.entries(b.copy)) {
      if (typeof val === 'string') {
        html += `<div class="brief-copy-item"><div class="brief-di-label">${key}</div><div class="brief-di-val">"${val}"</div></div>`;
      } else if (typeof val === 'object') {
        const parts = Object.entries(val).map(([k, v]) => `<strong>${k}:</strong> "${v}"`).join('<br>');
        html += `<div class="brief-copy-item" style="grid-column:1/-1"><div class="brief-di-label">${key}</div><div class="brief-di-val">${parts}</div></div>`;
      }
    }
    html += `</div></div>`;
  }

  if (b.cta) html += `<div class="brief-section"><div class="brief-section-title">📣 CTA</div><p class="brief-cta-pill">${b.cta}</p></div>`;
  if (b.variantes) html += `<div class="brief-section"><div class="brief-section-title">🔀 Variantes A/B</div><div class="brief-variantes">${b.variantes}</div></div>`;
  if (b.hashtags) html += `<div class="brief-section"><div class="brief-section-title">#️⃣ Hashtags</div><p style="font-size:12px;color:var(--text-muted)">${b.hashtags}</p></div>`;
  if (b.metricas) html += `<div class="brief-section"><div class="brief-section-title">📊 Métricas Esperadas</div><p>${b.metricas}</p></div>`;

  if (b.referencias && b.referencias.length) {
    html += `<div class="brief-section">
      <div class="brief-section-title">🔗 Referências Visuais</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px">
        ${b.referencias.map(r => `<span class="brief-ref-tag">${r}</span>`).join('')}
      </div>
    </div>`;
  }

  body.innerHTML = html;
  document.getElementById('brief-modal-title').textContent = `Brief: ${found.headline}`;
  modal.classList.add('open');
}

function closeBriefModal() {
  document.getElementById('brief-modal').classList.remove('open');
}

// ===== DASHBOARD =====
function updateDashboard() {
  const allIds = [];
  WEEKS_DATA.forEach(w => {
    w.deliverables.forEach(d => allIds.push(d.id));
  });

  const done = allIds.filter(id => ['done', 'approved'].includes(getStatus(id))).length;
  const total = allIds.length;
  const metaIds = WEEKS_DATA.flatMap(w => w.deliverables.filter(d => d.platform === 'meta').map(d => d.id));
  const shortIds = WEEKS_DATA.flatMap(w => w.deliverables.filter(d => d.platform === 'shorts').map(d => d.id));
  const linkedinIds = WEEKS_DATA.flatMap(w => w.deliverables.filter(d => d.platform === 'linkedin').map(d => d.id));

  const metaDone = metaIds.filter(id => ['done', 'approved'].includes(getStatus(id))).length;
  const shortsDone = shortIds.filter(id => ['done', 'approved'].includes(getStatus(id))).length;
  const linkedinDone = linkedinIds.filter(id => ['done', 'approved'].includes(getStatus(id))).length;
  const blogDone = state.blog.filter(b => b.status === 'publicado').length;

  document.getElementById('m-done').textContent = done;
  document.getElementById('m-pending').textContent = total - done;
  document.getElementById('m-done-pct').textContent = Math.round(done / total * 100) + '% completo';

  const setP = (pctEl, fillEl, v, max) => {
    const p = Math.round(v / max * 100);
    document.getElementById(pctEl).textContent = p + '%';
    document.getElementById(fillEl).style.width = p + '%';
  };
  setP('pp-meta', 'pf-meta', metaDone, metaIds.length || 1);
  setP('pp-shorts', 'pf-shorts', shortsDone, shortIds.length || 1);
  setP('pp-linkedin', 'pf-linkedin', linkedinDone, linkedinIds.length || 1);
  setP('pp-blog', 'pf-blog', blogDone, 4);

  const doneItems = allIds.filter(id => ['done', 'approved'].includes(getStatus(id)));
  const recentEl = document.getElementById('recent-deliveries');
  const countEl = document.getElementById('recent-count');
  if (doneItems.length === 0) {
    recentEl.innerHTML = '<span style="color:var(--text-muted);font-size:12px">Nenhuma entrega registrada ainda. Comece marcando itens no Plano de Conteúdo.</span>';
    countEl.textContent = '';
  } else {
    countEl.innerHTML = `<span>${doneItems.length} entrega${doneItems.length > 1 ? 's' : ''}</span>`;
    recentEl.innerHTML = doneItems.map(id => {
      const week = WEEKS_DATA.find(w => w.deliverables.some(d => d.id === id));
      const del = week ? week.deliverables.find(d => d.id === id) : null;
      const label = del ? del.headline : id.replace(/-/g, ' ');
      return `<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border-light)">
        <span style="color:var(--success);font-size:14px">✓</span>
        <span style="font-size:12px;flex:1">${label}</span>
        <span class="badge badge-done">Entregue</span>
      </div>`;
    }).join('');
  }
}

// ===== AGENTS =====
function selectAgent(idx) {
  currentAgent = idx;
  chatHistory = [];
  document.querySelectorAll('.agent-card').forEach((c, i) => c.classList.toggle('selected', i === idx));
  document.getElementById('chat-avatar').textContent = AGENTS[idx].emoji;
  document.getElementById('chat-agent-name').textContent = 'Agente ' + AGENTS[idx].name;
  const msgs = document.getElementById('chat-messages');
  msgs.innerHTML = `<div class="msg msg-agent"><div class="msg-bubble">Olá, Cássio! ${AGENTS[idx].emoji} Sou o ${AGENTS[idx].name} da equipe Setta. Estou aqui para ajudar com ${AGENTS[idx].role.toLowerCase()}. O que criamos hoje?</div><div class="msg-meta">${AGENTS[idx].name} · agora</div></div>`;
}

function handleChatKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
}

// ===== APPROVAL =====
function renderApprovals() {
  const list = document.getElementById('approval-list');
  if (!state.approvals || !state.approvals.length) {
    list.innerHTML = '<div style="text-align:center;padding:3rem;color:var(--text-muted);font-size:13px">Clique em "Gerar novo conteúdo" para que a IA crie um criativo para aprovação.</div>';
    return;
  }
  list.innerHTML = state.approvals.map((item, i) => `
    <div class="approval-card">
      <div class="approval-header">
        <div style="flex:1">
          <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:var(--orange);margin-bottom:4px">${item.pilar || 'Meta Ads'} · ${item.formato || 'Estático'}</div>
          <div style="font-size:15px;font-weight:700">${item.headline || 'Sem headline'}</div>
          <div style="font-size:12px;color:var(--text-secondary);margin-top:2px">${item.subheadline || ''}</div>
        </div>
        <span class="badge ${item.status === 'approved' ? 'badge-approved' : item.status === 'rejected' ? 'badge-todo' : 'badge-review'}">${item.status === 'approved' ? 'Aprovado' : item.status === 'rejected' ? 'Rejeitado' : 'Aguardando'}</span>
      </div>
      <div class="approval-body">
        <div class="approval-content">
          <strong style="font-size:10px;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-muted)">Legenda</strong><br>
          ${item.legenda || ''}<br><br>
          <strong style="font-size:10px;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-muted)">CTA</strong><br>
          ${item.cta || ''}
        </div>
        <div class="approval-actions">
          <button class="btn btn-approve" onclick="approveItem(${i})">✓ Aprovar</button>
          <button class="btn btn-edit" onclick="editItem(${i})">✎ Editar com Agente</button>
          <button class="btn btn-reject" onclick="rejectItem(${i})">✕ Rejeitar</button>
        </div>
      </div>
    </div>`).join('');
}

function approveItem(i) {
  if (!state.approvals[i]) return;
  state.approvals[i].status = 'approved';
  saveState(); renderApprovals(); showToast('✓ Conteúdo aprovado e salvo');
}
function rejectItem(i) {
  if (!state.approvals[i]) return;
  state.approvals[i].status = 'rejected';
  saveState(); renderApprovals(); showToast('Conteúdo rejeitado');
}
function editItem(i) { showToast('Abra o chat com o agente para refinar'); navigate('agents'); }

// ===== BLOG =====
function renderBlog() {
  const grid = document.getElementById('blog-grid');
  grid.innerHTML = state.blog.map(post => `
    <div class="blog-card">
      <div class="blog-card-header" onclick="editBlogPost('${post.id}')" style="cursor:pointer">
        <div class="blog-number">Post ${post.num} · Semana ${post.week}</div>
        <div class="blog-title">${post.title}</div>
        <div class="blog-excerpt">${post.excerpt}</div>
      </div>
      <div class="blog-card-meta">
        ${post.palavra_chave ? `<div class="blog-kw">🔍 ${post.palavra_chave}</div>` : ''}
        ${post.publico_alvo ? `<div class="blog-audience">👥 ${post.publico_alvo}</div>` : ''}
      </div>
      ${post.design_brief ? `
      <div class="blog-design-brief">
        <div class="blog-brief-label">🎨 Diretrizes visuais</div>
        <div class="blog-brief-capa">${post.design_brief.capa}</div>
        ${post.design_brief.imagens_sugeridas ? `<div class="blog-brief-imgs">📸 ${post.design_brief.imagens_sugeridas.join(' · ')}</div>` : ''}
        ${post.design_brief.seo_slug ? `<div class="blog-brief-slug">🔗 /${post.design_brief.seo_slug}</div>` : ''}
      </div>` : ''}
      <div class="blog-card-footer">
        <div class="blog-tags">${post.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        <div style="display:flex;gap:6px;align-items:center">
          <button class="btn-brief" style="font-size:10px;padding:4px 8px" onclick="editBlogPost('${post.id}')">✎ Editar</button>
          <span class="badge ${post.status === 'publicado' ? 'badge-done' : post.status === 'rascunho' ? 'badge-review' : 'badge-todo'}">${post.status}</span>
        </div>
      </div>
    </div>`).join('');
}

function editBlogPost(id) {
  const post = state.blog.find(b => b.id === id);
  if (!post) return;
  currentBlogEdit = id;
  document.getElementById('blog-edit-title').value = post.title;
  document.getElementById('blog-edit-content').value = post.content || `# ${post.title}\n\n${post.excerpt}\n\n## Introdução\n\n## Desenvolvimento\n\n## Conclusão\n`;
  document.getElementById('blog-editor').style.display = 'block';
  document.getElementById('blog-editor').scrollIntoView({ behavior: 'smooth' });
}

function closeBlogEditor() {
  document.getElementById('blog-editor').style.display = 'none';
  currentBlogEdit = null;
}

function saveBlogPost() {
  if (!currentBlogEdit) return;
  const post = state.blog.find(b => b.id === currentBlogEdit);
  if (!post) return;
  post.title = document.getElementById('blog-edit-title').value;
  post.content = document.getElementById('blog-edit-content').value;
  post.status = 'rascunho';
  saveState(); renderBlog(); closeBlogEditor();
  showToast('✓ Post salvo como rascunho');
}

function publishBlogPost() {
  if (!currentBlogEdit) return;
  const post = state.blog.find(b => b.id === currentBlogEdit);
  if (!post) return;
  post.title = document.getElementById('blog-edit-title').value;
  post.content = document.getElementById('blog-edit-content').value;
  post.status = 'publicado';
  saveState(); renderBlog(); closeBlogEditor();
  showToast('✓ Post marcado como publicado!');
}

// ===== REFERENCES =====
function renderReferences(tab) {
  currentRefTab = tab;

  // Update tabs
  document.querySelectorAll('.ref-tab').forEach(t => t.classList.remove('active'));
  document.querySelector(`[data-tab="${tab}"]`)?.classList.add('active');

  const container = document.getElementById('ref-content');

  if (tab === 'visual') {
    container.innerHTML = REFERENCES.visual.map(cat => `
      <div class="ref-category">
        <div class="ref-cat-title">${cat.category}</div>
        <div class="ref-cards-grid">
          ${cat.items.map(item => `
            <div class="ref-card">
              <div class="ref-card-color-bar" style="background:${item.color}"></div>
              <div class="ref-card-body">
                <div class="ref-card-name">${item.name}</div>
                <div class="ref-card-handle">${item.handle}</div>
                <div class="ref-card-desc">${item.desc}</div>
                <div class="ref-card-tags">${item.tags.map(t => `<span class="ref-tag">${t}</span>`).join('')}</div>
                <a class="ref-card-link" href="${item.url}" target="_blank" rel="noopener">Ver perfil ↗</a>
              </div>
            </div>`).join('')}
        </div>
      </div>`).join('');
  }

  else if (tab === 'trends') {
    container.innerHTML = `
      <div class="ref-category">
        <div class="ref-cat-title">Trends em Alta — Q2 2025</div>
        <div class="trends-grid">
          ${REFERENCES.trends.map(t => `
            <div class="trend-card">
              <div class="trend-card-top">
                <div class="trend-icon">${t.icon}</div>
                <div style="flex:1">
                  <div class="trend-title">${t.title}</div>
                  <div class="trend-meta">${t.platform} · ${t.category}</div>
                </div>
                <div class="trend-heat">
                  <div class="trend-heat-bar" style="--heat:${t.heat}%"></div>
                  <div class="trend-heat-label">${t.heat}% relevância</div>
                </div>
              </div>
              <div class="trend-desc">${t.desc}</div>
              <div class="trend-como">
                <div class="trend-como-label">Como usar na Setta:</div>
                <div class="trend-como-text">${t.como_usar}</div>
              </div>
              <div class="trend-ref">Ref: ${t.exemplo}</div>
            </div>`).join('')}
        </div>
      </div>`;
  }

  else if (tab === 'memes') {
    container.innerHTML = `
      <div class="ref-category">
        <div class="ref-cat-title">Templates de Meme para a Setta</div>
        <div class="memes-grid">
          ${REFERENCES.memes.map(m => `
            <div class="meme-card">
              <div class="meme-icon">${m.icon}</div>
              <div class="meme-title">${m.title}</div>
              <div class="meme-cat">${m.categoria}</div>
              <div class="meme-desc">${m.descricao}</div>
              <div class="meme-copy">
                <div class="meme-copy-label">Copy sugerida:</div>
                <div class="meme-copy-text">${m.copy_sugerido}</div>
              </div>
              <div class="meme-footer">
                <span class="ref-tag">${m.plataforma}</span>
                <span class="ref-tag ${m.viralidade === 'Alta' ? 'ref-tag-hot' : ''}">🔥 ${m.viralidade}</span>
              </div>
            </div>`).join('')}
        </div>
      </div>`;
  }

  else if (tab === 'benchmark') {
    container.innerHTML = `
      <div class="ref-category">
        <div class="ref-cat-title">Análise de Concorrentes & Referências Globais</div>
        <div style="display:flex;flex-direction:column;gap:1rem">
          ${REFERENCES.benchmark.map(b => `
            <div class="bench-card">
              <div class="bench-header">
                <div>
                  <div class="bench-name">${b.empresa}</div>
                  <div class="bench-meta">${b.mercado} · <span class="bench-tipo">${b.tipo}</span></div>
                </div>
                <a href="https://${b.site}" target="_blank" rel="noopener" class="ref-card-link">${b.site} ↗</a>
              </div>
              <div class="bench-body">
                <div class="bench-col">
                  <div class="bench-col-label">✅ Pontos fortes</div>
                  <div class="bench-col-text">${b.pontos_fortes}</div>
                </div>
                <div class="bench-col">
                  <div class="bench-col-label">⚠️ Oportunidades</div>
                  <div class="bench-col-text">${b.a_melhorar}</div>
                </div>
              </div>
            </div>`).join('')}
        </div>
      </div>`;
  }
}

// ===== SHAREPOINT =====
function renderSharePoint() {
  const grid = document.getElementById('sp-grid');
  grid.innerHTML = SP_FOLDERS.map(folder => `
    <div class="sp-folder-card">
      <div class="sp-folder-header">
        <div class="sp-folder-icon">${folder.icon}</div>
        <div>
          <div class="sp-folder-name">${folder.name}</div>
          <div class="sp-folder-meta">${folder.items.length} entregas</div>
        </div>
      </div>
      ${folder.items.map(item => `
        <div class="sp-link-row">
          <span class="sp-link-label">${item}</span>
          <input class="sp-link-input" style="flex:1" placeholder="Colar link SharePoint..." value="${state.sharepoint[folder.week + '-' + item] || ''}" onchange="saveSP('${folder.week}-${item}', this.value)">
          <a class="sp-open-btn" href="${state.sharepoint[folder.week + '-' + item] || '#'}" target="_blank" title="Abrir">↗</a>
        </div>`).join('')}
    </div>`).join('');
}

function saveSP(key, val) {
  state.sharepoint[key] = val;
  saveState();
  showToast('Link salvo');
}

// ===== MONTH MODAL =====
function showMonthModal() {
  const grid = document.getElementById('month-grid');
  const buttons = [];
  MONTHS.forEach(m => {
    YEARS.forEach(y => {
      buttons.push(`<button class="btn ${state.currentMonth === m + ' ' + y ? 'btn-primary' : 'btn-ghost'}" onclick="setMonth('${m} ${y}')" style="text-align:left">${m} ${y}</button>`);
    });
  });
  grid.innerHTML = buttons.join('');
  document.getElementById('month-modal').classList.add('open');
}

function closeMonthModal() { document.getElementById('month-modal').classList.remove('open'); }

function setMonth(m) {
  state.currentMonth = m;
  saveState();
  document.getElementById('current-month-label').textContent = '📅 ' + m;
  document.getElementById('topbar-meta').textContent = 'Setta Energia · ' + m;
  ['dash-month', 'cal-month', 'plan-month'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = m; });
  closeMonthModal();
  showToast('Mês: ' + m);
  updateDashboard();
}

// ===== TOAST =====
function showToast(msg) {
  const t = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

// ===== EXPORT =====
function exportChecklist() {
  let text = `SETTA ENERGIA — CHECKLIST ${state.currentMonth}\n${'='.repeat(50)}\n\n`;
  WEEKS_DATA.forEach(w => {
    text += `SEMANA ${w.num} — ${w.pillar}\n${w.dates}\n${'-'.repeat(40)}\n`;
    w.deliverables.forEach(d => {
      const s = getStatus(d.id);
      const link = getSPLink(d.id);
      text += `[${s === 'done' || s === 'approved' ? 'X' : ' '}] ${d.label} · ${d.headline}\n`;
      if (link) text += `    ↳ ${link}\n`;
    });
    text += '\n';
  });
  const blob = new Blob([text], { type: 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `setta-checklist-${state.currentMonth.replace(' ', '-')}.txt`;
  a.click();
}

// ===== QUICK GENERATE =====
async function quickGenerate() {
  const prompt = document.getElementById('quick-prompt')?.value?.trim();
  if (!prompt) { showToast('Escreva um briefing antes de gerar'); return; }
  const agentIdx = parseInt(document.getElementById('quick-agent-select')?.value || '0', 10);
  const resultDiv = document.getElementById('quick-result');
  const resultText = document.getElementById('quick-result-text');
  resultDiv.style.display = 'block';
  resultText.style.color = 'var(--text-secondary)';
  resultText.textContent = '⚡ Gerando...';
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        agentIndex: agentIdx,
        history: [{ role: 'user', content: prompt }]
      })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data?.error || 'Erro ao gerar conteúdo.');
    resultText.textContent = data.reply || 'Sem resposta.';
  } catch (e) {
    resultText.style.color = 'var(--danger)';
    resultText.textContent = e.message || 'Erro ao gerar conteúdo.';
    if (typeof refreshBackendStatus === 'function') refreshBackendStatus(false);
  }
}

// ===== INIT =====
function initApp() {
  // Close modals on overlay click
  ['month-modal', 'brief-modal'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', function(e) {
      if (e.target === this) this.classList.remove('open');
    });
  });

  document.getElementById('current-month-label').textContent = '📅 ' + state.currentMonth;
  ['dash-month', 'cal-month', 'plan-month'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = state.currentMonth; });

  renderPlan();
  renderBlog();
  renderSharePoint();
  renderApprovals();
  updateDashboard();
  selectAgent(0);
  updateApiKeyStatus();
}

function updateApiKeyStatus() {
  if (typeof refreshBackendStatus === 'function') {
    refreshBackendStatus(false);
    return;
  }
  const badge = document.getElementById('api-status-badge');
  if (badge) {
    badge.textContent = '○ Verificando servidor…';
    badge.style.color = 'var(--warning)';
  }
}

document.addEventListener('DOMContentLoaded', initApp);

// expose globals for inline handlers
Object.assign(window, {
  state, navigate, renderPlan, renderBlog, renderSharePoint, renderApprovals,
  toggleWeek, updateStatus, updateSPLink, quickCheck, selectAgent, handleChatKey,
  approveItem, rejectItem, editItem, editBlogPost, closeBlogEditor, saveBlogPost, publishBlogPost,
  saveSP, showMonthModal, closeMonthModal, setMonth, showToast, exportChecklist,
  openBrief, closeBriefModal, renderReferences, updateApiKeyStatus, quickGenerate
});