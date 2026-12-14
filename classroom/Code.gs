// 貼入和 Google 試算表綁定的 Apps Script。老師在編輯器執行 setupClassroom_ 一次。
const GAME_REV = 'cb3d3f1377ad3885f5b1b14413689255a65baadd';
const SUMMARY = ['遊玩編號','進度版次','時間戳記（最後收到）','座號／組別','職業','狀態','前測總分（100）','後測總分（100）','遊戲得分','生命值消耗','總遊玩秒數','最後所在階段','中途離開階段','已通關數','通關區域與秒數'];
const ITEMS = ['遊玩編號','本局作答次序','座號／組別','階段','題號','學習目標','題目','選擇的選項','答對','作答秒數','錯誤選項對應的可能迷思'];
const ANALYSIS = ['遊玩編號','座號／組別','前測（100）','後測（100）','進步分數','戰棋得分','總遊玩秒數'];

function completed_(status, stages, pre, post) {
  return status === '已通關' && stages === 5 && integer_(pre,0,100) && integer_(post,0,100);
}

function recordAnalysis_(sheet, id, seat, pre, post, score, seconds) {
  const found = rows_(sheet,id)[0];
  const row = found ? found.getRow() : sheet.getLastRow()+1;
  sheet.getRange(row,1,1,ANALYSIS.length).setValues([[id,cell_(seat),pre,post,post-pre,score,seconds]]);
}

function setupClassroom_() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  if (!book) throw Error('請從成績試算表的「擴充功能」開啟 Apps Script。');
  for (const [name,heads] of [['遊玩總表',SUMMARY],['逐題紀錄',ITEMS]]) {
    const s = book.getSheetByName(name) || book.insertSheet(name);
    const first = s.getRange(1,1,1,heads.length);
    if (s.getLastRow() && JSON.stringify(first.getValues()[0]) !== JSON.stringify(heads))
      throw Error(name+'已有其他欄位，請使用空白試算表。');
    first.setValues([heads]).setFontWeight('bold');
    s.setFrozenRows(1);
    s.getRange(name==='遊玩總表'?'D:D':'C:C').setNumberFormat('@');
  }
  const summary = book.getSheetByName('遊玩總表');
  summary.getRange('P1').setValue('首次收到時間');
  let analysis = book.getSheetByName('完成場次分析');
  if (!analysis) {
    analysis = book.insertSheet('完成場次分析');
    analysis.getRange(1,1,1,ANALYSIS.length).setValues([ANALYSIS]).setFontWeight('bold');
    analysis.getRange('B:B').setNumberFormat('@');
    analysis.getRange('I1:L1').setValues([['完成場次','平均前測','平均後測','平均進步分數']]);
    analysis.getRange('I2:L2').setFormulas([['=COUNT(C2:C)','=IFERROR(AVERAGE(C2:C),"")','=IFERROR(AVERAGE(D2:D),"")','=IFERROR(AVERAGE(E2:E),"")']]);
    analysis.setFrozenRows(1);
  }
  if (summary.getLastRow()>1) {
    const data=summary.getRange(2,1,summary.getLastRow()-1,SUMMARY.length).getValues();
    for (const [id,, ,seat,,status,pre,post,score,,seconds,,,stages] of data) {
      if (completed_(status,stages,pre,post)) recordAnalysis_(analysis,id,String(seat),pre,post,score,seconds);
    }
  }
  PropertiesService.getScriptProperties().setProperty('BOOK',book.getId());
}

function gameHtml_() {
  const src='https://raw.githubusercontent.com/h67587840/final/'+GAME_REV+'/index.html';
  return UrlFetchApp.fetch(src).getContentText('UTF-8');
}

function doGet() {
  if (!PropertiesService.getScriptProperties().getProperty('BOOK')) throw Error('請老師先執行 setupClassroom_。');
  const html=gameHtml_();
  return HtmlService.createHtmlOutput(html.replace('<head>','<head><base href="https://h67587840.github.io/final/">'))
    .setTitle('牛奶盒綠色戰線｜班級版').addMetaTag('viewport','width=device-width, initial-scale=1');
}

function integer_(n,min,max){return Number.isInteger(n)&&n>=min&&n<=max}
function string_(s,max){return typeof s==='string'&&s.length<=max}
const STAGE_NAMES = ['牛奶村莊｜惜食減量','清洗溪谷｜節水清洗','晾乾森林｜通風防臭','分類工坊｜材質回收','循環城堡｜永續行動'];
function questionBank_() {
  const cache = CacheService.getScriptCache(), key = 'questions-' + GAME_REV;
  const hit = cache.get(key);
  if (hit) return JSON.parse(hit);
  const match = gameHtml_().match(/const BANK\s*=\s*(\[[\s\S]*?\])\s*,\s*STAGES\s*=/);
  if (!match) throw Error('無法讀取目前版本的題庫。');
  const bank = JSON.parse(match[1]).map(q => ({q:q.q, options:q.options, answer:q.answer, objective:q.objective, assessment:q.assessment}));
  cache.put(key,JSON.stringify(bank),21600);
  return bank;
}
function cell_(s){return /^[\s]*[=+@-]/.test(s)?"'"+s:s}
function rows_(sheet,id){
  if(sheet.getLastRow()<2)return [];
  return sheet.getRange(2,1,sheet.getLastRow()-1,1).createTextFinder(id).matchEntireCell(true).findAll();
}
function saveProgress(r){
  if (!r || !string_(r.id,36) || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(r.id) || !string_(r.seat,12) || !/^[\p{Script=Han}A-Za-z0-9_-]{1,12}$/u.test(r.seat)
      || !integer_(r.revision,1,1000000) || !['進行中','離開頁面','已通關','挑戰失敗'].includes(r.status)
      || !['惜食調度師','淨化水行者','微風工匠','循環引導員'].includes(r.role)
      || !['前測','遊玩說明','後測','結算',...STAGE_NAMES].includes(r.where) || !integer_(r.score,0,1000000)
      || !integer_(r.lifeUsed,0,6) || !integer_(r.seconds,0,31536000)
      || ![r.pre,r.post].every(n=>n===null||integer_(n,0,100))
      || !Array.isArray(r.answers)||r.answers.length>120||!Array.isArray(r.stages)||r.stages.length>5)
    throw Error('成績資料格式有誤。');
  for(const a of r.answers){
    if(!a||!integer_(a.item,1,1000)||!['前測','後測','戰鬥題'].includes(a.section)||typeof a.correct!=='boolean'
       ||!Number.isFinite(a.seconds)||a.seconds<0||a.seconds>31536000
       ||![a.objective,a.question,a.choice,a.misconception].every(v=>string_(v,600)))throw Error('逐題資料格式有誤。');
  }
  if(!r.stages.every((s,i)=>s&&s.name===STAGE_NAMES[i]&&integer_(s.seconds,0,31536000)))throw Error('關卡時間格式有誤。');
  const bank = r.answers.length ? questionBank_() : [];
  for (const a of r.answers) {
    const q = bank[a.item-1];
    if (!q || !q.options.includes(a.choice)) throw Error('題號或選項不符。');
    a.correct = a.choice === q.options[q.answer];
    a.question = q.q;
    a.objective = q.objective;
    a.misconception = a.correct ? '' : q.objective+'｜'+a.choice;
  }
  for (const [section,form,field] of [['前測','A','pre'],['後測','B','post']]) {
    const answers = r.answers.filter(a=>a.section===section);
    if (answers.some(a=>bank[a.item-1].assessment!==form) || new Set(answers.map(a=>a.item)).size!==answers.length)
      throw Error('測驗題目不符。');
    if (r[field]!==null) {
      if (!answers.length || answers.length!==bank.filter(q=>q.assessment===form).length) throw Error('測驗尚未完成。');
      r[field]=Math.round(100*answers.filter(a=>a.correct).length/answers.length);
    }
  }
  if (r.status==='已通關' && !completed_(r.status,r.stages.length,r.pre,r.post)) throw Error('缺少通關資料。');
  const lock=LockService.getScriptLock();
  lock.waitLock(25000);
  try{
    const book=SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('BOOK'));
    const summary=book.getSheetByName('遊玩總表'), detail=book.getSheetByName('逐題紀錄');
    const found=rows_(summary,r.id)[0], row=found?found.getRow():summary.getLastRow()+1;
    if(found) {
      const [revision,,oldSeat,oldRole,status]=summary.getRange(row,2,1,5).getDisplayValues()[0];
      if(Number(revision)>=r.revision || ['已通關','挑戰失敗'].includes(status))return true;
      if(oldSeat!==r.seat || oldRole!==r.role)throw Error('場次資料不符。');
    }
    const count=rows_(detail,r.id).length, seat=cell_(r.seat);
    const added=r.answers.slice(count).map((a,i)=>[r.id,count+i+1,seat,a.section,a.item,cell_(a.objective),
      cell_(a.question),cell_(a.choice),a.correct,a.seconds,cell_(a.misconception)]);
    if(added.length)detail.getRange(detail.getLastRow()+1,1,added.length,ITEMS.length).setValues(added);
    if (!found) summary.getRange(row,16).setValue(new Date());
    if (completed_(r.status,r.stages.length,r.pre,r.post)) {
      recordAnalysis_(book.getSheetByName('完成場次分析'),r.id,r.seat,r.pre,r.post,r.score,r.seconds);
    }
    summary.getRange(row,1,1,SUMMARY.length).setValues([[r.id,r.revision,new Date(),seat,cell_(r.role),r.status,
      r.pre??'',r.post??'',r.score,r.lifeUsed,r.seconds,cell_(r.where),r.status==='離開頁面'?cell_(r.where):'',
      r.stages.length,cell_(r.stages.map(s=>s.name+' '+s.seconds+' 秒').join('、'))]]);
    SpreadsheetApp.flush();
    return true;
  } finally {lock.releaseLock()}
}
