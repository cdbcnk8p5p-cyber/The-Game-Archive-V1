(()=>{
'use strict';
const KEY='the-gaming-archive-v1';
const COLD_WAR_MIGRATION='the-gaming-archive-migration-bocw-20260822';
const SIRENS_REST_MIGRATION='the-gaming-archive-migration-sirens-rest-title-20260823';
const MWII_MIGRATION='the-gaming-archive-migration-mwii-20260826';
const MWII_COMPLETION_MIGRATION='the-gaming-archive-migration-mwii-complete-20260903';
const MWIII_MIGRATION='the-gaming-archive-migration-mwiii-20260911';
const MWIII_COMPLETION_MIGRATION='the-gaming-archive-migration-mwiii-complete-20260912';
const MW4_MIGRATION='the-gaming-archive-migration-mw4-20261024';
const MW4_COMPLETION_MIGRATION='the-gaming-archive-migration-mw4-complete-20261025';
const GTAVI_MIGRATION='the-gaming-archive-migration-gtavi-20261119';
const GTAVI_FORMAT_MIGRATION='the-gaming-archive-migration-gtavi-format-20261208';
const GTAVI_COMPLETION_MIGRATION='the-gaming-archive-migration-gtavi-beaten-20261213';
const GTAVI_XBOX_MIGRATION='the-gaming-archive-migration-gtavi-xbox-20261225';
const GTAVI_XBOX_FORMAT_MIGRATION='the-gaming-archive-migration-gtavi-xbox-format-20261227';
function ensureLegacyStatusControl(){
 if(document.getElementById('gameStatusFilter'))return;
 const select=document.createElement('select');
 select.id='gameStatusFilter';
 select.hidden=true;
 select.innerHTML='<option value="" selected>All statuses</option><option value="Beaten">Beaten</option><option value="Completed">Completed</option><option value="Incomplete">Incomplete</option><option value="Not Started">Not Started</option>';
 document.body.appendChild(select);
}
function migrateColdWarCompletion(){
 try{
  if(localStorage.getItem(COLD_WAR_MIGRATION))return;
  const raw=localStorage.getItem(KEY);
  if(raw){
   const state=JSON.parse(raw);
   const game=Array.isArray(state.games)?state.games.find(g=>g.id==='ga-bocw'||g.title==='Call of Duty: Black Ops Cold War'):null;
   if(game){
    game.status='Beaten';
    game.startedDate='2026-08-14';
    game.completedDate='2026-08-22';
    game.currentlyPlaying=false;
    game.notes='Completed on Xbox Series X/S using the Xbox One disc.';
    game.cover='./assets/covers/black-ops-cold-war.jpg';
    localStorage.setItem(KEY,JSON.stringify(state));
   }
  }
  localStorage.setItem(COLD_WAR_MIGRATION,'1');
 }catch{}
}
function migrateSirensRestTitle(){
 try{
  if(localStorage.getItem(SIRENS_REST_MIGRATION))return;
  const raw=localStorage.getItem(KEY);
  if(raw){
   const state=JSON.parse(raw);
   const dlc=Array.isArray(state.dlc)?state.dlc.find(d=>d.id==='dlc-swtd'||d.title==='Still Wakes the Deep DLC'):null;
   if(dlc){
    dlc.title='Still Wakes the Deep: Sirens Rest';
    dlc.parentGame='Still Wakes the Deep';
    dlc.parentGameId='ga-swtd';
    dlc.cover='./assets/covers/sirens-rest.jpg';
    localStorage.setItem(KEY,JSON.stringify(state));
   }
  }
  localStorage.setItem(SIRENS_REST_MIGRATION,'1');
 }catch{}
}
function migrateModernWarfareII(){
 try{
  if(localStorage.getItem(MWII_MIGRATION))return;
  const raw=localStorage.getItem(KEY);
  if(raw){
   const state=JSON.parse(raw);
   if(!Array.isArray(state.games))state.games=[];
   state.games.forEach(g=>{g.currentlyPlaying=false});
   let game=state.games.find(g=>g.id==='ga-mwii2022'||g.title==='Call of Duty: Modern Warfare II (2022)');
   const update={id:'ga-mwii2022',title:'Call of Duty: Modern Warfare II (2022)',series:'Call of Duty',platform:'Xbox Series X/S',family:'Xbox',format:'Disc',status:'Incomplete',startedDate:'2026-08-26',completedDate:'',currentlyPlaying:true,notes:'Started on Xbox Series X/S on 26/08/2026.',cover:'./assets/covers/modern-warfare-ii-2022.png'};
   if(game)Object.assign(game,update);else state.games.push(update);
   localStorage.setItem(KEY,JSON.stringify(state));
  }
  localStorage.setItem(MWII_MIGRATION,'1');
 }catch{}
}
function migrateModernWarfareIICompletion(){
 try{
  if(localStorage.getItem(MWII_COMPLETION_MIGRATION))return;
  const raw=localStorage.getItem(KEY);
  if(raw){
   const state=JSON.parse(raw);
   const game=Array.isArray(state.games)?state.games.find(g=>g.id==='ga-mwii2022'||g.title==='Call of Duty: Modern Warfare II (2022)'):null;
   if(game){
    game.status='Beaten';
    game.startedDate='2026-08-26';
    game.completedDate='2026-09-03';
    game.currentlyPlaying=false;
    game.notes='Completed on Xbox Series X/S on 03/09/2026.';
    game.cover='./assets/covers/modern-warfare-ii-2022.png';
    localStorage.setItem(KEY,JSON.stringify(state));
   }
  }
  localStorage.setItem(MWII_COMPLETION_MIGRATION,'1');
 }catch{}
}
function migrateModernWarfareIII(){
 try{
  if(localStorage.getItem(MWIII_MIGRATION))return;
  const raw=localStorage.getItem(KEY);
  if(raw){
   const state=JSON.parse(raw);
   if(!Array.isArray(state.games))state.games=[];
   state.games.forEach(g=>{g.currentlyPlaying=false});
   let game=state.games.find(g=>g.id==='ga-mwiii2023'||g.title==='Call of Duty: Modern Warfare III (2023)');
   const update={id:'ga-mwiii2023',title:'Call of Duty: Modern Warfare III (2023)',series:'Call of Duty',platform:'Xbox Series X/S',family:'Xbox',format:'Disc',status:'Incomplete',startedDate:'2026-09-11',completedDate:'',currentlyPlaying:true,notes:'Started on Xbox Series X/S on 11/09/2026.',cover:'./assets/covers/modern-warfare-iii-2023.jpeg'};
   if(game)Object.assign(game,update);else state.games.push(update);
   localStorage.setItem(KEY,JSON.stringify(state));
  }
  localStorage.setItem(MWIII_MIGRATION,'1');
 }catch{}
}
function migrateModernWarfareIIICompletion(){
 try{
  if(localStorage.getItem(MWIII_COMPLETION_MIGRATION))return;
  const raw=localStorage.getItem(KEY);
  if(raw){
   const state=JSON.parse(raw);
   const game=Array.isArray(state.games)?state.games.find(g=>g.id==='ga-mwiii2023'||g.title==='Call of Duty: Modern Warfare III (2023)'):null;
   if(game){
    game.status='Beaten';
    game.startedDate='2026-09-11';
    game.completedDate='2026-09-12';
    game.currentlyPlaying=false;
    game.notes='Completed on Xbox Series X/S on 12/09/2026.';
    game.cover='./assets/covers/modern-warfare-iii-2023.jpeg';
    localStorage.setItem(KEY,JSON.stringify(state));
   }
  }
  localStorage.setItem(MWIII_COMPLETION_MIGRATION,'1');
 }catch{}
}
function migrateModernWarfare4(){
 try{
  if(localStorage.getItem(MW4_MIGRATION))return;
  const raw=localStorage.getItem(KEY);
  if(raw){
   const state=JSON.parse(raw);
   if(!Array.isArray(state.games))state.games=[];
   state.games.forEach(g=>{g.currentlyPlaying=false});
   let game=state.games.find(g=>g.id==='ga-mw4'||g.title==='Call of Duty: Modern Warfare 4');
   const update={id:'ga-mw4',title:'Call of Duty: Modern Warfare 4',series:'Call of Duty',platform:'Xbox Series X/S',family:'Xbox',format:'Disc',status:'Incomplete',startedDate:'2026-10-24',completedDate:'',currentlyPlaying:true,notes:'Started on Xbox Series X on 24/10/2026.',cover:'./assets/covers/modern-warfare-4.jpeg'};
   if(game)Object.assign(game,update);else state.games.push(update);
   localStorage.setItem(KEY,JSON.stringify(state));
  }
  localStorage.setItem(MW4_MIGRATION,'1');
 }catch{}
}
function migrateModernWarfare4Completion(){
 try{
  if(localStorage.getItem(MW4_COMPLETION_MIGRATION))return;
  const raw=localStorage.getItem(KEY);
  if(raw){
   const state=JSON.parse(raw);
   const game=Array.isArray(state.games)?state.games.find(g=>g.id==='ga-mw4'||g.title==='Call of Duty: Modern Warfare 4'):null;
   if(game){
    game.status='Beaten';
    game.startedDate='2026-10-24';
    game.completedDate='2026-10-25';
    game.currentlyPlaying=false;
    game.notes='Completed on Xbox Series X on 25/10/2026.';
    game.cover='./assets/covers/modern-warfare-4.jpeg';
    localStorage.setItem(KEY,JSON.stringify(state));
   }
  }
  localStorage.setItem(MW4_COMPLETION_MIGRATION,'1');
 }catch{}
}
function migrateGrandTheftAutoVI(){
 try{
  if(localStorage.getItem(GTAVI_MIGRATION))return;
  const raw=localStorage.getItem(KEY);
  if(raw){
   const state=JSON.parse(raw);
   if(!Array.isArray(state.games))state.games=[];
   const game=state.games.find(g=>g.id==='ga-gtavi'||(g.title==='Grand Theft Auto VI'&&g.platform==='PlayStation 5'));
   const update={id:'ga-gtavi',title:'Grand Theft Auto VI',series:'Grand Theft Auto',platform:'PlayStation 5',family:'PlayStation',format:'Digital',status:'Incomplete',startedDate:'2026-11-19',completedDate:'',currentlyPlaying:true,notes:'Started on PlayStation 5 on 19/11/2026.',cover:'./assets/covers/gta-vi.jpeg'};
   if(!game){
    state.games.push(update);
    localStorage.setItem(KEY,JSON.stringify(state));
   }
  }
  localStorage.setItem(GTAVI_MIGRATION,'1');
 }catch{}
}
function migrateGrandTheftAutoVIFormat(){
 try{
  if(localStorage.getItem(GTAVI_FORMAT_MIGRATION))return;
  const raw=localStorage.getItem(KEY);
  if(raw){
   const state=JSON.parse(raw);
   const game=Array.isArray(state.games)?state.games.find(g=>g.id==='ga-gtavi'||(g.title==='Grand Theft Auto VI'&&g.platform==='PlayStation 5')):null;
   if(game){
    game.format='Digital';
    localStorage.setItem(KEY,JSON.stringify(state));
   }
  }
  localStorage.setItem(GTAVI_FORMAT_MIGRATION,'1');
 }catch{}
}
function migrateGrandTheftAutoVICompletion(){
 try{
  if(localStorage.getItem(GTAVI_COMPLETION_MIGRATION))return;
  const raw=localStorage.getItem(KEY);
  if(raw){
   const state=JSON.parse(raw);
   const game=Array.isArray(state.games)?state.games.find(g=>g.id==='ga-gtavi'||(g.title==='Grand Theft Auto VI'&&g.platform==='PlayStation 5')):null;
   if(game){
    if(game.status!=='Completed'){
     game.status='Beaten';
     game.completedDate='2026-12-13';
    }
    game.currentlyPlaying=false;
    localStorage.setItem(KEY,JSON.stringify(state));
   }
  }
  localStorage.setItem(GTAVI_COMPLETION_MIGRATION,'1');
 }catch{}
}
function migrateGrandTheftAutoVIXbox(){
 try{
  if(localStorage.getItem(GTAVI_XBOX_MIGRATION))return;
  const raw=localStorage.getItem(KEY);
  if(raw){
   const state=JSON.parse(raw);
   if(!Array.isArray(state.games))state.games=[];
   const update={id:'ga-gtavi-xbox', title:'Grand Theft Auto VI', series:'Grand Theft Auto', platform:'Xbox Series X/S', family:'Xbox', format:'Code in a Box', status:'Incomplete', startedDate:'2026-12-25', completedDate:'', currentlyPlaying:true, notes:'Started on Xbox Series X on Christmas Day (25/12/2026). Boxed digital download code.', cover:'./assets/covers/gta-vi-xbox.jpeg'};
   const existing=state.games.find(g=>g.id===update.id||(g.title===update.title&&(g.family==='Xbox'||/^Xbox Series X/i.test(g.platform||''))));
   if(existing){
    const finished=existing.status==='Beaten'||existing.status==='Completed';
    Object.assign(existing,{id:update.id,platform:update.platform,family:update.family,format:update.format,startedDate:update.startedDate,cover:update.cover});
    if(!finished)Object.assign(existing,{status:update.status,currentlyPlaying:true});
    if(!existing.notes)existing.notes=update.notes;
   }else{
    state.games.push(update);
   }
   localStorage.setItem(KEY,JSON.stringify(state));
  }
  localStorage.setItem(GTAVI_XBOX_MIGRATION,'1');
 }catch{}
}
function migrateGrandTheftAutoVIXboxFormat(){
 try{
  if(localStorage.getItem(GTAVI_XBOX_FORMAT_MIGRATION))return;
  const raw=localStorage.getItem(KEY);
  if(raw){
   const state=JSON.parse(raw);
   const game=Array.isArray(state.games)?state.games.find(g=>g.id==='ga-gtavi-xbox'||(g.title==='Grand Theft Auto VI'&&(g.family==='Xbox'||/^Xbox Series X/i.test(g.platform||'')))):null;
   if(game){
    game.format='Code in a Box';
    localStorage.setItem(KEY,JSON.stringify(state));
   }
  }
  localStorage.setItem(GTAVI_XBOX_FORMAT_MIGRATION,'1');
 }catch{}
}
ensureLegacyStatusControl();
migrateColdWarCompletion();
migrateSirensRestTitle();
migrateModernWarfareII();
migrateModernWarfareIICompletion();
migrateModernWarfareIII();
migrateModernWarfareIIICompletion();
migrateModernWarfare4();
migrateModernWarfare4Completion();
migrateGrandTheftAutoVI();
migrateGrandTheftAutoVIFormat();
migrateGrandTheftAutoVICompletion();
migrateGrandTheftAutoVIXbox();
migrateGrandTheftAutoVIXboxFormat();
})();