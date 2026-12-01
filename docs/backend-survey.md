# 成績後台與問卷草案

## Google 試算表 + Apps Script 設定

1. 建空白試算表，選「擴充功能」→「Apps Script」。
2. 將以下程式貼入 Code.gs，儲存。
3. 按「部署」→「新增部署作業」→「網頁應用程式」。執行身分選自己，依校方政策設定存取權限，部署後複製網址。
4. 先用虛構資料測試。公開 Web App 可被轉發，不是安全驗證；只記匿名組別碼，不收姓名、學號或敏感資料。

    const SHEET='遊戲紀錄';
    const HEADERS=['時間戳記','座號／組別','單元','前測總分','後測總分','逐題對錯','關卡完成與秒數','遊戲得分','每題作答時間','錯誤選項','生命消耗','總遊玩秒數','中途放棄關卡'];
    function doPost(e){
      const lock=LockService.getScriptLock(); lock.waitLock(10000);
      try {
        const ss=SpreadsheetApp.getActiveSpreadsheet();
        const sh=ss.getSheetByName(SHEET)||ss.insertSheet(SHEET);
        if(!sh.getLastRow()) sh.appendRow(HEADERS);
        const d=JSON.parse(e.postData.contents||'{}');
        sh.appendRow([new Date(),safe(d.groupCode),safe(d.unit),+d.preScore||0,+d.postScore||0,
          JSON.stringify(d.itemResults||[]),JSON.stringify(d.levels||[]),+d.score||0,
          JSON.stringify(d.itemSeconds||[]),JSON.stringify(d.wrongChoices||[]),+d.livesUsed||0,
          +d.totalSeconds||0,safe(d.abandonedAt)]);
        return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
      } finally { lock.releaseLock(); }
    }
    function safe(v){return String(v==null?'':v).replace(/[\\r\\n\\t]/g,' ').slice(0,200)}

## 遊戲端送出範例

將 endpoint 換成部署網址；目前遊戲預設不會傳送資料。

    const endpoint='貼上 Apps Script 部署網址';
    const payload={groupCode:'G03',unit:selectedUnit,preScore,postScore,itemResults:[],
      levels:[{stage:si+1,completed:won}],score,itemSeconds:[],wrongChoices:wrongRecords,
      livesUsed:5-lives,totalSeconds:Math.round((Date.now()-startedAt)/1000),abandonedAt:''};
    fetch(endpoint,{method:'POST',mode:'no-cors',
      headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload)});

## 學生問卷草案（5 點量表）

1 非常不同意／Strongly disagree；2 不同意／Disagree；3 不確定／Not sure；4 同意／Agree；5 非常同意／Strongly agree。

| 題目 中／英 | 構面 | 反向 |
|---|---|---|
| 我看得清楚遊戲文字。／I could read the game text clearly. | 可讀性 | 否 |
| 我很快學會移動角色。／I quickly learned how to move a character. | 易學性 | 否 |
| 我知道每個按鈕會做什麼。／I knew what each button did. | 可操作性 | 否 |
| 我的裝置讓遊戲很難操作。／The game was hard to control on my device. | 可操作性 | 是 |
| 遊戲角色和畫面很吸引我。／The characters and art were appealing. | 美感 | 否 |
| 我玩時能專心。／I could stay focused while playing. | 專注 | 否 |
| 我覺得遊戲好玩。／I thought the game was fun. | 樂趣 | 否 |
| 遊戲難度適合我。／The game difficulty was right for me. | 挑戰 | 否 |
| 我相信自己能完成關卡。／I felt confident I could finish the level. | 信心 | 否 |
| 題目和自然課所學有關。／Questions related to my science lessons. | 關聯 | 否 |
| 我喜歡這次遊戲經驗。／I liked my experience of playing. | 滿意 | 否 |
| 玩完後我更了解空氣特性。／After playing, I know more about air. | 感知學習 | 否 |

這是依 MEEGA+ 維度改寫的研究草案，不是原版翻譯或已驗證兒童量表。MEEGA+ 主體面向計算教育遊戲；中年級使用前需專家審查、兒童認知訪談、預試。CVI 專家逐題評相關性、年級可讀性、單一概念、科學正確、難度、可操作性，每項 1 不相關至 4 非常相關。I-CVI＝評 3/4 專家數÷總專家數；S-CVI/Ave＝所有題 I-CVI 平均。CVI 不等於完整效度。

分析：反向題以 6−原分數轉向；分構面計 Cronbach's α 並報樣本數；前後測成對 t 檢定先檢查差值分布並報 Cohen's d_z；小樣本或偏態可用 Wilcoxon 符號等級檢定並報 r 或 rank-biserial effect size。小樣本 α 不穩定。

## APA 7 參考文獻

Lynn, M. R. (1986). Determination and quantification of content validity. Nursing Research, 35(6), 382–385. https://doi.org/10.1097/00006199-198611000-00017

Petri, G., von Wangenheim, C. G., & Borgatto, A. F. (2019). MEEGA+: A model for the evaluation of educational games for computing education (MEEGA+: Um modelo para a avaliação de jogos educacionais para o ensino de computação). Revista Brasileira de Informática na Educação, 27(3), 52–81. https://doi.org/10.5753/rbie.2019.27.03.52

von Wangenheim, C. G., Petri, G., & Borgatto, A. F. (2020). MEEGA+KIDS: A model for the evaluation of educational games for computing education in secondary school. RENOTE, 18(1). https://doi.org/10.22456/1679-1916.105938

MEEGA+KIDS 對象為中學；此處中年級題目是待驗證草案，不能宣稱已通過效度。
