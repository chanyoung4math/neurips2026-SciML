'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

require('../core.js');
const core = globalThis.NeuripsCore;
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../data.js'), 'utf8'), sandbox);
const data = JSON.parse(JSON.stringify(sandbox.window.NEURIPS_DATA));

const slot = (id, start, end) => ({ id, start, end });
const overlaps = (a, b) => a.start < b.end && b.start < a.end;
const basePaper = {
  id: 'example', title: 'Example paper', category: 'sciml', city: 'Sydney',
  date: '2026-12-09', start: '10:00', end: '13:00', room: 'Hall 1–4',
  board: 'S1234', sourceUrl: 'https://neurips.cc/Conferences/2026/Schedule',
  url: 'https://example.org/paper', reason: '논문 추천 이유'
};

test('overlap chains use separate lanes and reuse a lane once an event ends', () => {
  const input = [slot('c', '10:00', '11:00'), slot('a', '09:00', '10:00'), slot('b', '09:30', '10:30')];
  const original = JSON.stringify(input);
  const result = core.layoutEvents(input);
  assert.equal(JSON.stringify(input), original, 'layout must not mutate saved events');
  assert.deepEqual(result.map(e => e.id), ['a', 'b', 'c']);
  assert.ok(result.every(e => e.lanes === 2));
  assert.equal(result[0].lane, result[2].lane, 'touching intervals can share a lane');
  for (const a of result) for (const b of result) {
    if (a.id !== b.id && overlaps(a, b)) assert.notEqual(a.lane, b.lane);
  }
});

test('adjacent event groups reset to full width; nested events remain visible', () => {
  assert.deepEqual(core.layoutEvents([]), []);
  const result = core.layoutEvents([
    slot('long', '09:00', '11:00'), slot('middle', '09:15', '10:00'),
    slot('short', '09:30', '09:45'), slot('next', '11:00', '12:00'),
    slot('last', '12:00', '12:20')
  ]);
  assert.ok(result.slice(0, 3).every(e => e.lanes === 3));
  assert.equal(new Set(result.slice(0, 3).map(e => e.lane)).size, 3);
  assert.ok(result.slice(3).every(e => e.lanes === 1 && e.lane === 0));
});

test('paperEvent limits Sydney poster visits to 20 minutes within the official session', () => {
  const event = core.paperEvent(basePaper);
  assert.equal(event.start, '10:00');
  assert.equal(event.end, '10:20');
  assert.equal(event.officialEnd, '13:00');
  assert.equal(event.board, 'S1234');
  assert.equal(event.kind, 'Poster');
  assert.equal(event.editable, true);
  assert.equal(event.paperUrl, basePaper.url);
  assert.equal(core.paperEvent({ ...basePaper, start: '12:50' }).end, '13:00');
  assert.equal(core.paperEvent({ ...basePaper, city: 'Paris' }), null);
  assert.equal(core.paperEvent({ ...basePaper, city: 'Atlanta' }), null);
  assert.equal(core.paperEvent({ ...basePaper, start: null }), null);
});

test('paperEvent prefers a verified oral slot and preserves its full duration', () => {
  const event = core.paperEvent({ ...basePaper, oral: {
    date: '2026-12-10', start: '16:30', end: '17:00', room: 'Pyrmont Theatre'
  }});
  assert.equal(event.date, '2026-12-10');
  assert.equal(event.start, '16:30');
  assert.equal(event.end, '17:00');
  assert.equal(event.room, 'Pyrmont Theatre');
  assert.equal(event.kind, 'Oral');
  assert.equal(event.editable, false);
  assert.equal(event.board, null);
  const direct = core.paperEvent({ ...basePaper, sessionType: 'Oral', start: '15:30', end: '16:15' });
  assert.equal(direct.end, '16:15');
  assert.equal(direct.kind, 'Oral');
});

test('AEDT conversion handles the previous UTC date and calendar-year boundary', () => {
  assert.equal(core.toUTC('2026-12-08', '00:30'), '20261207T133000Z');
  assert.equal(core.toUTC('2026-12-08', '10:00'), '20261207T230000Z');
  assert.equal(core.toUTC('2026-12-08', '17:00'), '20261208T060000Z');
  assert.equal(core.toUTC('2027-01-01', '00:00'), '20261231T130000Z');
});

test('ICS exports ordered UTC events with escaped text and UTF-8-safe CRLF folding', () => {
  const title = '양자🌌'.repeat(22) + ' \\ 경로; 질문, 답변\n다음 줄\r';
  const early = {
    id: 'early', title, date: '2026-12-08', start: '00:30', end: '01:10',
    room: 'Hall; A,B', board: 'S123', description: '첫 줄\n둘째 \\ 줄; 끝,',
    url: 'https://example.org/paper', officialStart: '00:00', officialEnd: '02:00'
  };
  const late = { ...early, id: 'late', title: 'Later', start: '17:00', end: '18:00' };
  const input = [late, early];
  const before = JSON.stringify(input);
  const ics = core.makeICS(input, new Date('2026-11-29T12:34:56Z'));
  assert.equal(JSON.stringify(input), before);
  assert.ok(ics.startsWith('BEGIN:VCALENDAR\r\n'));
  assert.ok(ics.endsWith('END:VCALENDAR\r\n'));
  assert.ok(!/(?<!\r)\n|\r(?!\n)/.test(ics), 'all line endings must be CRLF');
  const physicalLines = ics.split('\r\n');
  assert.ok(physicalLines.some(line => line.startsWith(' ')), 'long UTF-8 text must fold');
  for (const line of physicalLines) assert.ok(Buffer.byteLength(line, 'utf8') <= 75, 'ICS line exceeds 75 octets');
  const unfolded = ics.replace(/\r\n[ \t]/g, '');
  assert.ok(!unfolded.includes('\uFFFD'), 'folding must preserve Unicode code points');
  assert.ok(unfolded.includes('SUMMARY:' + '양자🌌'.repeat(22) + ' \\\\ 경로\\; 질문\\, 답변\\n다음 줄\r\n'));
  assert.ok(unfolded.includes('LOCATION:Hall\\; A\\,B · S123\r\n'));
  assert.ok(unfolded.includes('DESCRIPTION:첫 줄\\n둘째 \\\\ 줄\\; 끝\\,\\n공식 세션: 00:00–02:00 AEDT'));
  const blocks = unfolded.split('BEGIN:VEVENT\r\n').slice(1);
  assert.equal(blocks.length, 2);
  assert.ok(blocks[0].startsWith('UID:early@neurips2026-sciml\r\n'));
  assert.ok(blocks[0].includes('DTSTART:20261207T133000Z\r\nDTEND:20261207T141000Z'));
  assert.ok(blocks.every(block => block.includes('DTSTAMP:20261129T123456Z')));
  assert.ok(blocks[1].includes('DTSTART:20261208T060000Z'));
});

test('candidate data preserves populated categories, required fields and unique IDs', () => {
  for (const category of ['sciml', 'gmsci', 'qml']) {
    assert.ok(data.papers.some(p => p.category === category), category);
  }
  const ids = [...data.papers, ...data.events, ...data.lab].map(item => item.id);
  assert.equal(new Set(ids).size, ids.length, 'IDs must be unambiguous across saved data');
  for (const paper of data.papers) {
    assert.ok(paper.title && paper.reason && paper.sourceUrl && paper.url, paper.id);
    if (paper.city !== 'Sydney') assert.equal(core.paperEvent(paper), null, paper.id);
  }
});

test('the default itinerary stays inside the official Sydney event windows without overlaps', () => {
  for (const event of data.events) {
    assert.equal(event.city, 'Sydney', event.id);
    assert.equal(event.timezone, 'Australia/Sydney', event.id);
    assert.ok(event.date >= '2026-12-06' && event.date <= '2026-12-12', event.id);
    assert.ok(event.start < event.end, event.id);
    if (!event.personal) assert.ok(event.officialStart <= event.start && event.end <= event.officialEnd, event.id);
  }
  for (let i = 0; i < data.events.length; i++) {
    for (const b of data.events.slice(i + 1)) {
      const a = data.events[i];
      if (a.date === b.date && !a.tentative && !b.tentative) assert.ok(!overlaps(a, b), `${a.id} overlaps ${b.id}`);
    }
  }
});

test('lab references retain full slots while only the personal presentation requires attendance', () => {
  const expected = {
    '152295': ['2026-12-08', '17:00', '20:00', 'S4215'],
    '153309': ['2026-12-10', '10:00', '13:00', 'S1510']
  };
  assert.equal(data.lab.length, 2);
  const pinned = data.events.filter(event => event.pinned);
  assert.equal(pinned.length, 2);
  for (const lab of data.lab) {
    assert.deepEqual([lab.date, lab.start, lab.end, lab.board], expected[lab.id]);
    const event = pinned.find(e => e.url === lab.url);
    assert.ok(event, `${lab.name} is missing from the default itinerary`);
    assert.equal(event.required, lab.id === '152295');
    assert.equal(event.attendanceRole, lab.id === '152295' ? 'presenter' : 'visitor');
    assert.equal(event.category, 'lab');
    assert.deepEqual([event.date, event.start, event.end, event.board], expected[lab.id]);
  }
});


test('public agenda fills every day through 23:00 and merges adjacent private rest blocks', () => {
  const dates=Array.from({length:7},(_,i)=>`2026-12-${String(i+6).padStart(2,'0')}`);
  const events=core.fillRestGaps(data.events,dates);
  for(const date of dates) {
    const day=events.filter(e=>e.date===date);
    assert.equal(day[0].start,'08:00');
    assert.equal(day.at(-1).end,'23:00');
    let covered=day[0].end; for(let i=1;i<day.length;i++){assert.ok(day[i].start<=covered);if(day[i].end>covered) covered=day[i].end;}
  }
  const evening=events.find(e=>e.date==='2026-12-06'&&e.start==='18:00');
  assert.equal(evening.end,'19:00');assert.equal(evening.title,'휴식');
  for(const e of events.filter(e=>e.personal&&e.category==='rest')) {
    assert.equal(e.title,'휴식');assert.equal(e.room,'');assert.equal(e.description,'');assert.ok(!e.url);
  }
  const ics=core.makeICS(events);
  assert.ok(ics.includes('DTEND:20261206T120000Z'));
  assert.ok(!/수영복|Myer|436 George|swim/i.test(JSON.stringify(events)));
});

test('every hour has equal height and all event durations use the same scale', () => {
  const scale=core.timeScale(data.events);
  assert.equal(scale.position(480),0);assert.equal(scale.position(1380),scale.height);
  let previous=-1;
  for(let m=480;m<=1380;m++){assert.ok(scale.position(m)>previous);previous=scale.position(m);}
  const hour=scale.position(540)-scale.position(480);
  for(let h=8;h<23;h++) assert.ok(Math.abs(scale.position((h+1)*60)-scale.position(h*60)-hour)<1e-8);
  for(const e of data.events) assert.ok(Math.abs(scale.position(core.minute(e.end))-scale.position(core.minute(e.start))-(core.minute(e.end)-core.minute(e.start))*hour/60)<1e-8,e.id);
  assert.equal(core.timeScale([]).height,scale.height);
});

test('date-specific poster candidates exclude oral-only slots and preserve poster links', () => {
  const papers=[...data.papers,...data.highlights];
  const morning=core.posterCandidates(papers,'2026-12-08').filter(p=>p.start==='10:00');
  assert.equal(morning.length,5);
  assert.ok(morning.every(p=>p.posterUrl.startsWith('https://neurips.cc/')));
  assert.ok(!core.posterCandidates(papers,'2026-12-08').some(p=>p.id==='robotics-phaselora'));
  const synthetic={...basePaper,id:'oral-with-poster',sessionType:'Oral',poster:{date:'2026-12-09',start:'17:00',end:'20:00',board:'S9'}};
  const result=core.posterCandidates([synthetic,synthetic],'2026-12-09');
  assert.equal(result.length,1);assert.equal(result[0].start,'17:00');assert.equal(result[0].board,'S9');
});

test('undecided tutorials and orals retain both official choices without replacing own poster', () => {
  const monday=data.events.find(e=>e.id==='evt-1207-choice');
  assert.deepEqual(monday.links.map(l=>l.url.split('/').pop()),['137742','137740']);
  const tuesday=data.events.find(e=>e.id==='evt-1208-oral-choice');
  assert.deepEqual(tuesday.links.map(l=>l.url.split('/').pop()),['176397','176398']);
  assert.equal(tuesday.end,'16:20');assert.equal(tuesday.officialEnd,'17:00');
  assert.equal(data.events.find(e=>e.id==='evt-1208-chanyoung').pinned,true);
});

test('poster order uses numeric S boards within sessions and keeps unknown boards last', () => {
  const papers=[
    {...basePaper,id:'large',board:'S1001',title:'A'},
    {...basePaper,id:'unknown',board:'',title:'B'},
    {...basePaper,id:'small',board:'#S211',title:'Z'},
    {...basePaper,id:'evening',board:'S1',start:'17:00',end:'20:00'},
    {...basePaper,id:'other-city',city:'Atlanta',board:'A1'},
  ];
  const before=JSON.stringify(papers);
  const actual=core.posterCandidates(papers,'2026-12-09');
  assert.deepEqual(actual.map(p=>p.id),['small','large','unknown','evening']);
  assert.equal(JSON.stringify(papers),before,'sorting must not mutate saved source data');
});

test('Session 3 expands candidates without changing personal visit or including Atlanta posters', () => {
  const e=data.events.find(e=>e.id==='evt-1209-posters3');
  assert.deepEqual([e.start,e.end,e.officialStart,e.officialEnd],['10:15','12:15','10:00','13:00']);
  assert.equal(e.url,'https://neurips.cc/virtual/2026/loc/sydney/session/137647');
  assert.equal(e.sourceUrl,e.url);assert.equal(e.sessionUrl,e.url);
  assert.equal(e.posterSelection.status,'expanded');
  const papers=core.posterCandidates(data.papers,e.date).filter(p=>p.start==='10:00');
  assert.equal(papers.length,41);
  assert.equal(e.posterSelection.candidateCount,papers.length);
  assert.equal(new Set(papers.map(p=>p.posterUrl)).size,papers.length);
  assert.ok(papers.every(p=>p.city==='Sydney'&&/^S\d+$/.test(p.board)));
  const boards=papers.map(p=>Number(p.board.slice(1)));
  assert.deepEqual(boards,[...boards].sort((a,b)=>a-b));
  for(const id of ['154008','153113','153867','149922','149990','139041','155316','149136','148169']){
    assert.ok(papers.some(p=>p.posterUrl.endsWith('/'+id)),`preserve original candidate ${id}`);
  }
  assert.ok(papers.some(p=>p.posterUrl.endsWith('/154120')&&p.reviewScope.startsWith('PDE ·')));
  assert.ok(papers.some(p=>p.posterUrl.endsWith('/152799')&&p.reviewScope.includes('Quantum-inspired')));
  assert.ok(papers.some(p=>p.posterUrl.endsWith('/149720')&&p.reviewScope.startsWith('PDE 인접')));
});


test('responsive hour blocks retain 9:7 proportions at different column widths',()=>{
  for(const width of [155,180,320]) {
    const blockWidth=width-6;
    const scale=core.timeScale([],blockWidth*7/9+3);
    const blockHeight=scale.position(540)-scale.position(480)-3;
    assert.ok(Math.abs(blockWidth/blockHeight-9/7)<1e-10);
    assert.ok(Math.abs(scale.height-15*(blockHeight+3))<1e-8);
  }
  assert.equal(core.calendarLabel(data.events.find(e=>e.id==='evt-1208-posters1')),'Poster');
  assert.equal(core.calendarLabel(data.events.find(e=>e.id==='evt-1210-ssfm')),'Oral');
  assert.equal(core.calendarLabel(data.events.find(e=>e.id==='evt-1207-uq')),'Tutorial');
});

