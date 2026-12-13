# 牛奶盒綠色戰線｜班級紀錄與雙語評量手冊

## 一、成績怎麼收

現有班級直接從[學生入口](https://h67587840.github.io/final/)進入。教師開啟自己的成績試算表即可查閱。若要為另一個班級建立獨立後台，依下列步驟部署，再發給該班新的 /exec 網址。

1. 在 Google 試算表按「空白試算表」，取名「牛奶盒綠色戰線－班級成績」。在「共用」確認一般存取權為「受限制」，只加入負責教學的人員。
2. 點「擴充功能」→「Apps Script」。在「程式碼.gs」全選原內容，貼上[完整接收程式](../classroom/Code.gs)，按「儲存」。這支程式會建立工作表並提供遊戲網頁。
3. 在函式選單選 setupClassroom_，按「執行」→「審查權限」，用持有試算表的教師帳戶核對並允許。回試算表，看是否出現下表三個分頁。
4. 在 Apps Script 按「部署」→「新增部署作業」→齒輪→「網頁應用程式」。執行身分選「我」，誰可以存取選「所有人」，按「部署」。複製結尾為 /exec 的網址。若網域只提供校內使用者選項，請向校方管理員確認匿名存取政策。[Google 部署說明](https://developers.google.com/apps-script/guides/web)
5. 用無痕視窗開啟 /exec，以 TEST01 開局，答一題後查看「遊玩總表」和「逐題紀錄」有沒有相同遊玩編號。離開後看最後階段，再用另一個測試代碼完整通關，確認只有完成場次進入分析。正式分析前排除測試代碼。
6. 要更新時按「部署」→「管理部署作業」→鉛筆→「版本」→「新版本」→「部署」。接收程式內的 GAME_REV 指定遊戲版本。[完整遊戲端 JavaScript（搜尋 const classScores）](https://github.com/h67587840/final/blob/f7a8035633d80133b14a4acfc0e83bf99bb0f33a/index.html#L209)

|分頁|每列代表|可查內容|
|---|---|---|
|遊玩總表|一局|座號／組別、遊玩編號、角色、首次與最後收到時間、狀態、前後測百分制、戰棋得分、團隊生命消耗、總秒數、最後階段、中途離開階段、完成區域與秒數|
|逐題紀錄|一次選答|局號、順序、題號、階段、學習目標、原題、選項、對錯、作答秒數、可能迷思。戰鬥重答也有紀錄|
|完成場次分析|一局完整通關|同局前後測、進步分數、戰棋得分、總遊玩時間。須完成五區且兩次測驗都有分數|

遊戲用 google.script.run 呼叫 saveProgress。開始、選答案、換關、結算和遊玩中的定期更新都會送出，成功才清除待送資料。同局靠遊玩編號與進度版次去重。生命欄為六點團隊生命累計消耗。迷思欄保留「目標＋錯誤選項」，可用學生解釋確認，例如追問「盒子壓扁後，裡面的奶漬去了哪裡？」。[Google 遊戲端呼叫說明](https://developers.google.com/apps-script/guides/html/communication)

手機斷網或強制關閉時，最後一次關頁事件可能送不出去。此時以最後收到的時間與階段描述「最後觀察到的進度」，保留狀態「進行中」。座號對照名冊由教師另外保存，公開網址只供遊玩。任何人可輸入代碼，研究時應核對有效代碼、測試局和重玩紀錄。

## 二、貼入 Google 表單

建立兩份獨立表單。到 Google 表單點「空白表單」，輸入下列標題與說明。每一組題目按「＋」→「單選方格」，把題句逐行貼到「列」，量尺數字 1 至 5 分別填到「欄」。把雙語分數說明放在題目說明。允許不同列選相同分數。手機直式若太擠，可將每一列改為獨立的「單選題」，共用五個選項。題號供匯出辨識；構面和反向計分表由老師留存。[Google 方格設定](https://support.google.com/docs/answer/3378864/)

在「設定」關閉收集電子郵件、限制一次回覆及向填答者顯示結果摘要。若需連結遊戲資料，加一個簡答欄「老師給你的代碼／Your class code」，提醒勿填姓名。點「回覆」→「連結至試算表」，選教師的私人試算表。點「發布」，設定可填答對象，分別複製填答者連結。先以無痕視窗各填一份，確認雙語題、五個選項、回覆欄及存取權。[Google 回覆目的地說明](https://support.google.com/docs/answer/2917686)

### 表單 A｜專家內容效度檢核 / Expert content relevance review

請先提供實際遊戲版本、題幹與解析、對應學習目標及下方學生問卷。邀請自然科、環境教育、國小教學與評量專家獨立評分。請評每項內容與所列目標的相關程度。/ Review the game and its items. Rate how relevant each element is to its stated objective.

**五點量尺**　1 完全無關 / Not at all relevant；2 稍微相關 / Slightly relevant；3 中度相關 / Moderately relevant；4 很相關 / Very relevant；5 極為相關 / Extremely relevant。

以下每列是一個可獨立修訂的內容單位，均為正向相關性評分。括號標示構面。

```text
E01（惜食）按需要領奶的村莊任務，與減少剩奶的目標有多相關？ / How relevant is choosing only the milk needed to reducing leftovers?
E02（節水）少量用水搖洗的任務，與節水清洗有多相關？ / How relevant is rinsing by shaking with a little water to saving water?
E03（水再利用）判斷含殘乳或清潔劑的水能否再使用，與選擇合適的再利用方式有多相關？ / How relevant is checking rinse water for milk or detergent to choosing an appropriate reuse?
E04（自然科學）解釋殘奶中微生物的活動，與說明異味來源有多相關？ / How relevant is discussing microbes in leftover milk to explaining odors?
E05（通風）比較濕盒堆放與分開倒掛，與解釋乾燥條件有多相關？ / How relevant is comparing stacked wet cartons with spaced, upside-down cartons to explaining drying conditions?
E06（分類）依盒身複合材質選擇紙容器回收，與正確分類有多相關？ / How relevant is using a carton's layered material to choose the paper-container collection stream to sorting correctly?
E07（循環應用）替班級安排清洗、晾乾和回收順序，與設計可行的校園循環行動有多相關？ / How relevant is planning the order of rinsing, drying, and collection to designing a workable school recycling routine?
```

另加簡答題「哪一題的科學敘述、英譯或五年級用詞需要修改？請寫題號及建議。／Which item needs a change in science, translation, or wording for fifth graders? Give its ID and your suggestion.」若要報告學生問卷或測驗的逐題 CVI，另建同量尺方格，把每一個實際題號、完整題句與預定構面列為一列，分工具計算。上面七列的指數僅代表這七項遊戲內容。

### 表單 B｜學生遊玩感受 / My game experience

請想這一次玩遊戲的經驗，每一行選一個最接近你想法的分數。沒有標準答案。／Think about the game you just played. Choose the answer that fits you best. There are no right or wrong answers.

**五點量尺**　1 非常不同意 / Strongly disagree；2 不同意 / Disagree；3 普通 / Neither agree nor disagree；4 同意 / Agree；5 非常同意 / Strongly agree。

**操作 / Using the game**

```text
U1 我能看清楚棋盤上的字。 / I could read the words on the board.
U2 我知道要點哪一格讓角色移動。 / I knew which square to tap to move my character.
U3 我常找不到我要的按鈕。 / I often had trouble finding the button I wanted.
```

**挑戰 / Challenge**

```text
C1 這些關卡的難度剛剛好。 / The levels were just hard enough for me.
C2 打怪前，我需要想一想怎麼走。 / Before reaching a monster, I had to think about where to move.
C3 題目會讓我動腦，又是我有機會答對的。 / The questions made me think, and I had a fair chance of getting them right.
```

**專注 / Attention**

```text
A1 玩的時候，我會留意輪到誰行動。 / I paid attention to whose turn it was.
A2 看提示時，我能專心想它的意思。 / I could focus on what a hint meant.
A3 玩的時候，我常想到別的事情。 / My mind often wandered while I was playing.
```

**生活關聯 / Relevance**

```text
R1 遊戲裡的問題和班上喝完牛奶後遇到的事有關。 / The problems in the game were like ones we face after drinking milk in class.
R2 我在學校回收牛奶盒時，用得到遊戲裡的方法。 / I can use ideas from the game when I recycle cartons at school.
R3 清洗溪谷的任務讓我想到班上怎麼用水。 / The washing task reminded me of how our class uses water.
```

**自覺學習 / Perceived learning**

```text
L1 玩過後，我覺得自己能說明牛奶盒為什麼會有異味。 / After playing, I feel I can explain why a milk carton can smell bad.
L2 玩過後，我覺得自己能說明怎樣擺盒子比較容易乾。 / After playing, I feel I can explain how to place cartons so they dry more easily.
L3 玩過後，我覺得自己能說明牛奶盒該放進哪一類回收。 / After playing, I feel I can explain which recycling group a milk carton belongs in.
```

|題號|分析構面|反向題|
|---|---|---|
|U1–U3|易用性|U3|
|C1–C3|挑戰|無|
|A1–A3|專注|A3|
|R1–R3|關聯性|無|
|L1–L3|自覺學習|無|

此短版依 MEEGA+ 選取五個適合本課的面向，自編雙語題句。先請幾位五年級學生用自己的話解釋 U3、A3 和量尺中點，再修訂、預試。報告時註明改編版本及施測語言；自覺學習與實際測驗分開報告。

## 三、收齊資料後怎麼分析

|研究問題|處理方式|報告結果|
|---|---|---|
|專家認為內容相關嗎？|先約定五點量尺的 4、5 為認可。I-CVI＝該列認可人數／該列有效評分人數；S-CVI/Ave＝各列 I-CVI 的算術平均。示例：6 位有 5 位選 4 或 5，I-CVI＝0.83。漏答列出有效人數，勿當作 1 分。|逐題列認可人數、分母、I-CVI、質性意見與修訂決定，並註明五點改編。傳統四點量尺文獻門檻不能直接視為此版驗證結果。|
|各構面感受如何、題目是否一致？|先將 U3、A3 轉為 6－原分數。每位學生每構面三題取平均，再對學生取平均、SD。預先約定該構面三題答齊才納入。用同一批完整個案，以各題分數算 α＝k/(k−1) × [1−Σ各題變異數／同人各題總分的變異數]，k＝3。|每構面分別列有效人數、平均、SD、α；若總分無變異，α 無法估計。單一班小樣本或負 α 時檢查反向計分、題意與資料，避免以一個總 α 代表五個構面。|
|完成者平均進步多少？|於「完成場次分析」排除教師測試。個人遊玩按學生取預先指定的第一個完整場次；同組共玩則按組。前測 5 題、後測 10 題都轉百分制。同一列計 D＝後測－前測，檢查差值分布及極端值。|列開始人數、完成人數、有效配對數、前後平均與 SD、平均差及 95% CI。若用成對 t，t＝平均 D／(SD_D/√n)，df＝n−1。雙尾 p 和 Cohen’s d_z＝平均 D／SD_D 一起報。|
|差值明顯偏離常態時？|若差值近似對稱，可用 Wilcoxon 符號等級檢定。去掉零差，以差值絕對值排秩，同秩取平均，正負秩和為 W+、W−。若差值高度不對稱，考慮符號檢定。|列中位差、零差人數、檢定統計量、雙尾 p 與配對秩二系列相關 (W+−W−)/(W++W−)。全部零差時效果量分母為零，報全部持平。|
|哪個觀念需要補教？|用遊玩編號連結「完成場次分析」與「逐題紀錄」。分前後測、分學習目標，答對率＝答對次數／有效作答次數，並列選項分布。戰鬥題另算首次作答，以免重試灌高答對率。|同時列分子、分母和錯誤選項。例如選「濕盒直接堆起」可能忽略通風，可請學生畫出空氣通過兩種擺法的路徑。|

**試算表示例**：假設篩選後 20 對有效資料位於新工作表 C2:C21（前測）與 D2:D21（後測）。在 E2 輸入 `=D2-C2` 往下填。雙尾成對檢定用 `=T.TEST(D2:D21,C2:C21,2,1)`，效果量用 `=AVERAGE(E2:E21)/STDEV.S(E2:E21)`。平均差 95% CI 的半寬用 `=T.INV.2T(0.05,19)*STDEV.S(E2:E21)/SQRT(20)`。依有效列數調整範圍與自由度；差值 SD 為零時不計算 d_z。

前後卷長度與題目不同，解讀差異前應核對目標分配與難度。單組資料可描述完成者的變化，無法單獨排除練習、題本差異或中途離開造成的選擇偏差。若用於研究，依校方程序處理告知、同意、資料保留期限與刪除方式，結果以群體摘要呈現。

## 參考文獻（APA 第 7 版）

Lynn, M. R. (1986). Determination and quantification of content validity. *Nursing Research, 35*(6), 382–385. [https://doi.org/10.1097/00006199-198611000-00017](https://doi.org/10.1097/00006199-198611000-00017)

Polit, D. F., Beck, C. T., & Owen, S. V. (2007). Is the CVI an acceptable indicator of content validity? Appraisal and recommendations. *Research in Nursing & Health, 30*(4), 459–467. [https://doi.org/10.1002/nur.20199](https://doi.org/10.1002/nur.20199)

Petri, G., von Wangenheim, C. G., & Borgatto, A. F. (2016). *MEEGA+: An evolution of a model for the evaluation of educational games* (Technical Report No. INCoD/GQS.03.2016). Universidade Federal de Santa Catarina. [原始技術報告](https://www.researchgate.net/publication/309031701_MEEGA_An_Evolution_of_a_Model_for_the_Evaluation_of_Educational_Games)

Cronbach, L. J. (1951). Coefficient alpha and the internal structure of tests. *Psychometrika, 16*(3), 297–334. [https://doi.org/10.1007/BF02310555](https://doi.org/10.1007/BF02310555)

Lakens, D. (2013). Calculating and reporting effect sizes to facilitate cumulative science: A practical primer for t-tests and ANOVAs. *Frontiers in Psychology, 4*, Article 863. [https://doi.org/10.3389/fpsyg.2013.00863](https://doi.org/10.3389/fpsyg.2013.00863)
