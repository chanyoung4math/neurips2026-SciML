(function () {
  'use strict';
  const data = window.NEURIPS_DATA;
  const core = window.NeuripsCore;
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const categories = { sciml: 'SciML', gmsci: 'Generative Models for Science', qml: 'Quantum ML', robotics: 'Robotics · VLA', lab: 'Our lab', agents: 'Agents · Systems', rest: '휴식', meal: '식사', study: '공부', logistics: '등록', social: '관심 행사' };
  const dates = Array.from({ length: 7 }, (_, i) => `2026-12-${String(i + 6).padStart(2, '0')}`);
  const weekdays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const key = 'mlsc-neurips2026-v1';
  let storageOK = true;
  function readState() {
    try { return JSON.parse(localStorage.getItem(key) || '{}') || {}; }
    catch (_) { storageOK = false; return {}; }
  }
  const stored = readState();
  const currentPapers = [...data.papers, ...(data.highlights || []).filter(h => !data.papers.some(p => p.id === h.id))];
  const allPapers = [...currentPapers, ...(data.archivedPapers || []).filter(p => !currentPapers.some(c => c.id === p.id))];
  const paperIds = new Set(allPapers.map(p => p.id));
  const state = {
    category: 'sciml', view: 'recommended', query: '', city: 'all', day: '2026-12-06',
    saved: new Set((Array.isArray(stored.saved) ? stored.saved : []).filter(id => paperIds.has(id))),
    removed: new Set((Array.isArray(stored.removed) ? stored.removed : []).filter(id => data.events.some(e => e.id === id && !e.pinned))),
    added: (Array.isArray(stored.added) ? stored.added : []).filter(id => paperIds.has(id)),
    times: stored.times && typeof stored.times === 'object' ? stored.times : {}
  };
  function persist() {
    try { localStorage.setItem(key, JSON.stringify({ saved: [...state.saved], removed: [...state.removed], added: state.added, times: state.times })); }
    catch (_) { storageOK = false; }
    if (!storageOK) toast('Browser storage is unavailable. Changes will last for this visit only.');
  }
  function node(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }
  function bilingual(en, ko, className) {
    const content = node('div', className || 'bilingual-copy');
    for (const [language, text] of [['en', en], ['ko', ko]]) {
      if (!text) continue;
      const line = node('p', `bilingual-line ${language}`); line.lang = language;
      line.append(node('span', 'language-label', language === 'en' ? 'EN' : 'KO'), node('span', 'language-text', text));
      content.append(line);
    }
    return content;
  }
  const eventTitle = event => event.titleEn || event.title;
  const displayEventTitle = event => eventTitle(event) + (event.posterSelection?.status==='pending' || event.reviewStatus==='pending' ? ' (확정 필요)' : '');
  function speakerText(event) {
    return (event.speakers || []).map(s=>`${s.name} · ${s.affiliation || '(소속?)'}${s.affiliationNote ? ' · '+s.affiliationNote : ''}`).join(' / ');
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
  function dateLabel(date) { return new Date(`${date}T12:00:00+11:00`).toLocaleDateString('en-GB', { month: 'short', day: 'numeric', timeZone: 'Australia/Sydney' }); }
  function getEvents() {
    const events = data.events.filter(e => !state.removed.has(e.id));
    for (const id of state.added) {
      const p = allPapers.find(p => p.id === id);
      if (!p || events.some(e => e.paperId === id)) continue;
      const e = core.paperEvent(p);
      if (!e || e.kind === 'Poster') continue;
      const times = state.times[id];
      if (e.editable && times && validWindow(e, times.start, times.end)) { e.start = times.start; e.end = times.end; }
      events.push(e);
    }
    return core.fillRestGaps(events, dates);
  }
  function validWindow(e, start, end) {
    const pattern = /^([01]\d|2[0-3]):[0-5]\d$/;
    return pattern.test(start) && pattern.test(end) && core.minute(start) >= core.minute(e.officialStart) && core.minute(end) <= core.minute(e.officialEnd) && core.minute(end) - core.minute(start) >= 15;
  }
  function renderPapers() {
    const grid = $('#papers-grid'); grid.replaceChildren();
    syncButtons('data-category',state.category); syncButtons('data-view',state.view);
    $('#saved-count').textContent = state.saved.size;
    $('[data-view="recommended"]').textContent = `Candidates (${data.papers.filter(p => p.category === state.category).length})`;
    let list = state.view === 'recommended' ? data.papers : state.view === 'saved' ? allPapers : currentPapers;
    list = list.filter(p => p.category === state.category);
    if (state.view === 'highlights') list = list.filter(p => ['Oral','Spotlight'].includes(p.tier));
    if (state.view === 'saved') list = list.filter(p => state.saved.has(p.id));
    if (state.city !== 'all') list = list.filter(p => p.city === state.city);
    if (state.query) list = list.filter(p => [p.title,p.reasonEn,p.reason,p.subtopic,...(p.tags || [])].join(' ').toLowerCase().includes(state.query));
    list.sort(core.comparePosterBoards);
    const isQmlHighlights = state.view === 'highlights' && state.category === 'qml';
    const noteEn = isQmlHighlights ? data.qmlHighlightNoteEn : data.notesEn?.[state.category];
    const noteKo = isQmlHighlights ? data.qmlHighlightNote : data.notes[state.category];
    $('#category-note').replaceChildren(bilingual(noteEn, noteKo, 'category-description'), node('span', 'result-count', `${list.length} papers shown`));
    if (!list.length) {
      grid.append(node('p','empty',isQmlHighlights ? 'No QML Oral or Spotlight designations were verified in this selection. Browse the candidates for posters and related research.' : 'No papers match these filters. Try another category or search.'));
      return;
    }
    list.forEach(p => {
      const card = node('article','paper-card');
      const top = node('div','paper-top'); const label = node('div');
      label.append(node('span','paper-rank',p.poster?.board || p.board || '—'));
      label.append(link(p.tier === 'Spotlight' ? '★ Spotlight' : p.tier,p.tierSource || p.sourceUrl,`badge ${p.tier.toLowerCase()}`));
      const save = button(state.saved.has(p.id) ? '★' : '☆',`bookmark${state.saved.has(p.id) ? ' saved' : ''}`,() => {
        state.saved.has(p.id) ? state.saved.delete(p.id) : state.saved.add(p.id); persist(); renderPapers(); renderCalendar();
      });
      save.setAttribute('aria-label',`${state.saved.has(p.id) ? 'Unsave' : 'Save'} ${p.title}`); save.setAttribute('aria-pressed',String(state.saved.has(p.id)));
      const heading = node('h3');
      if (p.posterUrl) {
        const posterLink = link(p.title,p.posterUrl,'paper-title-link');
        posterLink.setAttribute('aria-label',`${p.title} — official NeurIPS poster`);
        heading.append(posterLink);
      } else heading.textContent = p.title;
      top.append(label,save); card.append(top,heading,bilingual(p.reasonEn,p.reason,'paper-reasons'));
      const meta = node('div','paper-meta');
      if (p.subtopic) meta.append(node('div','',p.subtopic));
      if (p.city === 'Sydney') {
        const slot = p.oral || p;
        const kind = p.oral || p.sessionType === 'Oral' ? 'Oral' : 'Poster';
        meta.append(node('div','',`${p.city} · ${dateLabel(slot.date)} ${slot.start}–${slot.end} AEDT · ${kind}`));
        meta.append(node('div','',`${slot.room || p.room}${kind === 'Poster' && p.board ? ' · #' + p.board : ''}`));
        if (p.oral) meta.append(node('div','',`Poster ${dateLabel(p.date)} ${p.start}–${p.end} · #${p.board}`));
        if (p.poster) meta.append(node('div','',`Poster ${dateLabel(p.poster.date)} ${p.poster.start}–${p.poster.end} · #${p.poster.board}`));
      } else meta.append(node('div','',`${p.city} presentation · Reading recommendation`));
      if (p.note || p.noteEn) meta.append(bilingual(p.noteEn,p.note,'paper-note'));
      card.append(meta);
      const links = node('div','paper-links'); links.append(link(p.linkLabel || 'Paper & resources ↗',p.url),link('Official schedule ↗',p.sourceUrl));
      if (p.projectUrl) links.append(link('NVQLS Website ↗',p.projectUrl,'project-link'));
      if (p.city === 'Sydney' && (p.poster || p.sessionType !== 'Oral')) {
        links.append(button('날짜별 포스터 목록 ↗','',() => {
          state.saved.add(p.id); state.day=(p.poster || p).date;
          persist(); renderCalendar(); renderPapers();
          $('#agenda').scrollIntoView({block:'start'});
        }));
      }
      if (p.city === 'Sydney' && (p.oral || p.sessionType === 'Oral')) {
        const existing = getEvents().find(e => e.paperId === p.id);
        links.append(button(existing ? 'View in schedule ↗' : '+ Add to schedule','',() => {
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
      content.append(node('h3','',`${p.author} · ${p.name}`),node('p','lab-paper-title',p.title),node('p','lab-time',`${dateLabel(p.date)} · ${p.weekdayEn || new Date(`${p.date}T12:00:00+11:00`).toLocaleDateString('en-US',{weekday:'short',timeZone:'Australia/Sydney'})} · ${p.start}–${p.end} AEDT`),node('p','',`${p.room} · #${p.board}`));
      const links = node('div','lab-links'); links.append(link('Official poster ↗',p.url));
      if (p.projectUrl) links.append(link('NVQLS Website ↗',p.projectUrl,'project-link'));
      content.append(links);
      card.append(content); $('#lab-cards').append(card);
    }
  }
  function renderCalendar() {
    const calendar = $('#calendar'); calendar.replaceChildren(); $('#day-tabs').replaceChildren();
    const timeColumn = node('div','time-column'); timeColumn.append(node('div','day-head','AEDT'));
    const events = getEvents(); const scale = core.timeScale(events);
    const times = node('div','time-labels'); times.style.height = `${scale.height}px`;
    for (let h=8;h<=23;h++) {
      const label = node('div','time-label',`${String(h).padStart(2,'0')}:00`);
      label.dataset.minute=String(h*60); label.style.top = `${scale.position(h*60)}px`; times.append(label);
    }
    timeColumn.append(times); calendar.append(timeColumn);
    let conflicts = 0;
    dates.forEach((date,index) => {
      const day = node('div',`day-column${state.day === date ? ' selected' : ''}`); day.dataset.date = date;
      const header = button(weekdays[index],'day-head',() => {state.day=date; renderCalendar();}); header.setAttribute('aria-label',`Select ${dateLabel(date)}`); header.append(node('strong','',`DEC ${Number(date.slice(8))}`));
      const body = node('div','day-body'); body.style.height = `${scale.height}px`;
      for(let h=8;h<=23;h++) {const line=node('div','hour-line');line.dataset.minute=String(h*60);line.style.top=`${scale.position(h*60)}px`;body.append(line);}
      const laidOut = core.layoutEvents(events.filter(e => e.date === date));
      conflicts += laidOut.filter(e => e.lanes > 1).length;
      laidOut.forEach(e => {
        const duration = core.minute(e.end) - core.minute(e.start);
        const block = button('',`event ${e.category}${e.tentative ? ' tentative' : ''}${duration <= 20 ? ' short' : ''}`,() => openEvent(e));
        block.dataset.start=String(core.minute(e.start)); block.dataset.end=String(core.minute(e.end));
        block.style.top = `${scale.position(core.minute(e.start))}px`;
        block.style.height = `${scale.position(core.minute(e.end)) - scale.position(core.minute(e.start)) - 3}px`;
        block.style.left = `calc(${e.lane * 100/e.lanes}% + 3px)`;
        block.style.width = `calc(${100/e.lanes}% - 6px)`;
        block.title = `${e.start}–${e.end} · ${eventTitle(e)}`; block.setAttribute('aria-label',`${dateLabel(e.date)} ${e.start}–${e.end} ${eventTitle(e)}`);
        block.append(node('strong','',core.calendarLabel(e)));
        body.append(block);
      });
      day.append(header,body); calendar.append(day);
      const tab = button(`${weekdays[index]} ${Number(date.slice(8))}`,state.day === date ? 'active' : '',() => { state.day = date; renderCalendar(); });
      tab.setAttribute('aria-pressed',String(state.day === date)); $('#day-tabs').append(tab);
    });
    const agenda = $('#agenda'); agenda.replaceChildren();
    agenda.append(node('h3','',`${dateLabel(state.day)} · Daily agenda`));
    const selectedEvents = events.filter(e => e.date === state.day).sort((a,b) => a.start.localeCompare(b.start));
    if (!selectedEvents.length) agenda.append(node('p','muted','No sessions are selected for this day.'));
    for (const event of selectedEvents) {
      const row = node('div','agenda-event');
      const title = event.sessionUrl || event.url ? link(displayEventTitle(event),event.sessionUrl || event.url,'agenda-title') : node('span','agenda-title',displayEventTitle(event));
      title.addEventListener('click',ev=>ev.stopPropagation());
      row.append(node('span','agenda-time',`${event.start}–${event.end}`),title,node('span','agenda-room',event.room));
      row.append(button('상세','agenda-details',()=>openEvent(event)));
      if(event.speakers?.length) row.append(node('p','agenda-speakers',speakerText(event)));
      agenda.append(row);
      if(event.urlStatus) agenda.append(node('p','fineprint',event.urlStatus));
      if(event.links?.length) {
        const choices=node('div','agenda-source-links');
        event.links.forEach(item=>choices.append(link(item.label,item.url)));
        agenda.append(choices);
      }
      renderSessionPosters(event,row);
    }
    resizeCalendar();
    $('#conflicts').textContent = conflicts ? `${conflicts} events have overlapping times and are shown side by side. Choose between the overlapping candidates in their details.` : '';
  }
  function resizeCalendar() {
    const calendar=$('#calendar');
    const body=[...calendar.querySelectorAll('.day-body')].find(el=>el.clientWidth>0);
    if(!body) return;
    // Full-width blocks have a 6px horizontal gutter and a 3px vertical gutter.
    // Their one-hour visible rectangle therefore has an exact 9:7 aspect ratio.
    const mobileScale=window.matchMedia('(max-width:700px)').matches ? 0.75 : 1;
    const hourHeight=((body.clientWidth-6)*7/9+3)*mobileScale;
    const scale=core.timeScale([],hourHeight);
    calendar.querySelectorAll('.day-body,.time-labels').forEach(el=>{el.style.height=`${scale.height}px`;});
    calendar.querySelectorAll('[data-minute]').forEach(el=>{el.style.top=`${scale.position(Number(el.dataset.minute))}px`;});
    calendar.querySelectorAll('.event').forEach(el=>{
      const height=scale.position(Number(el.dataset.end))-scale.position(Number(el.dataset.start))-3;
      el.style.top=`${scale.position(Number(el.dataset.start))}px`;
      el.style.height=`${height}px`;
      el.style.setProperty('--block-font',`${Math.min(28,Math.max(10,height-4))}px`);
    });
  }
  function renderSessionPosters(event,agenda) {
    if(event.format !== 'Poster') return;
    const candidates=core.posterCandidates([...data.papers,...(data.friendPosters || []),...allPapers.filter(p=>state.saved.has(p.id)||state.added.includes(p.id))],state.day);
    const papers=candidates.filter(p=>p.start===(event.officialStart||event.start) && p.end===(event.officialEnd||event.end));
    const lab=event.preserveLabReference && data.lab.find(p=>p.url===event.url);
    if(lab && !papers.some(p=>p.posterUrl===lab.url)) papers.push({...lab,posterUrl:lab.url,reviewScope:lab.author});
    papers.sort(core.comparePosterBoards);
    const group=node('div','agenda-poster-items');
    if(event.posterSelection?.status==='pending') group.append(node('p','fineprint','꼭 볼 4편 + 후보 2편 · 선정 및 일괄 검토 후 확정 필요'));
    if(event.posterSelection?.status==='expanded') {
      group.append(node('p','fineprint',`방문 후보 ${papers.length}편 · #S번호순 · 양자·PDE 및 인접 연구를 넓게 수집`));
      group.append(link('제목·초록 검토 내역 및 출처', event.posterSelection.reviewUrl));
    }
    if(!papers.length) group.append(node('p','fineprint','논문 목록 선정 전')); 
    if(event.attendanceRole==='presenter') group.append(node('p','fineprint','본인 발표 시간입니다. 본인 포스터를 지키며, 아래 다른 논문은 참고 후보입니다.'));
    if(event.attendanceRole==='visitor' && event.preserveLabReference) {
      group.append(node('p','fineprint','다른 포스터 관람 가능 · 연구실 동료 발표 정보는 참고용으로 유지합니다.'));
    }
    const list=node('ul','poster-candidate-list');
    for(const paper of papers) {
      const item=node('li');
      if(paper.posterUrl) item.append(link(paper.title,paper.posterUrl));
      else item.append(node('span','',paper.title+' · 공식 포스터 URL 확인 필요'));
      const presenter=event.attendanceRole==='presenter' && event.paperId===paper.id;
      item.append(node('span','poster-candidate-meta',`${paper.board ? '#'+paper.board+' · ' : ''}${paper.friendAuthor ? '친구 · '+paper.friendAuthor : presenter ? '본인 발표' : event.posterSelection?.status==='expanded' ? paper.reviewScope || '기존 관심 후보' : '20–30분 / 편'}`));
      list.append(item);
    }
    group.append(list);agenda.append(group);
  }
  function openEvent(e) {
    if (!e) return;
    if (state.day !== e.date) { state.day = e.date; renderCalendar(); }
    const detail = $('#event-detail'); detail.replaceChildren();
    detail.append(node('div','detail-kind',`${categories[e.category]} · ${dateLabel(e.date)} · AEDT`),node('h3','',displayEventTitle(e)),node('p','',`Your visit ${e.start}–${e.end}\n${e.personal ? 'Personal plan · 개인 일정' : `Official session ${e.officialStart || e.start}–${e.officialEnd || e.end}`}\n${[e.room,e.board && '#' + e.board].filter(Boolean).join(' · ')}`));
    if(e.speakers?.length) detail.append(node('p','speaker-affiliations',speakerText(e)));
    if(e.posterSelection?.status==='pending') detail.append(node('p','fineprint','포스터 관람 목록: 꼭 볼 4편 + 후보 2편 선정 후, 다른 미확정 일정과 함께 사용자에게 일괄 확인합니다. 발표 일정의 확정 여부와는 별개입니다.'));
    if (e.titleEn && e.titleEn !== e.title) { const original = node('p','detail-original',e.title); original.lang='ko'; detail.append(original); }
    if (e.description || e.descriptionEn) detail.append(bilingual(e.descriptionEn,e.description,'event-descriptions'));
    if(e.parentSession) {
      const session=e.parentSession;
      detail.append(link(session.title,session.url),node('p','',`전체 세션 ${session.start}–${session.end} AEDT · ${session.eventCount}개 발표`));
      const talks=node('ul','poster-candidate-list');
      for(const talk of session.talks) {
        const item=node('li');
        if(talk.start && talk.end) item.append(node('span','poster-candidate-meta',`${talk.start}–${talk.end} AEDT`));
        item.append(talk.url ? link(talk.title,talk.url) : node('span','',talk.title+' · 공식 URL 확인 필요'),node('span','poster-candidate-meta',(talk.authors || '') + ' · 저자별 소속: ' + (talk.affiliations || '(소속?)')));talks.append(item);
      }
      detail.append(talks,node('p','fineprint','전달받은 발표 목록입니다. 개별 시간이 확인되지 않은 발표는 참석 블록을 추가하지 않았습니다.'));
    }

    const links = node('div','dialog-buttons'); if(e.sessionUrl) links.append(link('Official session ↗',e.sessionUrl)); if (e.url) links.append(link(e.sourceLabel || (e.personal ? 'Map / details ↗' : 'Official page ↗'),e.url));
    (e.links || []).forEach(item=>links.append(link(item.label,item.url)));
    if (e.urlStatus) detail.append(node('p','fineprint',e.urlStatus));
    if (e.paperUrl) links.append(link('Paper & resources ↗',e.paperUrl));
    if (e.projectUrl) links.append(link('NVQLS Website ↗',e.projectUrl,'project-link'));
    detail.append(links);
    if (e.editable) {
      const form = node('form','time-form');
      const startLabel = node('label','','Visit starts'); const endLabel = node('label','','Visit ends');
      const start = node('input'); const end = node('input');
      [start,end].forEach(input => { input.type='time'; input.required=true; input.min=e.officialStart; input.max=e.officialEnd; });
      start.value=e.start; end.value=e.end; startLabel.append(start); endLabel.append(end);
      const submit = node('button','outline','Update time'); submit.type='submit';
      const error = node('p','form-error'); error.setAttribute('role','alert');
      form.append(startLabel,endLabel,submit,error);
      form.addEventListener('submit',event => {
        event.preventDefault();
        if (!validWindow(e,start.value,end.value)) { error.textContent=`Choose a visit of at least 15 minutes within the official session, ${e.officialStart}–${e.officialEnd}.`; return; }
        state.times[e.paperId]={start:start.value,end:end.value}; persist(); renderCalendar(); $('#event-dialog').close(); toast('Your visit time has been updated.');
      }); detail.append(form);
    }
    if (!e.pinned && !e.id.startsWith('rest-')) detail.append(button('Remove from my schedule','outline remove-event',() => {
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
  $('#reset-schedule').addEventListener('click',() => { state.added=[]; state.removed.clear(); state.times={}; persist(); renderCalendar(); renderPapers(); toast('Recommended schedule restored. Saved papers are unchanged.'); });
  $('#export-ics').addEventListener('click',() => {
    const url=URL.createObjectURL(new Blob([core.makeICS(getEvents())],{type:'text/calendar;charset=utf-8'}));
    const a=document.createElement('a'); a.href=url; a.download='MLSC-NeurIPS2026-Sydney.ics'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url),1000); toast('Your selected schedule has been downloaded.');
  });
  $$('[data-map]').forEach(el => el.addEventListener('click',() => {
    syncButtons('data-map',el.dataset.map); $('#map-frame').src=`https://maps.google.com/maps?q=${encodeURIComponent(el.dataset.map)}&z=15&output=embed`; $('#map-frame').title=`${el.textContent} on Google Maps`;
  }));
  $('#updated').textContent=`Papers verified ${data.updatedAt}${data.scheduleUpdatedAt ? ' · Schedule updated ' + data.scheduleUpdatedAt : ''}`;
  renderLab(); renderPapers(); renderCalendar();
  if(typeof ResizeObserver !== 'undefined') {
    let lastWidth=-1;
    new ResizeObserver(entries=>{
      const width=entries[0].contentRect.width;
      if(width!==lastWidth) {lastWidth=width; resizeCalendar();}
    }).observe($('#calendar'));
  }
  window.addEventListener('resize',resizeCalendar);
  window.addEventListener('beforeprint',resizeCalendar);
  window.addEventListener('afterprint',resizeCalendar);
})();


