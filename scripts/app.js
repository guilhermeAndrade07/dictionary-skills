'use strict';
const $ = (selector,root=document) => root.querySelector(selector);
const $$ = (selector,root=document) => [...root.querySelectorAll(selector)];
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const icon = name => `<iconify-icon icon="lucide:${escapeHTML(name)}" aria-hidden="true"></iconify-icon>`;
const normalize = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const categoryById = id => categories.find(category => category.id === id);
const categoryCount = id => skills.filter(skill => skill.cat === id).length;
const state = {category:'all',query:'',tab:'skills'};
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
let paused = false;
const motionOff = () => reducedMotion.matches || paused;
let revealObserver;
if ('IntersectionObserver' in window) {
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },{threshold:.06,rootMargin:'0px 0px 25px 0px'});
}
function observeReveals(root=document) {
  $$('.reveal',root).forEach(element => {
    if (!revealObserver || motionOff()) element.classList.add('visible');
    else revealObserver.observe(element);
  });
}
function renderCategories() {
  const all = [{id:'all',name:'Todas',icon:'layout-grid'},...categories];
  $('#category-chips').innerHTML = all.map(category => `<button class="chip" type="button" data-category="${category.id}" aria-pressed="${state.category === category.id}">${icon(category.icon)}${escapeHTML(category.name)}<span class="chip-count">${category.id === 'all' ? skills.length : categoryCount(category.id)}</span></button>`).join('');
  $('#category-select').innerHTML = all.map(category => `<option value="${category.id}">${escapeHTML(category.name)} (${category.id === 'all' ? skills.length : categoryCount(category.id)})</option>`).join('');
}
function cardHTML(item,type,index) {
  const category = type === 'skill' ? categoryById(item.cat) : {name:item.owner,icon:'plug'};
  const status = type === 'skill' && !item.verified ? `<span class="card-status">${icon(item.repo ? 'history' : 'circle-help')}${item.repo ? 'Fonte histórica' : 'Origem a confirmar'}</span>` : '';
  return `<button class="catalog-card reveal" type="button" data-detail="${escapeHTML(item.id)}" data-type="${type}" aria-label="Ver detalhes de ${escapeHTML(item.name)}" style="--delay:${Math.min(index % 3,2)*65}ms"><span class="card-head"><span class="category-pill">${icon(category.icon)}${escapeHTML(category.name)}</span>${icon('arrow-up-right').replace('<iconify-icon ','<iconify-icon class="card-arrow" ')}</span><span class="card-title">${escapeHTML(item.name)}</span><span class="card-tagline">${escapeHTML(item.tagline)}</span><span class="tags">${item.tags.map(tag => `<span class="tag">${escapeHTML(tag)}</span>`).join('')}</span>${status}</button>`;
}
function renderSkills() {
  const query = normalize(state.query.trim());
  const filtered = skills.filter(skill => (state.category === 'all' || skill.cat === state.category) && normalize([skill.id,skill.name,skill.tagline,skill.summary,...skill.tags].join(' ')).includes(query));
  $('#results-count').textContent = `${filtered.length} de ${skills.length} skills exibidas`;
  const target = $('#skills-grid');
  // Desconectar os cards antigos evita observar nós removidos a cada busca.
  if (revealObserver) $$('.reveal',target).forEach(card => revealObserver.unobserve(card));
  if (!filtered.length) {
    target.innerHTML = `<div class="empty-state">${icon('search-x')}<h3>Nenhuma skill por aqui.</h3><p>Tente outra palavra ou explore todas as categorias.</p><button class="btn btn-secondary" id="clear-filters" type="button">Limpar filtros ${icon('rotate-ccw')}</button></div>`;
    return;
  }
  target.innerHTML = categories.map(category => {
    const group = filtered.filter(skill => skill.cat === category.id);
    if (!group.length) return '';
    return `<section class="catalog-group" aria-labelledby="group-${category.id}"><div class="group-title">${icon(category.icon)}<h3 id="group-${category.id}">${escapeHTML(category.name)}</h3><span class="count">${group.length.toString().padStart(2,'0')}</span></div><div class="card-grid">${group.map((skill,index) => cardHTML(skill,'skill',index)).join('')}</div></section>`;
  }).join('');
  observeReveals(target);
}
function setCategory(id) {
  state.category = id;
  $$('#category-chips button').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.category === id)));
  $('#category-select').value = id;
  renderSkills();
}
function setTab(id,focus=false) {
  state.tab = id;
  ['skills','mcps'].forEach(tab => {
    const active = tab === id;
    $(`#tab-${tab}`).setAttribute('aria-selected',String(active));
    $(`#tab-${tab}`).tabIndex = active ? 0 : -1;
    $(`#panel-${tab}`).hidden = !active;
  });
  if (focus) $(`#tab-${id}`).focus();
  observeReveals($(`#panel-${id}`));
}
renderCategories();
const historicalCount = skills.filter(skill => !skill.verified && skill.repo).length;
const pendingCount = skills.filter(skill => !skill.repo).length;
const noticeParts = [`${skills.filter(skill => skill.verified).length} definições atuais`];
if (historicalCount) noticeParts.push(`${historicalCount} ${historicalCount === 1 ? 'registro histórico' : 'registros históricos'}`);
if (pendingCount) noticeParts.push(`${pendingCount} ${pendingCount === 1 ? 'origem' : 'origens'} a confirmar`);
$('#catalog-notice').textContent = `${noticeParts.length > 1 ? `${noticeParts.slice(0,-1).join(', ')} e ${noticeParts.at(-1)}` : noticeParts[0]}. Confira a disponibilidade e os requisitos nos detalhes.`;
renderSkills();
$('#skills-count').textContent = skills.length;
$('#mcps-count').textContent = mcps.length;
$('#mcps-grid').innerHTML = mcps.map((item,index) => cardHTML(item,'mcp',index)).join('');
$('#mcp-results').textContent = `${mcps.length} servidores MCP`;
const harnessContent = harnesses.map(name => `<span>${escapeHTML(name)}</span>`).join('');
$('#harness-track').innerHTML = `<div>${harnessContent}</div><div aria-hidden="true">${harnessContent}</div>`;
$('#category-chips').addEventListener('click',event => {
  const chip = event.target.closest('[data-category]');
  if (chip) setCategory(chip.dataset.category);
});
$('#category-select').addEventListener('change',event => setCategory(event.target.value));
$('#search').addEventListener('input',event => {state.query = event.target.value;renderSkills();});
$('#skills-grid').addEventListener('click',event => {
  if (event.target.closest('#clear-filters')) {
    state.query = '';$('#search').value = '';setCategory('all');$('#search').focus();
  }
});
$('.tab-list').addEventListener('click',event => {
  const tab = event.target.closest('[role="tab"]');
  if (tab) setTab(tab.id.replace('tab-',''));
});
$('.tab-list').addEventListener('keydown',event => {
  if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
  event.preventDefault();
  setTab(event.key === 'Home' ? 'skills' : event.key === 'End' ? 'mcps' : state.tab === 'skills' ? 'mcps' : 'skills',true);
});
document.addEventListener('keydown',event => {
  if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey || dialog.open) return;
  if (event.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName)) return;
  event.preventDefault();setTab('skills');$('#search').focus();
});
const dialog = $('#detail-dialog');
let returnHash = '#biblioteca';
let detailOpener = null;
let currentItem = null;
let modalSession = 0;
function renderCommands(item) {
  if (!item.install?.length) return '<p>Comando de instalação em breve</p>';
  return item.install.map((step,index) => `<div class="command-label">${item.install.length > 1 ? `${String(index+1).padStart(2,'0')} / ` : ''}${escapeHTML(step.label)}</div><div class="command-block"><code>${escapeHTML(step.cmd)}</code><button type="button" class="copy-btn" data-copy="${index}" aria-label="Copiar comando${item.install.length > 1 ? ` do passo ${index+1}` : ''}">${icon('copy')}<span>Copiar</span></button></div>`).join('');
}
function openDetail(item,type,updateHash=true,opener=null) {
  const wasOpen = dialog.open;
  modalSession++;
  $('#copy-announcer').textContent = '';
  if (!wasOpen) {
    detailOpener = opener || document.activeElement;
    if (!/^#(skill|mcp)=/.test(location.hash)) returnHash = location.hash || '#biblioteca';
  }
  currentItem = item;
  const category = type === 'skill' ? categoryById(item.cat) : {name:item.owner,icon:'plug'};
  $('#detail-pill').innerHTML = `${icon(category.icon)}${escapeHTML(category.name)}`;
  const source = type === 'skill' ? item.repo : item.link;
  const linkLabel = type === 'skill' ? 'Ver repositório de origem' : 'Ver documentação oficial';
  $('#modal-content').innerHTML = `<h2 id="detail-title">${escapeHTML(item.name)}</h2><p class="modal-tagline" id="detail-tagline">${escapeHTML(item.tagline)}</p>${Number.isFinite(item.installs) ? `<p class="modal-install-count">${item.installs.toLocaleString('pt-BR')} instalações no skills.sh</p>` : ''}<section class="modal-section"><h3>${type === 'skill' ? 'Sobre a skill' : 'Sobre o servidor'}</h3><p>${escapeHTML(item.summary)}</p></section><section class="modal-section"><h3>${type === 'skill' ? 'O que ela faz' : 'O que permite'}</h3><ul class="highlights">${item.highlights.map(text => `<li>${icon('check')}${escapeHTML(text)}</li>`).join('')}</ul></section><section class="modal-section"><h3>Instalação${type === 'mcp' ? ' / Claude Code' : ''}</h3>${renderCommands(item)}${item.note ? `<p class="modal-note">${escapeHTML(item.note)}</p>` : ''}${type === 'mcp' ? '<p class="modal-note">Os comandos podem mudar. Confira a documentação oficial antes de instalar.</p>' : '<p class="modal-note">Revise o código e as permissões antes de instalar. A compatibilidade e os requisitos variam por skill.</p>'}</section><section class="modal-section"><h3>Tags</h3><div class="tags">${item.tags.map(tag => `<span class="tag">${escapeHTML(tag)}</span>`).join('')}</div></section>${source ? `<a class="source-link" href="${escapeHTML(source)}" target="_blank" rel="noopener noreferrer">${linkLabel} ${icon('arrow-up-right')}<span class="sr-only">(abre em nova aba)</span></a>` : '<p class="modal-note">Repositório de origem a confirmar. Nenhum comando foi atribuído a esta skill.</p>'}`;
  if (!wasOpen) {dialog.showModal();document.body.classList.add('modal-open');}
  $('#modal-content').scrollTop = 0;
  $('#modal-close').focus({preventScroll:true});
  if (updateHash) history.pushState(null,'',`#${type}=${encodeURIComponent(item.id)}`);
}
function closeDetail() {if (dialog.open) dialog.close();}
$('#modal-close').addEventListener('click',closeDetail);
// Alguns navegadores incluem a interface do browser no ciclo nativo de Tab.
// O ciclo explícito mantém a navegação pelos controles do conteúdo modal.
dialog.addEventListener('keydown',event => {
  if (event.key !== 'Tab') return;
  const controls = $$('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]',dialog).filter(element => element.getClientRects().length > 0);
  const first = controls[0], last = controls[controls.length-1];
  if (!first) {event.preventDefault();return;}
  if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {event.preventDefault();last.focus();}
  else if (!event.shiftKey && document.activeElement === last) {event.preventDefault();first.focus();}
});
dialog.addEventListener('close',() => {
  if (dialog.open) return; // Um close enfileirado não pertence ao modal reaberto.
  modalSession++;
  document.body.classList.remove('modal-open');
  if (/^#(skill|mcp)=/.test(location.hash)) history.replaceState(null,'',returnHash);
  if (detailOpener?.isConnected) detailOpener.focus({preventScroll:true});
  currentItem = null;
});
let backdropPointer = false;
dialog.addEventListener('pointerdown',event => {backdropPointer = event.target === dialog && outsideDialog(event);});
dialog.addEventListener('click',event => {if (backdropPointer && event.target === dialog && outsideDialog(event)) closeDetail();backdropPointer = false;});
function outsideDialog(event) {const rect = dialog.getBoundingClientRect();return event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;}
document.addEventListener('click',event => {
  const card = event.target.closest('[data-detail]');
  if (!card) return;
  const type = card.dataset.type;
  const item = (type === 'skill' ? skills : mcps).find(item => item.id === card.dataset.detail);
  if (item) openDetail(item,type,true,card);
});
async function copyText(text,isCurrent) {
  if (!isCurrent()) return;
  try {
    if (navigator.clipboard && window.isSecureContext) {await navigator.clipboard.writeText(text);return;}
  } catch (_) { /* Tenta a cópia local se a permissão da API foi negada. */ }
  if (!isCurrent()) return;
  const field = document.createElement('textarea');field.value = text;field.setAttribute('aria-label','Comando para copiar');
  field.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0';
  // O campo deve ficar dentro do dialog, pois o restante do documento está inerte.
  try {
    dialog.append(field);field.focus();field.select();
    if (!document.execCommand('copy')) throw new Error('Cópia indisponível');
  } finally {field.remove();}
}
$('#modal-content').addEventListener('click',async event => {
  const button = event.target.closest('[data-copy]');
  if (!button || !currentItem) return;
  const command = currentItem.install[Number(button.dataset.copy)]?.cmd;
  if (!command) return;
  const session = modalSession;
  const isCurrent = () => dialog.open && modalSession === session && button.isConnected && dialog.contains(button);
  const stepLabel = currentItem.install.length > 1 ? ` do passo ${Number(button.dataset.copy)+1}` : '';
  button.disabled = true;
  $('#copy-announcer').textContent = '';
  try {
    await copyText(command,isCurrent);
    if (!isCurrent()) return;
    button.innerHTML = `${icon('check')}<span>Copiado ✓</span>`;
    button.setAttribute('aria-label',`Comando copiado${stepLabel}`);
    $('#copy-announcer').textContent = 'Comando copiado para a área de transferência.';
  } catch (_) {
    if (!isCurrent()) return;
    button.innerHTML = `${icon('copy')}<span>Tentar novamente</span>`;
    button.setAttribute('aria-label',`Falha ao copiar comando${stepLabel}. Tentar novamente`);
    $('#copy-announcer').textContent = 'Não foi possível copiar. Selecione o comando e copie manualmente.';
  } finally {if (isCurrent()) {button.disabled = false;button.focus({preventScroll:true});}}
});
function routeHash() {
  const match = location.hash.match(/^#(skill|mcp)=(.*)$/);
  if (!match) {closeDetail();return;}
  let id;try {id = decodeURIComponent(match[2]);} catch (_) {return;}
  const item = (match[1] === 'skill' ? skills : mcps).find(item => item.id === id);
  if (item) {setTab(match[1] === 'skill' ? 'skills' : 'mcps');openDetail(item,match[1],false);}
  else {closeDetail();$('#announcer').textContent = 'Este recurso não foi encontrado no catálogo.';}
}
window.addEventListener('hashchange',routeHash);
window.addEventListener('popstate',routeHash);
routeHash();
observeReveals();
// A seção corrente é determinada pela interseção sob o cabeçalho fixo.
if ('IntersectionObserver' in window) {
  let sectionObserver;
  const setupSectionObserver = () => {
    sectionObserver?.disconnect();
    const headerHeight = Math.ceil($('#header').getBoundingClientRect().height);
    sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        $('.ambient').dataset.scene = entry.target.id;
        $$('.nav [data-section]').forEach(link => {
          if (link.dataset.section === entry.target.id) link.setAttribute('aria-current','location');
          else link.removeAttribute('aria-current');
        });
      });
    },{rootMargin:`-${headerHeight}px 0px -55% 0px`,threshold:0});
    $$('main > section').forEach(section => sectionObserver.observe(section));
  };
  setupSectionObserver();
  let resizeTimer;window.addEventListener('resize',() => {clearTimeout(resizeTimer);resizeTimer = setTimeout(setupSectionObserver,150);});
}
const updateHeader = () => $('#header').classList.toggle('scrolled',window.scrollY > 16);
window.addEventListener('scroll',updateHeader,{passive:true});updateHeader();
document.getElementById('year').textContent = new Date().getFullYear();
// Todos os efeitos JavaScript compartilham um ciclo cancelável.
const canvas = $('#particles');
const ctx = canvas.getContext('2d');
const glow = $('#cursor-glow');
const pointer = {x:-1000,y:-1000,sx:-1000,sy:-1000};
const ambient = $('.ambient');
let particles = [], pulses = [], width = 0,height = 0,raf = 0,lastFrame = 0,lastPulse = 0;
let activeCard = null;
// Constelação: pontos em três profundidades e alguns nomes do próprio catálogo,
// que acendem quando o cursor passa perto. Sinais correm pelas ligações.
const labels = [...skills.map(skill => skill.name),...mcps.map(mcp => mcp.name)];
const pick = list => list[Math.floor(Math.random()*list.length)];
function resizeCanvas() {
  if (motionOff() || !ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1,1.5);
  width = innerWidth;height = innerHeight;canvas.width = width*dpr;canvas.height = height*dpr;
  ctx.setTransform(dpr,0,0,dpr,0,0);
  const count = Math.min(70,Math.max(20,Math.floor(width*height/21000)));
  const words = width < 700 ? 5 : Math.min(16,Math.floor(width/95));
  particles = Array.from({length:count+words},(_,index) => {
    const z = .35+Math.random()*.65;
    return {x:Math.random()*width,y:Math.random()*height,z,vx:(Math.random()-.5)*.23*z,vy:(Math.random()-.5)*.23*z,
      label:index < words ? pick(labels) : null,lit:0,rx:0,ry:0};
  });
  pulses = [];
}
window.addEventListener('resize',resizeCanvas,{passive:true});
window.addEventListener('pointermove',event => {
  if (motionOff() || !finePointer.matches) return;
  pointer.x = event.clientX;pointer.y = event.clientY;
  ambient.classList.add('has-pointer');
  const card = event.target.closest('.catalog-card');
  if (activeCard && activeCard !== card) activeCard.style.removeProperty('transform');
  activeCard = card;
  if (card) {
    const rect = card.getBoundingClientRect();const x = event.clientX-rect.left,y = event.clientY-rect.top;
    card.style.setProperty('--mx',`${x}px`);card.style.setProperty('--my',`${y}px`);
    card.style.transform = `perspective(850px) rotateX(${-(y/rect.height-.5)*5}deg) rotateY(${(x/rect.width-.5)*5}deg) translateY(-3px)`;
  }
},{passive:true});
document.addEventListener('pointerleave',() => {pointer.x = pointer.y = -1000;ambient.classList.remove('has-pointer');if (activeCard) activeCard.style.removeProperty('transform');activeCard = null;});
const wrap = (value,size,pad) => ((value+pad)%(size+pad*2)+size+pad*2)%(size+pad*2)-pad;
function frame(now) {
  if (motionOff() || document.hidden) {raf=0;return;}
  raf=requestAnimationFrame(frame);
  if (now-lastFrame < 32) return;
  const delta = Math.min((now-lastFrame)/16.67,3);lastFrame=now;
  if (!ctx) return;
  ctx.clearRect(0,0,width,height);
  const scroll = window.scrollY;
  ctx.font = '500 11px "JetBrains Mono", monospace';
  // Movimento e paralaxe: camadas mais próximas (z alto) andam mais com a rolagem.
  particles.forEach(p => {
    p.x += p.vx*delta;p.y += p.vy*delta;
    const pad = p.label ? 90 : 6;
    p.rx = wrap(p.x,width,pad);p.ry = wrap(p.y-scroll*p.z*.18,height,pad);
    const dx=p.rx-pointer.x,dy=p.ry-pointer.y,dist=Math.hypot(dx,dy);
    if (!p.label && dist<110 && dist>0) {p.x+=dx/dist*.6*delta;p.y+=dy/dist*.6*delta;}
    p.lit += ((dist<170 ? 1-dist/170 : 0)-p.lit)*.12*delta;
  });
  // Ligações entre vizinhos; a mais próxima do cursor também se liga a ele.
  const links = [];
  for (let i=0;i<particles.length;i++) {
    const a = particles[i];
    for (let j=i+1;j<particles.length;j++) {
      const b=particles[j],distance=Math.hypot(b.rx-a.rx,b.ry-a.ry),range=(a.label||b.label)?150:120;
      if (distance<range) {
        const glow = Math.max(a.lit,b.lit);
        ctx.beginPath();ctx.moveTo(a.rx,a.ry);ctx.lineTo(b.rx,b.ry);
        ctx.strokeStyle=`rgba(61,255,138,${(1-distance/range)*(.1+glow*.35)*Math.min(a.z,b.z)})`;ctx.lineWidth=.6;ctx.stroke();
        links.push([a,b]);
      }
    }
    if (a.lit>.25) {
      ctx.beginPath();ctx.moveTo(a.rx,a.ry);ctx.lineTo(pointer.x,pointer.y);
      ctx.strokeStyle=`rgba(141,255,187,${(a.lit-.25)*.35})`;ctx.lineWidth=.5;ctx.stroke();
    }
  }
  // Sinais: pulsos de luz que percorrem uma ligação de ponta a ponta.
  if (now-lastPulse > 650 && links.length && pulses.length < 6) {
    const [a,b] = pick(links);pulses.push({a,b,t:0});lastPulse=now;
  }
  pulses = pulses.filter(pulse => {
    pulse.t += .022*delta;
    if (pulse.t>=1) return false;
    const x=pulse.a.rx+(pulse.b.rx-pulse.a.rx)*pulse.t,y=pulse.a.ry+(pulse.b.ry-pulse.a.ry)*pulse.t,fade=Math.sin(pulse.t*Math.PI);
    ctx.beginPath();ctx.arc(x,y,5,0,Math.PI*2);ctx.fillStyle=`rgba(61,255,138,${.12*fade})`;ctx.fill();
    ctx.beginPath();ctx.arc(x,y,1.6,0,Math.PI*2);ctx.fillStyle=`rgba(200,255,220,${.9*fade})`;ctx.fill();
    return true;
  });
  // Pontos e palavras.
  particles.forEach(p => {
    const alpha = (.18+p.z*.3)+p.lit*.5;
    ctx.beginPath();ctx.arc(p.rx,p.ry,(p.label?1.8:.6+p.z*.9)+p.lit*1.2,0,Math.PI*2);
    ctx.fillStyle=`rgba(61,255,138,${Math.min(alpha,1)})`;ctx.fill();
    if (p.label) {
      ctx.fillStyle=`rgba(141,255,187,${.05+p.z*.07+p.lit*.7})`;
      ctx.fillText(`${p.lit>.35?'› ':''}${p.label}`,p.rx+8,p.ry+4);
    }
  });
  if (finePointer.matches && pointer.x>-500) {
    pointer.sx+=(pointer.x-pointer.sx)*.08;pointer.sy+=(pointer.y-pointer.sy)*.08;
    glow.style.transform=`translate(${pointer.sx-230}px,${pointer.sy-230}px)`;glow.style.opacity='1';
    ambient.style.setProperty('--gx',`${pointer.sx}px`);ambient.style.setProperty('--gy',`${pointer.sy}px`);
  }
}
const timers = new Set();
function later(fn,delay) {const id=setTimeout(() => {timers.delete(id);if (!motionOff() && !document.hidden) fn();},delay);timers.add(id);}
const terminalText = '$ npx skills add https://github.com/anthropics/skills --skill frontend-design\n\n› Selecione o agente no instalador.\n› Revise as instruções antes de usar.';
const words = ['pesquisa','design','código','automação'];
let wordIndex=0,wordLength=0,deleting=false,terminalPosition=0;
function typeWord() {
  const word=words[wordIndex];
  wordLength += deleting ? -1 : 1;
  $('#typed-word').textContent=word.slice(0,wordLength);
  if (!deleting && wordLength===word.length) {deleting=true;later(typeWord,2000);return;}
  if (deleting && wordLength===0) {deleting=false;wordIndex=(wordIndex+1)%words.length;later(typeWord,280);return;}
  later(typeWord,deleting?65:130);
}
function typeTerminal() {
  terminalPosition++;
  $('#terminal-code').textContent=terminalText.slice(0,terminalPosition);
  if (terminalPosition<terminalText.length) later(typeTerminal,24);
}
let counterStart=0,counterRaf=0;
function countFrame(now) {
  if (!counterStart) counterStart=now;
  const progress=Math.min((now-counterStart)/1300,1),ease=1-Math.pow(1-progress,3);
  $$('[data-counter]').forEach(el => {el.textContent=Math.round(Number(el.dataset.counter)*ease);});
  if (progress<1 && !motionOff() && !document.hidden) counterRaf=requestAnimationFrame(countFrame);
}
function stopMotion() {
  cancelAnimationFrame(raf);raf=0;cancelAnimationFrame(counterRaf);
  timers.forEach(clearTimeout);timers.clear();
  if (ctx) ctx.clearRect(0,0,canvas.width,canvas.height);
  if (activeCard) activeCard.style.removeProperty('transform');activeCard=null;
  $('#typed-word').textContent='pesquisa';$('#terminal-code').textContent=terminalText;
  $$('[data-counter]').forEach(el => {el.textContent=el.dataset.counter;});
}
function startMotion() {
  stopMotion();
  canvas.hidden=motionOff();
  if (motionOff() || document.hidden) {observeReveals();return;}
  resizeCanvas();lastFrame=0;raf=requestAnimationFrame(frame);
  wordIndex=0;wordLength=0;deleting=false;terminalPosition=0;
  $('#typed-word').textContent='';$('#terminal-code').textContent='';
  later(typeWord,300);later(typeTerminal,550);
  counterStart=0;counterRaf=requestAnimationFrame(countFrame);
}
$('#motion-toggle').addEventListener('click',() => {
  paused=!paused;document.documentElement.classList.toggle('motion-paused',paused);
  $('#motion-toggle').setAttribute('aria-pressed',String(paused));
  $('#motion-toggle').setAttribute('aria-label',paused?'Retomar animações':'Pausar animações');
  $('#motion-toggle').innerHTML=`${icon(paused?'play':'pause')}<span>${paused?'Retomar animações':'Pausar animações'}</span>`;
  startMotion();
});
reducedMotion.addEventListener('change',() => {$('#motion-toggle').hidden=reducedMotion.matches;startMotion();});
document.addEventListener('visibilitychange',() => document.hidden?stopMotion():startMotion());
$('#motion-toggle').hidden=reducedMotion.matches;
startMotion();
