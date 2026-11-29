(function () {
  'use strict';
  const data = window.NEURIPS_DATA;
  const core = window.NeuripsCore;
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const categories = { sciml: 'SciML', gmsci: 'Generative Models for Science', qml: 'Quantum ML', robotics: 'Robotics · VLA', lab: 'Our lab' };
  const dates = Array.from({ length: 7 }, (_, i) => `2026-12-${String(i + 6).padStart(2, '0')}`);
  const weekdays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const key = 'mlsc-neurips2026-v1';
  let storageOK = true;
  function readState() {
    try { return JSON.parse(localStorage.getItem(key) || '{}') || {}; }
    catch (_) { storageOK = false; return {}; }
  }
  const stored = readState();
  const allPapers = [...data.papers, ...(data.highlights || []).filter(h => !data.papers.some(p => p.id === h.id))];
  const paperIds = new Set(allPapers.map(p => p.id));
  const state = {
    category: 'sciml', view: 'recommended', query: '', city: 'all', day: '2026-12-08',
    saved: new Set((Array.isArray(stored.saved) ? stored.saved : []).filter(id => paperIds.has(id))),
    removed: new Set((Array.isArray(stored.removed) ? stored.removed : []).filter(id => data.events.some(e => e.id === id && !e.pinned))),
    added: (Array.isArray(stored.added) ? stored.added : []).filter(id => paperIds.has(id)),
    times: stored.times && typeof stored.times === 'object' ? stored.times : {}
  };
  function persist() {
    try { localStorage.setItem(key, JSON.stringify({ saved: [...state.saved], removed: [...state.removed], added: state.added, times: state.times })); }
    catch (_) { storageOK = false; }
    if (!storageOK) toast('브라우저 저장이 제한되어 현재 화면에서만 유지됩니다.');
  }
  function node(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }
  function link(label, url, className) {
    const el = node('a', className, label);
    try { const u = new URL(url); el.href = u.protocol === 'https:' ? u.href : '#'; } catch (_) { el.href = '#'; }
    el.target = '_blank'; el.rel = 'noopener noreferrer'; return el;
  }
  function button(label, className, action) {
    const el = node('button', className, label); el.type = 'button'; el.addEventListener('click', action); return el;
  }
  let toastTimer;
  function toast(message) {
    $('#toast').textContent = message; $('#toast').style.display = 'block';
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { $('#toast').style.display = 'none'; }, 3200);
  }
  function syncButtons(attribute, value) {
    $$(`[${attribute}]`).forEach(el => { const active = el.getAttribute(attribute) === value; el.classList.toggle('active', active); el.setAttribute('aria-pressed', String(active)); });
  }
  function dateLabel(date) { return `${Number(date.slice(5,7))}/${Number(date.slice(8,10))}`; }
  function getEvents() {
    const events = data.events.filter(e => !state.removed.has(e.id));
    for (const id of state.added) {
      const p = allPapers.find(p => p.id === id);
      if (!p || events.some(e => e.paperId === id)) continue;
      const e = core.paperEvent(p);
      if (!e) continue;
      const times = state.times[id];
      if (e.editable && times && validWindow(e, times.start, times.end)) { e.start = times.start; e.end = times.end; }
      events.push(e);
    }
    return events;
  }
  function validWindow(e, start, end) {
    const pattern = /^([01]\d|2[0-3]):[0-5]\d$/;
    return pattern.test(start) && pattern.test(end) && core.minute(start) >= core.minute(e.officialStart) && core.minute(end) <= core.minute(e.officialEnd) && core.minute(end) - core.minute(start) >= 15;
  }
  function renderPapers() {
    const grid = $('#papers-grid'); grid.replaceChildren();
    syncButtons('data-category',state.category); syncButtons('data-view',state.view);
    $('#saved-count').textContent = state.saved.size;
    $('[data-view="recommended"]').textContent = state.category === 'robotics' ? '추가 추천' : '추천 10선';
    let list = state.view === 'recommended' ? data.papers : allPapers;
    list = list.filter(p => p.category === state.category);
    if (state.view === 'highlights') list = list.filter(p => ['Oral','Spotlight'].includes(p.tier));
    if (state.view === 'saved') list = list.filter(p => state.saved.has(p.id));
    if (state.city !== 'all') list = list.filter(p => p.city === state.city);
    if (state.query) list = list.filter(p => [p.title,p.reason,p.subtopic,...(p.tags || [])].join(' ').toLowerCase().includes(state.query));
    const notes = data.notes[state.category];
    $('#category-note').textContent = (state.view === 'highlights' && state.category === 'qml' ? data.qmlHighlightNote : notes) + ` · ${list.length}편 표시`;
    if (!list.length) { grid.append(node('p','empty',state.view === 'highlights' && state.category === 'qml' ? '이번 조사에서 Oral·Spotlight 선정을 확인한 QML 논문은 없습니다. 추천 10선에서 포스터와 인접 분야를 살펴보세요.' : '조건에 맞는 논문이 없습니다. 분야나 필터를 바꿔보세요.')); return; }
    list.forEach(p => {
      const card = node('article','paper-card');
      const top = node('div','paper-top'); const label = node('div');
      const rank = data.papers.filter(x => x.category === p.category).findIndex(x => x.id === p.id);
      label.append(node('span','paper-rank',rank >= 0 ? String(rank + 1).padStart(2,'0') : '+'));
      label.append(link(p.tier === 'Spotlight' ? '★ Spotlight' : p.tier,p.tierSource || p.sourceUrl,`badge ${p.tier.toLowerCase()}`));
      const save = button(state.saved.has(p.id) ? '★' : '☆',`bookmark${state.saved.has(p.id) ? ' saved' : ''}`,() => {
        state.saved.has(p.id) ? state.saved.delete(p.id) : state.saved.add(p.id); persist(); renderPapers();
      });
      save.setAttribute('aria-label',`${p.title} 관심 논문 ${state.saved.has(p.id) ? '해제' : '저장'}`); save.setAttribute('aria-pressed',String(state.saved.has(p.id)));
      top.append(label,save); card.append(top,node('h3','',p.title),node('p','paper-reason',p.reason));
      const meta = node('div','paper-meta');
      if (p.subtopic) meta.append(node('div','',p.subtopic));
      if (p.city === 'Sydney') {
        const slot = p.oral || p;
        const kind = p.oral || p.sessionType === 'Oral' ? 'Oral' : 'Poster';
        meta.append(node('div','',`${p.city} · ${dateLabel(slot.date)} ${slot.start}–${slot.end} AEDT · ${kind}`));
        meta.append(node('div','',`${slot.room || p.room}${kind === 'Poster' && p.board ? ' · #' + p.board : ''}`));
        if (p.oral) meta.append(node('div','',`Poster ${dateLabel(p.date)} ${p.start}–${p.end} · #${p.board}`));
        if (p.poster) meta.append(node('div','',`Poster ${dateLabel(p.poster.date)} ${p.poster.start}–${p.poster.end} · #${p.poster.board}`));
      } else meta.append(node('div','',`${p.city} 발표 · 논문 읽기 추천`));
      if (p.note) meta.append(node('div','paper-note',p.note));
      card.append(meta);
      const links = node('div','paper-links'); links.append(link(p.linkLabel || '논문·자료 ↗',p.url),link('공식 일정 ↗',p.sourceUrl));
      if (p.city === 'Sydney') {
        const existing = getEvents().find(e => e.paperId === p.id);
        links.append(button(existing ? '일정 보기 ↗' : '+ 일정에 추가','',() => {
          const current = getEvents().find(e => e.paperId === p.id);
          if (current) { openEvent(current); return; }
          state.added.push(p.id); persist(); renderCalendar(); renderPapers(); openEvent(getEvents().find(e => e.paperId === p.id));
        }));
      }
      card.append(links); grid.append(card);
    });
  }
  function renderLab() {
    for (const p of data.lab) {
      const card = node('article','lab-card'); const content = node('div');
      card.append(node('div','lab-initial',p.name.slice(0,1)));
      content.append(node('h3','',`${p.name} · ${p.author}`),node('p','',p.title),node('p','lab-time',`${dateLabel(p.date)} ${p.weekday} · ${p.start}–${p.end} AEDT`),node('p','',`${p.room} · #${p.board}`),link('공식 포스터 ↗',p.url));
      card.append(content); $('#lab-cards').append(card);
    }
  }
  function renderCalendar() {
    const calendar = $('#calendar'); calendar.replaceChildren(); $('#day-tabs').replaceChildren();
    const timeColumn = node('div','time-column'); timeColumn.append(node('div','day-head','AEDT'));
    const times = node('div','time-labels');
    for (let h=8;h<20;h++) times.append(node('div','time-label',`${String(h).padStart(2,'0')}:00`));
    timeColumn.append(times); calendar.append(timeColumn);
    const events = getEvents(); let conflicts = 0;
    dates.forEach((date,index) => {
      const day = node('div',`day-column${state.day === date ? ' selected' : ''}`); day.dataset.date = date;
      const header = node('div','day-head',weekdays[index]); header.append(node('strong','',`DEC ${Number(date.slice(8))}`));
      const body = node('div','day-body');
      const laidOut = core.layoutEvents(events.filter(e => e.date === date));
      conflicts += laidOut.filter(e => e.lanes > 1).length;
      laidOut.forEach(e => {
        const duration = core.minute(e.end) - core.minute(e.start);
        const block = button('',`event ${e.category}${duration <= 20 ? ' short' : ''}`,() => openEvent(e));
        block.style.top = `${(core.minute(e.start) - 480) * 1.2}px`;
        block.style.height = `${Math.max(16,duration * 1.2 - 2)}px`;
        block.style.left = `calc(${e.lane * 100/e.lanes}% + 3px)`;
        block.style.width = `calc(${100/e.lanes}% - 6px)`;
        block.title = `${e.start}–${e.end} · ${e.title}`; block.setAttribute('aria-label',`${dateLabel(e.date)} ${e.start}–${e.end} ${e.title}`);
        block.append(node('small','',`${e.start}–${e.end}`),node('strong','',e.shortTitle || e.title));
        body.append(block);
      });
      day.append(header,body); calendar.append(day);
      const tab = button(`${Number(date.slice(8))} ${['일','월','화','수','목','금','토'][index]}`,state.day === date ? 'active' : '',() => { state.day = date; renderCalendar(); });
      tab.setAttribute('aria-pressed',String(state.day === date)); $('#day-tabs').append(tab);
    });
    const agenda = $('#agenda'); agenda.replaceChildren();
    agenda.append(node('h3','',`${dateLabel(state.day)} · 일정 상세`));
    const selectedEvents = events.filter(e => e.date === state.day).sort((a,b) => a.start.localeCompare(b.start));
    if (!selectedEvents.length) agenda.append(node('p','muted','선택한 날짜에 등록된 발표가 없습니다.'));
    for (const event of selectedEvents) {
      const row = button('','agenda-event',() => openEvent(event));
      row.append(node('span','agenda-time',`${event.start}–${event.end}`),node('span','agenda-title',event.title),node('span','agenda-room',event.room));
      agenda.append(row);
    }
    $('#conflicts').textContent = conflicts ? `겹치는 시간이 있는 일정 ${conflicts}개를 나란히 표시했습니다. 추가한 개별 포스터의 방문 시간은 상세 창에서 조절할 수 있습니다.` : '';
  }
  function openEvent(e) {
    if (!e) return;
    if (state.day !== e.date) { state.day = e.date; renderCalendar(); }
    const detail = $('#event-detail'); detail.replaceChildren();
    detail.append(node('div','detail-kind',`${categories[e.category]} · ${dateLabel(e.date)} · AEDT`),node('h3','',e.title),node('p','',`참석 시간 ${e.start}–${e.end}\n공식 세션 ${e.officialStart || e.start}–${e.officialEnd || e.end}\n${[e.room,e.board && '#' + e.board].filter(Boolean).join(' · ')}`));
    if (e.description) detail.append(node('p','',e.description));
    const links = node('div','dialog-buttons'); links.append(link('일정 출처 ↗',e.url));
    if (e.paperUrl) links.append(link('논문·자료 ↗',e.paperUrl)); detail.append(links);
    if (e.editable) {
      const form = node('form','time-form');
      const startLabel = node('label','','방문 시작'); const endLabel = node('label','','방문 종료');
      const start = node('input'); const end = node('input');
      [start,end].forEach(input => { input.type='time'; input.required=true; input.min=e.officialStart; input.max=e.officialEnd; });
      start.value=e.start; end.value=e.end; startLabel.append(start); endLabel.append(end);
      const submit = node('button','outline','시간 변경'); submit.type='submit';
      const error = node('p','form-error'); error.setAttribute('role','alert');
      form.append(startLabel,endLabel,submit,error);
      form.addEventListener('submit',event => {
        event.preventDefault();
        if (!validWindow(e,start.value,end.value)) { error.textContent=`공식 세션 ${e.officialStart}–${e.officialEnd} 안에서 15분 이상으로 시작·종료 시간을 정해주세요.`; return; }
        state.times[e.paperId]={start:start.value,end:end.value}; persist(); renderCalendar(); $('#event-dialog').close(); toast('방문 시간을 변경했습니다.');
      }); detail.append(form);
    }
    if (!e.pinned) detail.append(button('내 일정에서 제외','outline remove-event',() => {
      if (e.id.startsWith('paper-')) { state.added=state.added.filter(id => id!==e.paperId); delete state.times[e.paperId]; }
      else state.removed.add(e.id);
      persist(); renderCalendar(); renderPapers(); $('#event-dialog').close();
    }));
    if (!$('#event-dialog').open) $('#event-dialog').showModal();
  }
  $$('[data-category]').forEach(el => el.addEventListener('click',() => { state.category=el.dataset.category; renderPapers(); }));
  $$('[data-topic]').forEach(el => el.addEventListener('click',() => { state.category=el.dataset.topic; state.view='recommended'; renderPapers(); }));
  $$('[data-view]').forEach(el => el.addEventListener('click',() => { state.view=el.dataset.view; renderPapers(); }));
  $('#search').addEventListener('input',e => { state.query=e.target.value.trim().toLowerCase(); renderPapers(); });
  $('#city-filter').addEventListener('change',e => { state.city=e.target.value; renderPapers(); });
  $('.dialog-close').addEventListener('click',() => $('#event-dialog').close());
  $('#event-dialog').addEventListener('click',e => { if (e.target === $('#event-dialog')) { const r=e.target.getBoundingClientRect(); if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) e.target.close(); } });
  $('#reset-schedule').addEventListener('click',() => { state.added=[]; state.removed.clear(); state.times={}; persist(); renderCalendar(); renderPapers(); toast('추천 일정으로 복원했습니다. 관심 논문은 유지됩니다.'); });
  $('#export-ics').addEventListener('click',() => {
    const url=URL.createObjectURL(new Blob([core.makeICS(getEvents())],{type:'text/calendar;charset=utf-8'}));
    const a=document.createElement('a'); a.href=url; a.download='MLSC-NeurIPS2026-Sydney.ics'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url),1000); toast('현재 일정을 캘린더 파일로 저장했습니다.');
  });
  $$('[data-map]').forEach(el => el.addEventListener('click',() => {
    syncButtons('data-map',el.dataset.map); $('#map-frame').src=`https://maps.google.com/maps?q=${encodeURIComponent(el.dataset.map)}&z=15&output=embed`; $('#map-frame').title=`${el.textContent} 구글 지도`;
  }));
  $('#updated').textContent=`확인 ${data.updatedAt}`;
  renderLab(); renderPapers(); renderCalendar();
})();
