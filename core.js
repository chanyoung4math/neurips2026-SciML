/* Pure schedule helpers; no network or runtime dependencies. */
(function (root) {
  'use strict';
  const minute = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
  const clock = n => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;
  function layoutEvents(events) {
    const sorted = events.map(e => ({ ...e, from: minute(e.start), to: minute(e.end) }))
      .sort((a, b) => a.from - b.from || b.to - a.to || a.id.localeCompare(b.id));
    let group = [], groupEnd = -1;
    const result = [];
    function flush() {
      const lanes = [];
      for (const event of group) {
        let lane = lanes.findIndex(end => end <= event.from);
        if (lane < 0) lane = lanes.length;
        lanes[lane] = event.to;
        event.lane = lane;
      }
      group.forEach(event => result.push({ ...event, lanes: lanes.length }));
      group = [];
    }
    for (const event of sorted) {
      if (event.from >= groupEnd) flush();
      group.push(event);
      groupEnd = Math.max(group.length === 1 ? -1 : groupEnd, event.to);
    }
    flush();
    return result;
  }
  function paperEvent(paper) {
    if (paper.city !== 'Sydney' || !paper.date || !paper.start || !paper.end) return null;
    const slot = paper.oral || paper;
    const oral = Boolean(paper.oral) || paper.sessionType === 'Oral';
    return {
      id: `paper-${paper.id}`, paperId: paper.id, title: paper.title, titleEn: paper.title, category: paper.category,
      date: slot.date, start: slot.start, end: oral ? slot.end : clock(Math.min(minute(slot.start) + 20, minute(slot.end))),
      officialStart: slot.start, officialEnd: slot.end, room: slot.room || paper.room,
      board: oral ? null : paper.board, url: paper.sourceUrl, paperUrl: paper.url, projectUrl: paper.projectUrl,
      description: `${oral ? 'Oral 참석' : '포스터 방문 · 기본 20분 (상세 창에서 변경 가능)'}\n${paper.reason}${paper.note ? '\n' + paper.note : ''}`,
      descriptionEn: `${oral ? 'Oral presentation' : 'Poster visit · 20 minutes by default (adjustable in the details)'}\n${paper.reasonEn || ''}${paper.noteEn ? '\n' + paper.noteEn : ''}`.trim(),
      editable: !oral, kind: oral ? 'Oral' : 'Poster'
    };
  }
  const escapeICS = text => String(text || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r/g, '');
  function foldLine(line) {
    const encoder = new TextEncoder();
    let out = '', width = 0;
    for (const char of line) {
      const size = encoder.encode(char).length;
      if (width + size > 75) { out += '\r\n '; width = 1; }
      out += char; width += size;
    }
    return out;
  }
  const toUTC = (date, time) => new Date(`${date}T${time}:00+11:00`).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  function makeICS(events, now = new Date()) {
    const stamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//MLSC//NeurIPS2026//KO', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:MLSC NeurIPS 2026', 'X-WR-TIMEZONE:Australia/Sydney'];
    for (const e of [...events].sort((a,b) => (a.date+a.start).localeCompare(b.date+b.start))) {
      const description = e.descriptionEn ? `EN\n${e.descriptionEn}${e.description ? '\n\nKO\n' + e.description : ''}` : (e.description || '');
      const sessionLabel = e.personal ? 'Personal plan / 개인 일정' : (e.descriptionEn ? 'Official session' : '공식 세션');
      const project = (e.projectUrl ? `\nProject: ${e.projectUrl}` : '') + (e.links || []).map(item=>`\n${item.label}: ${item.url}`).join('');
      lines.push('BEGIN:VEVENT', `UID:${e.id}@neurips2026-sciml`, `DTSTAMP:${stamp}`, `DTSTART:${toUTC(e.date,e.start)}`, `DTEND:${toUTC(e.date,e.end)}`, `SUMMARY:${escapeICS(e.titleEn || e.title)}`, `LOCATION:${escapeICS([e.room,e.board].filter(Boolean).join(' · '))}`, `DESCRIPTION:${escapeICS(`${description}\n${sessionLabel}: ${e.officialStart || e.start}–${e.officialEnd || e.end} AEDT\n${e.url || ''}${project}`)}`, `URL:${e.url || ''}`, 'END:VEVENT');
    }
    lines.push('END:VCALENDAR');
    return lines.map(foldLine).join('\r\n') + '\r\n';
  }
  function posterCandidates(papers, date) {
    const seen=new Set();
    return papers.flatMap(p=>{
      const slot=p.poster || (p.sessionType==='Oral' ? null : p);
      if(p.city!=='Sydney' || !slot || slot.date!==date || seen.has(p.id)) return [];
      seen.add(p.id);
      return [{...p, date:slot.date, start:slot.start, end:slot.end, board:slot.board || p.board, room:slot.room || p.room}];
    }).sort((a,b)=>a.start.localeCompare(b.start) || a.title.localeCompare(b.title));
  }
  function fillRestGaps(events, dates) {
    const result = [];
    for (const date of dates) {
      const day = events.filter(e => e.date === date).sort((a,b) => a.start.localeCompare(b.start));
      let cursor = '08:00';
      const rest = (start,end) => ({id:`rest-${date}-${start}`, date, start, end,
        title:'휴식', titleEn:'휴식', category:'rest', personal:true,
        city:'Sydney', timezone:'Australia/Sydney', room:'', description:''});
      const filled=[];
      for (const e of day) {
        if (cursor < e.start) filled.push(rest(cursor,e.start));
        filled.push({...e});
        if (e.end > cursor) cursor=e.end;
      }
      if (cursor < '23:00') filled.push(rest(cursor,'23:00'));
      for (const e of filled) {
        const last=result[result.length-1];
        if (last && last.date===date && last.end===e.start && last.personal && e.personal && last.category==='rest' && e.category==='rest') last.end=e.end;
        else result.push(e);
      }
    }
    return result;
  }
  function timeScale(events) {
    const points=new Set(Array.from({length:16},(_,i)=>480+i*60));
    events.forEach(e=>[e.start,e.end].forEach(t=>{const m=minute(t);if(m>=480 && m<=1380) points.add(m);}));
    const marks=[...points].sort((a,b)=>a-b), offsets=[0];
    for(let i=1;i<marks.length;i++) offsets.push(offsets[i-1]+Math.max(256,(marks[i]-marks[i-1])*3));
    const position=m=>{
      if(m>=1380) return offsets[offsets.length-1];
      const i=Math.max(0,marks.findIndex((v,j)=>j<marks.length-1 && m>=v && m<marks[j+1]));
      return offsets[i]+(m-marks[i])/(marks[i+1]-marks[i])*(offsets[i+1]-offsets[i]);
    };
    return {position,height:offsets[offsets.length-1]};
  }
  root.NeuripsCore = { minute, clock, layoutEvents, paperEvent, makeICS, toUTC, fillRestGaps, timeScale, posterCandidates };
})(typeof window === 'undefined' ? globalThis : window);

