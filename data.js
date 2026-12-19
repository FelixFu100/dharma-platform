/**
 * 法海津梁｜漢傳佛教影音藏經閣 — 核心資料庫
 * 涵蓋禪宗（含法鼓山聖嚴法師與法鼓講堂諸位法師）、淨土宗及禪淨雙修領袖級法師之 YouTube 真實講經播放清單
 * 設計用於微軟 Windows 10 Chrome，採純前端靜態載入（零 CORS 障礙）
 */

window.DHARMA_DATA = {
  sects: [
    {
      id: "all",
      name: "全部宗派",
      shortName: "全宗",
      badgeClass: "sect-all",
      description: "總覽漢傳佛教禪宗、淨土宗與禪淨雙修大德講經全集"
    },
    {
      id: "chan",
      name: "禪宗",
      shortName: "禪宗",
      badgeClass: "sect-chan",
      description: "直指人心，見性成佛——含法鼓山聖嚴法師與法鼓講堂諸位法師、中台、佛光山等禪門法寶"
    },
    {
      id: "pureland",
      name: "淨土宗",
      shortName: "淨土宗",
      badgeClass: "sect-pureland",
      description: "信願持名，求生極樂——以淨土三經（《無量壽經》、《觀無量壽佛經》、《阿彌陀經》）及諸祖論著為依歸"
    },
    {
      id: "dual",
      name: "禪淨雙修",
      shortName: "禪淨雙修",
      badgeClass: "sect-dual",
      description: "有禪有淨土，猶如戴角虎——融通禪宗明心見性與淨土信願念佛，解行並重"
    }
  ],

  sutras: [
    {
      id: "liuzu",
      title: "六祖大師法寶壇經",
      shortTitle: "六祖壇經",
      category: "禪宗核心",
      sect: "chan",
      summary: "中國漢傳佛教唯一被尊稱為「經」的祖師語錄，記載六祖惠能大師得法傳衣與弘法開示，直顯無念、無相、無住之頓悟禪法。",
      keywords: ["惠能大師", "明心見性", "無相頌", "頓悟", "神會禪師", "法鼓講堂"]
    },
    {
      id: "diamond",
      title: "金剛般若波羅蜜經",
      shortTitle: "金剛經",
      category: "般若禪宗",
      sect: "chan",
      summary: "禪宗五祖弘忍與六祖惠能傳法印心要典，以「應無所住而生其心」、「凡所有相皆是虛妄」破除我法二執，直契般若實相。",
      keywords: ["應無所住", "離相布施", "般若空性", "福慧自在", "金剛經講記"]
    },
    {
      id: "heart",
      title: "般若波羅蜜多心經",
      shortTitle: "心經",
      category: "般若禪宗",
      sect: "chan",
      summary: "全經僅二百六十字，濃縮六百卷《大般若經》心髓，以「照見五蘊皆空，度一切苦厄」揭示空性智慧與人生解脫之道。",
      keywords: ["五蘊皆空", "色即是空", "觀自在菩薩", "觀音妙智", "般若智慧"]
    },
    {
      id: "shurangama",
      title: "大佛頂首楞嚴經",
      shortTitle: "楞嚴經",
      category: "開慧禪淨要典",
      sect: "dual",
      summary: "古德云「開悟的楞嚴」，全經由七處徵心、十番顯見展開如來藏妙真如性，含攝二十五圓通（大勢至念佛圓通、觀音耳根圓通）與默照話頭禪修印證。",
      keywords: ["七處徵心", "十番顯見", "楞嚴禪心", "楞嚴與圓覺", "默照話頭", "五十陰魔"]
    },
    {
      id: "lotus",
      title: "妙法蓮華經",
      shortTitle: "法華經",
      category: "經王・一佛乘",
      sect: "chan",
      summary: "大乘「經中之王」，會三歸一、開權顯實，揭示一切眾生皆具佛性、皆當作佛之究竟一佛乘精神，並含攝〈觀世音菩薩普門品〉等慈悲法門。",
      keywords: ["法華經講記", "一佛乘", "普門品", "佛傳", "聖嚴法師", "惠敏法師"]
    },
    {
      id: "vimalakirti",
      title: "維摩經與大乘核心經論",
      shortTitle: "維摩與大乘經論",
      category: "大乘經論",
      sect: "chan",
      summary: "收錄《維摩詰所說經》（修行在紅塵、心淨則佛土淨）、《八大人覺經》、《四十二章經》、《大乘稻稈經》、《普賢行願讚》與《瑜伽師地論》、《中觀》等漢傳重要經論講座。",
      keywords: ["維摩經", "八大人覺經", "四十二章經", "大乘稻稈經", "瑜伽師地論", "中觀", "普賢行願"]
    },
    {
      id: "wuliangshou",
      title: "佛說大乘無量壽經",
      shortTitle: "無量壽經",
      category: "淨土三經",
      sect: "pureland",
      summary: "淨土宗根本大經，詳述阿彌陀佛因地法藏比丘發四十八大願、成就西方極樂世界依正莊嚴，以及眾生發菩提心、一向專念之往生正因。",
      keywords: ["四十八願", "極樂世界", "大經科註", "大經解", "無量壽經講記"]
    },
    {
      id: "amitabha",
      title: "佛說阿彌陀經",
      shortTitle: "阿彌陀經",
      category: "淨土三經",
      sect: "pureland",
      summary: "鳩摩羅什大師譯，言簡義豐，為漢傳早晚課必誦經典。蕅益大師《彌陀要解》譽為「佛佛道同，諸佛護念」，開示信願持名、執持名號之殊勝法門。",
      keywords: ["彌陀要解", "執持名號", "信願行", "圓中鈔", "極樂莊嚴"]
    },
    {
      id: "guanwuliangshou",
      title: "佛說觀無量壽佛經",
      shortTitle: "觀無量壽佛經",
      category: "淨土三經",
      sect: "pureland",
      summary: "簡稱《觀經》，釋迦牟尼佛為韋提希夫人宣說淨業三福、十六妙觀與九品往生，善導大師《觀經四帖疏》更闡發凡夫稱名必生之本願深義。",
      keywords: ["十六觀", "淨業三福", "九品往生", "善導大師", "觀經概說"]
    },
    {
      id: "ksitigarbha",
      title: "地藏菩薩本願經",
      shortTitle: "地藏經",
      category: "孝道與淨業根基",
      sect: "dual",
      summary: "佛門孝經，詳述地藏菩薩「地獄不空，誓不成佛」之大願與因果業報之理，為初學佛法培植深厚善根、懺悔業障、迴向淨土之基石。",
      keywords: ["孝道", "因果業報", "地藏大願", "大願法門", "培福修慧"]
    },
    {
      id: "treatises",
      title: "禪修法門・法鼓全集與淨土論典",
      shortTitle: "禪修與祖師論典",
      category: "實修與導讀",
      sect: "dual",
      summary: "彙整法鼓講堂《法鼓全集》導讀、默照禪、話頭禪、安般禪觀、禪七開示、《聖嚴法師教淨土法門》以及智者大師《淨土十疑論》等實修要訣。",
      keywords: ["法鼓講堂", "法鼓全集", "默照禪", "話頭禪", "次第禪觀", "淨土十疑論", "禪七開示"]
    }
  ],

  masters: [
    // ================== 法鼓山體系（禪宗・中華禪法鼓宗） ==================
    {
      id: "shengyen",
      name: "聖嚴法師",
      title: "法鼓山創辦人",
      era: "1930–2009",
      sect: "chan",
      group: "ddm",
      lineage: "臨濟宗・曹洞宗法脈傳承（中華禪法鼓宗）",
      monastery: "台灣法鼓山",
      seal: "聖嚴",
      bio: "當代漢傳禪宗大師與佛教學者，融合臨濟、曹洞兩大禪脈創立「中華禪法鼓宗」，提倡「提昇人的品質，建設人間淨土」。於法鼓山經典講座留下《楞嚴經》、《法華經》、《六祖壇經》、《金剛經》、《心經》、《維摩經》、《無量壽經》等完整系統講記。",
      officialChannelUrl: "https://www.youtube.com/@DDMTV02/playlists",
      officialChannelName: "聖嚴法師經典講座 (@DDMTV02)"
    },
    {
      id: "guo-hui",
      name: "果暉法師",
      title: "法鼓山現任方丈和尚",
      era: "法鼓講堂主講",
      sect: "chan",
      group: "ddm",
      lineage: "法鼓山僧團・聖嚴法師法子（禪宗）",
      monastery: "台灣法鼓山・法鼓講堂",
      seal: "果暉",
      bio: "現任法鼓山方丈和尚，日本立正大學文學博士，曾任法鼓文理學院佛教學系主任。專研《安般守意經》與禪觀修學，於法鼓講堂主講《八大人覺經》（安定身心之道）與《次第禪觀》，法語溫潤沉穩、直指安定身心之要。",
      officialChannelUrl: "https://www.youtube.com/@ddmtv03/playlists",
      officialChannelName: "法鼓講堂官方頻道 (@ddmtv03)"
    },
    {
      id: "guo-xing",
      name: "果醒法師",
      title: "法鼓山美國象岡道場住持／前禪堂堂主",
      era: "法鼓講堂主講",
      sect: "chan",
      group: "ddm",
      lineage: "法鼓山僧團・聖嚴法師法子（禪宗）",
      monastery: "台灣法鼓山・法鼓講堂",
      seal: "果醒",
      bio: "法鼓山資深禪修指導法師，長年帶領禪七、默照禪與話頭禪實修，精研《楞嚴經》、《圓覺經》、《華嚴心詮》與曹洞宗《寶鏡三昧》。其法鼓講堂系列將深奧禪宗經論與坐禪實修融會貫通，極受禪修學人推崇。",
      officialChannelUrl: "https://www.youtube.com/@ddmtv03/playlists",
      officialChannelName: "法鼓講堂官方頻道 (@ddmtv03)"
    },
    {
      id: "guo-che",
      name: "果徹法師",
      title: "法鼓山僧伽大學副院長／禪修導師",
      era: "法鼓講堂主講",
      sect: "chan",
      group: "ddm",
      lineage: "法鼓山僧團・聖嚴法師法子（禪宗）",
      monastery: "台灣法鼓山・法鼓講堂",
      seal: "果徹",
      bio: "法鼓山重要教學與禪修法師，善於深入淺出解析《六祖壇經》無相頌、中觀空性智慧、《四十二章經》、《大乘稻稈經》與《三十七道品》，亦擔任法鼓講堂《法鼓全集》話頭、默照禪法導讀講師。",
      officialChannelUrl: "https://www.youtube.com/@ddmtv03/playlists",
      officialChannelName: "法鼓講堂官方頻道 (@ddmtv03)"
    },
    {
      id: "hui-min",
      name: "惠敏法師",
      title: "法鼓山僧團首座和尚／法鼓文理學院創校校長",
      era: "法鼓講堂主講",
      sect: "chan",
      group: "ddm",
      lineage: "法鼓山僧團・日本東京大學博士（禪定學・瑜伽行派）",
      monastery: "台灣法鼓山・法鼓講堂",
      seal: "惠敏",
      bio: "台灣知名佛教高僧與學者，專長禪定學、瑜伽行派、梵文佛典與佛教心識科學。於法鼓講堂主講《瑜伽師地論》導讀、《佛教的心識論與腦科學》及《「佛傳」與法華經》，融會傳統佛學與現代科學視野。",
      officialChannelUrl: "https://www.youtube.com/@ddmtv03/playlists",
      officialChannelName: "法鼓講堂官方頻道 (@ddmtv03)"
    },
    {
      id: "chang-kuan",
      name: "常寬法師",
      title: "法鼓山法師・法鼓講堂主講",
      era: "法鼓講堂主講",
      sect: "chan",
      group: "ddm",
      lineage: "法鼓山僧團・中華禪法鼓宗",
      monastery: "台灣法鼓山・法鼓講堂",
      seal: "常寬",
      bio: "法鼓山資深弘法法師，曾長期貼身侍奉與整理聖嚴法師著作，深諳聖嚴師父之宗教思想與生活禪法。於法鼓講堂主講《安心方程式》及《法鼓全集》認識聖嚴師父系列，親切明快、貼近現代人心靈需求。",
      officialChannelUrl: "https://www.youtube.com/@ddmtv03/playlists",
      officialChannelName: "法鼓講堂官方頻道 (@ddmtv03)"
    },
    {
      id: "guo-jing",
      name: "果鏡法師",
      title: "法鼓山法師・法鼓講堂主講",
      era: "法鼓講堂主講",
      sect: "dual",
      group: "ddm",
      lineage: "法鼓山僧團・中華禪法鼓宗",
      monastery: "台灣法鼓山・法鼓講堂",
      seal: "果鏡",
      bio: "法鼓山弘法與文教法師，致力於弘揚觀音法門、淨土法門與聖嚴法師全集著作，於法鼓講堂主講《觀音妙智》等深度專題，以溫雅清晰的詮釋帶領大眾體悟大悲智慧。",
      officialChannelUrl: "https://www.youtube.com/@ddmtv03/playlists",
      officialChannelName: "法鼓講堂官方頻道 (@ddmtv03)"
    },
    {
      id: "ddm-sangha",
      name: "法鼓講堂法師群",
      title: "果舫法師・果毅法師・果東法師等法鼓山僧團",
      era: "法鼓講堂系列",
      sect: "dual",
      group: "ddm",
      lineage: "中華禪法鼓宗僧團（禪淨雙融）",
      monastery: "台灣法鼓山・法鼓講堂",
      seal: "法鼓",
      bio: "彙集法鼓講堂由果舫法師、果毅法師、果徹法師、果鏡法師、常寬法師等僧團大德聯合主講之《法鼓全集》系統導讀與《聖嚴法師教淨土法門》專題，完整呈現法鼓山「以禪為主、禪淨雙融」的修學體系。",
      officialChannelUrl: "https://www.youtube.com/@ddmtv03/playlists",
      officialChannelName: "法鼓講堂官方頻道 (@ddmtv03)"
    },

    // ================== 其他禪宗、淨土宗、禪淨雙修領袖級大德 ==================
    {
      id: "chin-kung",
      name: "淨空老法師",
      title: "華藏淨宗學會創辦人",
      era: "1927–2022",
      sect: "pureland",
      lineage: "淨土宗・師承李炳南老居士",
      monastery: "華藏淨宗學會／澳洲淨宗學院",
      seal: "淨空",
      bio: "講經說法逾一甲子，一生致力於宣揚淨土法門與《大乘無量壽經》，透過衛星電視與網路將《淨土大經科註》、《彌陀要解》等法音弘傳全球，啟發無數蓮友發心念佛。",
      officialChannelUrl: "https://www.youtube.com/results?search_query=%E6%B7%A8%E7%A9%BA%E8%80%81%E6%B3%95%E5%B8%AB+%E5%AE%98%E6%96%B9",
      officialChannelName: "華藏淨宗弘化影音"
    },
    {
      id: "hsuan-hua",
      name: "宣化上人",
      title: "美國萬佛聖城創辦人",
      era: "1918–1995",
      sect: "dual",
      lineage: "溈仰宗第九代祖師・嗣法虛雲老和尚",
      monastery: "美國加州萬佛聖城",
      seal: "宣化",
      bio: "近代禪門大德，承接虛雲老和尚溈仰宗法脈，畢生持戒精嚴、日中一食、夜不倒單，並將漢傳大乘經典（《楞嚴經》、《法華經》、《金剛經》、《地藏經》）弘傳西方世界。",
      officialChannelUrl: "https://www.youtube.com/results?search_query=%E5%AE%A3%E5%8C%96%E4%B8%8A%E4%BA%BA+%E6%B7%BA%E9%87%8B+%E6%92%AD%E6%94%BE%E6%B8%85%E5%96%AE",
      officialChannelName: "法界佛教總會／萬佛聖城開示"
    },
    {
      id: "hui-lu",
      name: "慧律法師",
      title: "高雄文殊講堂創辦人",
      era: "1953–",
      sect: "dual",
      lineage: "禪淨雙修・深研般若與楞嚴",
      monastery: "台灣高雄文殊講堂",
      seal: "慧律",
      bio: "當代極具影響力之弘法高僧，辯才無礙、言辭犀利幽默，極力提倡「生起正見、明心見性」。其《大佛頂首楞嚴經》、《六祖壇經》、《金剛經》系列講座剖析精微，廣受海內外推崇。",
      officialChannelUrl: "https://www.youtube.com/results?search_query=%E6%85%A7%E5%BE%8B%E6%B3%95%E5%B8%AB+%E6%96%87%E6%AE%8A%E8%AC%9B%E5%A0%82",
      officialChannelName: "文殊講堂弘法影音"
    },
    {
      id: "jing-jie",
      name: "淨界法師",
      title: "淨土教觀學苑院長",
      era: "當代大德",
      sect: "pureland",
      lineage: "天台教觀・唯識・淨土宗",
      monastery: "淨土教觀學苑",
      seal: "淨界",
      bio: "以「理觀」與「事修」並重著稱，善於結合天台教觀、唯識學與《楞嚴經》架構來詮釋淨土法門，條理分明、邏輯嚴密，幫助現代人建立堅固的「順從本願」正念。",
      officialChannelUrl: "https://www.youtube.com/results?search_query=%E6%B7%A8%E7%95%8C%E6%B3%95%E5%B8%AB+%E6%B7%A8%E5%9C%9F%E6%95%99%E8%A7%80%E5%AD%B8%E8%8B%91",
      officialChannelName: "淨土教觀學苑影音"
    },
    {
      id: "da-an",
      name: "大安法師",
      title: "廬山東林寺方丈",
      era: "1959–",
      sect: "pureland",
      lineage: "淨土宗祖庭廬山東林寺・承續印光大師家風",
      monastery: "江西廬山東林寺",
      seal: "大安",
      bio: "中國淨土宗發源地廬山東林寺方丈，早年任教高校，出家後專宏淨土三經、印光大師文鈔與淨土諸祖疏鈔。言辭典雅莊重，悲智雙運，致力於還原純粹正信的淨土法門。",
      officialChannelUrl: "https://www.youtube.com/results?search_query=%E5%A4%A7%E5%AE%89%E6%B3%95%E5%B8%AB+%E6%9D%B1%E6%9E%97%E5%AF%BA",
      officialChannelName: "廬山東林寺弘法影音"
    },
    {
      id: "wei-chueh",
      name: "惟覺老和尚",
      title: "中台禪寺開山祖師",
      era: "1928–2016",
      sect: "chan",
      lineage: "臨濟宗法脈・中台禪宗道場",
      monastery: "台灣埔里中台禪寺",
      seal: "惟覺",
      bio: "開創中台禪寺，以「佛法五化」弘揚禪宗心法，特別重視禪七實修與「覺察、覺照、覺悟」的中道實相觀，引領現代人於日常動靜中安住當下這一念心。",
      officialChannelUrl: "https://www.youtube.com/results?search_query=%E6%83%9F%E8%A6%BA%E8%80%81%E5%92%8C%E5%B0%9A+%E7%A6%AA%E4%B8%83%E9%96%8B%E7%A4%BA",
      officialChannelName: "中台禪寺開示集錦"
    },
    {
      id: "hsing-yun",
      name: "星雲大師",
      title: "佛光山開山祖師",
      era: "1927–2023",
      sect: "chan",
      lineage: "臨濟宗第四十八代傳人",
      monastery: "台灣高雄佛光山",
      seal: "星雲",
      bio: "提倡「人間佛教」，著述等身，以淺白生活化語言講述《六祖壇經》、《金剛經》、《心經》，實踐「給人信心、給人歡喜、給人希望、給人方便」之菩薩道精神。",
      officialChannelUrl: "https://www.youtube.com/results?search_query=%E6%98%9F%E9%9B%B2%E5%A4%A7%E5%B8%AB+%E5%85%AD%E7%A5%96%E5%A3%87%E7%B6%93+%E9%87%91%E5%89%9B%E7%B6%93",
      officialChannelName: "佛光山／人間衛視影音"
    },
    {
      id: "hui-jing",
      name: "慧淨法師",
      title: "淨土宗文教基金會創辦人",
      era: "1950–",
      sect: "pureland",
      lineage: "善導大師淨土思想專弘",
      monastery: "台灣淨土宗道場",
      seal: "慧淨",
      bio: "專宗專弘唐代善導大師淨土思想，提出「本願稱名、凡夫入報、平生業成、現生不退」十六字宗風，開示溫和懇切，令一切凡夫生起「決定往生」之安心與歡喜。",
      officialChannelUrl: "https://www.youtube.com/@Plbamt",
      officialChannelName: "淨土宗官方頻道 (@Plbamt)"
    },
    {
      id: "meng-can",
      name: "夢參老和尚",
      title: "五台山當代百歲高僧",
      era: "1915–2017",
      sect: "dual",
      lineage: "親近虛雲、慈舟、倓虛、弘一等四大高僧",
      monastery: "五台山真容寺／普壽寺",
      seal: "夢參",
      bio: "世壽一百零三歲，一生歷經磨難仍道心堅固。晚年不辭辛勞遍講《地藏經》、《金剛經》、《阿彌陀經》與《華嚴經》，話語平實如家常，卻蘊含深厚修行體證與慈悲攝受力。",
      officialChannelUrl: "https://www.youtube.com/results?search_query=%E5%A4%A2%E5%8F%83%E8%80%81%E5%92%8C%E5%B0%9A+%E5%9C%B0%E8%97%8F%E7%B6%93+%E6%92%AD%E6%94%BE%E6%B8%85%E5%96%AE",
      officialChannelName: "夢參老和尚弘法影音"
    }
  ],

  series: [
    // =========================================================================
    // 法鼓山：聖嚴法師經典講座 (@DDMTV02) — 全數官方真實播放清單
    // =========================================================================
    {
      id: "shengyen-liuzu",
      title: "《六祖壇經》精選集（官方全25集）",
      masterId: "shengyen",
      sutraId: "liuzu",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PL37ACFE9904B93C90",
      videoId: "6RKS07Lq2OY",
      episodeCount: 25,
      level: "入門至進階",
      year: "法鼓山・聖嚴法師經典講座",
      featured: true,
      description: "聖嚴法師系統解析《六祖壇經》核心法義，涵蓋無相三皈依、一體三身自性佛、清淨法身佛、無相頌及參請機緣，將祖師禪法轉化為現代人的日常安心智慧。",
      highlights: [
        "無相三皈依與自性三寶的真實義",
        "一體三身自性佛與清淨法身佛修證",
        "無相頌與日常生活中的禪修實踐"
      ],
      youtubeSearchQuery: "聖嚴法師 六祖壇經精選"
    },
    {
      id: "shengyen-diamond-pl",
      title: "《金剛經》講記（官方全5集）",
      masterId: "shengyen",
      sutraId: "diamond",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PL-J5pP_ptFRCfgeNHD6OwxvKiKAR0FTWA",
      episodeCount: 5,
      level: "入門必聽",
      year: "法鼓山・聖嚴法師經典講座",
      featured: true,
      description: "法鼓山官方經典講座《金剛經》講記完整5集清單，聖嚴師父深入剖析《金剛經》之緒論、說法對象、般若思辨形式與無相離相功德。",
      highlights: [
        "貫通《金剛經》結構與般若空觀思辨邏輯",
        "解析四相（我相、人相、眾生相、壽者相）的超越",
        "如何在繁忙俗務中練習「應無所住而生其心」"
      ],
      youtubeSearchQuery: "聖嚴法師 金剛經講記"
    },
    {
      id: "shengyen-diamond-life",
      title: "《福慧自在：金剛經生活》（官方全4集）",
      masterId: "shengyen",
      sutraId: "diamond",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLBDC3DAC7607FD350",
      episodeCount: 4,
      level: "生活實踐",
      year: "法鼓山・聖嚴法師經典講座",
      featured: false,
      description: "將《金剛經》甚深般若智慧帶入現代人的家庭、職場與人際關係中，教導如何修福修慧、離執自在。",
      highlights: [
        "以四集專題落實《金剛經》於日常生活",
        "培養不執著、不煩惱的福慧自在人生觀"
      ],
      youtubeSearchQuery: "聖嚴法師 福慧自在 金剛經生活"
    },
    {
      id: "shengyen-heart-pl",
      title: "《心經》與生活、生命、人生的實踐與超越（官方全6集）",
      masterId: "shengyen",
      sutraId: "heart",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLED6A33C51925F453",
      episodeCount: 6,
      level: "初學推薦",
      year: "法鼓山・聖嚴法師經典講座",
      featured: true,
      description: "法鼓山官方完整6集《心經》播放清單，從人生的意義、生活的實踐到生命的超越三層次切入《般若波羅蜜多心經》，照見五蘊皆空、度一切苦厄。",
      highlights: [
        "心經與人生的意義、生活的實踐、生命的超越",
        "淺顯清晰，極適合初學佛法者建立空性正見"
      ],
      youtubeSearchQuery: "聖嚴法師 心經 實踐與超越"
    },
    {
      id: "shengyen-shurangama-v1",
      title: "《楞嚴經》講要－卷一（官方全24集）",
      masterId: "shengyen",
      sutraId: "shurangama",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PL-J5pP_ptFRCoKzTU1Im7J64sNMqiZE2V",
      videoId: "ZovSG-mqTTk",
      episodeCount: 24,
      level: "深度研學",
      year: "法鼓山・聖嚴法師經典講座",
      featured: true,
      description: "聖嚴法師系統宣講《大佛頂首楞嚴經》卷一完整24集，從經題序分、阿難示墮緣起一路深入「七處徵心」與真心妄心之辨。",
      highlights: [
        "條理分明剖析《楞嚴經》緣起與「七處徵心」",
        "釐清妄心識神與常住真心的根本差異"
      ],
      youtubeSearchQuery: "聖嚴法師 楞嚴經講要 卷一"
    },
    {
      id: "shengyen-shurangama-v2",
      title: "《楞嚴經》講要－卷二（官方全48集）",
      masterId: "shengyen",
      sutraId: "shurangama",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PL-J5pP_ptFRAVawFeFNHP3psETzKgmiDY",
      episodeCount: 48,
      level: "深度研學",
      year: "法鼓山・聖嚴法師經典講座",
      featured: false,
      description: "接續卷一深入剖析《楞嚴經》卷二全48集，完整展開「十番顯見」、別業妄見與同分妄見、以及五陰六入十二處十八界本如來藏妙真如性。",
      highlights: [
        "完整48集詳釋「十番顯見」與不生不滅之見性",
        "結合漢傳禪修經驗印證如來藏妙義"
      ],
      youtubeSearchQuery: "聖嚴法師 楞嚴經講要 卷二"
    },
    {
      id: "shengyen-shurangama-v3",
      title: "《楞嚴經》講要－卷三（官方全4集）",
      masterId: "shengyen",
      sutraId: "shurangama",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PL-J5pP_ptFRDQBuW9S-Kk01noNIcR4ykh",
      episodeCount: 4,
      level: "深度研學",
      year: "法鼓山・聖嚴法師經典講座",
      featured: false,
      description: "聖嚴法師《楞嚴經》講要卷三精要4集，探討七大（地水火風空見識）周遍法界之妙理。",
      highlights: [
        "貫通七大性真圓融、本如來藏之究竟義"
      ],
      youtubeSearchQuery: "聖嚴法師 楞嚴經講要 卷三"
    },
    {
      id: "shengyen-lotus",
      title: "《法華經》講記（官方全13集）",
      masterId: "shengyen",
      sutraId: "lotus",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PL370E572B7616FA01",
      episodeCount: 13,
      level: "經典必聽",
      year: "法鼓山・聖嚴法師經典講座",
      featured: true,
      description: "聖嚴法師宣講大乘經王《妙法蓮華經》十三品精華講記，包含火宅喻、窮子喻、常不輕菩薩品、如來神力品、藥王本事品與觀世音菩薩普門品等。",
      highlights: [
        "法鼓山官方完整13集，一次掌握《法華經》一佛乘精神",
        "詳解〈普門品〉與菩薩道悲智雙運的實踐"
      ],
      youtubeSearchQuery: "聖嚴法師 法華經講記"
    },
    {
      id: "shengyen-vimalakirti",
      title: "《維摩經》－六講（修行在紅塵・官方全6集）",
      masterId: "shengyen",
      sutraId: "vimalakirti",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PL5DE533B8FC1DB4DE",
      videoId: "mUEySYzSiHk",
      episodeCount: 6,
      level: "在家居士必聽",
      year: "法鼓山・聖嚴法師經典講座",
      featured: true,
      description: "聖嚴法師以《維摩詰所說經》闡發「心淨則佛土淨」的人間淨土思想，全六講分別探討社會關懷、福慧雙修、淨化人生、心靈環保、慈悲喜捨與人間淨土。",
      highlights: [
        "六講完整涵蓋：社會關懷、福慧雙修、淨化人生",
        "深入詮釋心靈環保、慈悲喜捨與建設人間淨土"
      ],
      youtubeSearchQuery: "聖嚴法師 維摩經 六講"
    },
    {
      id: "shengyen-wuliangshou",
      title: "《無量壽經》講記（官方全4集）",
      masterId: "shengyen",
      sutraId: "wuliangshou",
      sect: "dual",
      ddmHall: true,
      type: "playlist",
      playlistId: "PL-J5pP_ptFRDadfvH4TlbnYnX1GmuPZZU",
      episodeCount: 4,
      level: "禪淨雙融",
      year: "法鼓山・聖嚴法師經典講座",
      featured: false,
      description: "聖嚴法師以禪宗大師的宏闊視野講述淨土根本大經《無量壽經》，呈現法鼓山「禪淨雙融、既求生西方淨土亦建設人間淨土」的圓融觀點。",
      highlights: [
        "從法鼓山圓融視角認識阿彌陀佛願海與極樂莊嚴",
        "全4集精要明晰，極適合兼修禪淨者聆聽"
      ],
      youtubeSearchQuery: "聖嚴法師 無量壽經講記"
    },
    {
      id: "shengyen-ksitigarbha",
      title: "《地藏菩薩的大願法門》（官方全11集）",
      masterId: "shengyen",
      sutraId: "ksitigarbha",
      sect: "dual",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLC674CDB4CEA5A4B9",
      episodeCount: 11,
      level: "入門必聽",
      year: "法鼓山・聖嚴法師經典講座",
      featured: false,
      description: "聖嚴法師11集完整講述《地藏菩薩本願經》與地藏大願的精神，導正民間對地藏法門的迷思，將地藏慈悲落實於懺悔感恩與日常行善。",
      highlights: [
        "正信解讀地藏菩薩大願與因果業力",
        "建立穩固的學佛善根與慈悲願力"
      ],
      youtubeSearchQuery: "聖嚴法師 地藏菩薩的大願法門"
    },
    {
      id: "shengyen-puxian",
      title: "《普賢菩薩行願讚》（官方全3集）",
      masterId: "shengyen",
      sutraId: "vimalakirti",
      sect: "dual",
      ddmHall: true,
      type: "playlist",
      playlistId: "PL37624E4853C19090",
      episodeCount: 3,
      level: "發願實踐",
      year: "法鼓山・聖嚴法師經典講座",
      featured: false,
      description: "闡釋《華嚴經・普賢菩薩行願品》十大願王（禮敬諸佛、稱讚如來乃至普皆迴向），並以十大願王導歸極樂與菩薩實踐。",
      highlights: [
        "全3集精粹講解普賢十大願王的日常修學法"
      ],
      youtubeSearchQuery: "聖嚴法師 普賢菩薩行願讚"
    },
    {
      id: "shengyen-talks",
      title: "聖嚴法師精選佛學講座集（官方全11集）",
      masterId: "shengyen",
      sutraId: "treatises",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PL-J5pP_ptFRDlMY4HDFPQZ0k4kX0TMCiq",
      episodeCount: 11,
      level: "各階段皆宜",
      year: "法鼓山・聖嚴法師經典講座",
      featured: false,
      description: "收錄聖嚴法師多場經典大型演講與生活佛法專題開示（官方11集精選清單），適合日常薰修與隨時反覆聆聽。",
      highlights: [
        "涵蓋禪修觀念、人間佛教與現代人心靈安頓"
      ],
      youtubeSearchQuery: "聖嚴法師講座"
    },

    // =========================================================================
    // 法鼓講堂 (@ddmtv03)：果暉法師（法鼓山方丈和尚）
    // =========================================================================
    {
      id: "guohui-badaren",
      title: "【法鼓講堂】安定身心之道：《八大人覺經》（全4集）",
      masterId: "guo-hui",
      sutraId: "vimalakirti",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLDuDoO_3m4cb6wOM5ODZEP7AY9Vj0oJQy",
      episodeCount: 4,
      level: "入門必聽",
      year: "法鼓講堂特別講座・方丈和尚 果暉法師",
      featured: true,
      description: "法鼓山方丈和尚果暉法師於法鼓講堂主講《八大人覺經》，帶領大眾透過佛陀遺教的八大覺悟，在變動不安的時代中了解現象本質、境隨心轉、安定身心。",
      highlights: [
        "法鼓講堂官方完整4講清單，方丈和尚親自講授",
        "由淺入深解析無常、少欲、知足、精進與慈悲普度"
      ],
      youtubeSearchQuery: "法鼓講堂 果暉法師 安定身心之道 八大人覺經"
    },
    {
      id: "guohui-anapanasati",
      title: "【法鼓講堂】次第禪觀——以安般法門為主（全3集）",
      masterId: "guo-hui",
      sutraId: "treatises",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLDuDoO_3m4cZG6N3fFCDIDxocBNvd1Ci9",
      episodeCount: 3,
      level: "禪修實作",
      year: "法鼓講堂・果暉法師",
      featured: false,
      description: "果暉法師專精安般法門（數息觀與呼吸禪觀），於法鼓講堂三講系統介紹次第禪觀修學脈絡，幫助禪修初學者與進階者深化靜坐根基。",
      highlights: [
        "系統講解安般守意（呼吸法門）與次第禪觀",
        "可立即配合日常靜坐實踐，體驗禪悅清涼"
      ],
      youtubeSearchQuery: "法鼓講堂 果暉法師 次第禪觀 安般法門"
    },

    // =========================================================================
    // 法鼓講堂 (@ddmtv03)：果醒法師（法鼓山資深禪修導師）
    // =========================================================================
    {
      id: "guoxing-lengyan-chanxin",
      title: "【法鼓講堂】楞嚴禪心（全5集）",
      masterId: "guo-xing",
      sutraId: "shurangama",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLDuDoO_3m4cbiX4Oj0fi7H59XJMPE0ZfX",
      episodeCount: 5,
      level: "禪修必聽",
      year: "法鼓講堂特別講座・果醒法師",
      featured: true,
      description: "果醒法師於法鼓講堂主講之《楞嚴禪心》五講，直探《楞嚴經》「真心」與「禪修用功」的密合之處，指導現代人如何在壓力與逆境中安住清明覺性。",
      highlights: [
        "將《楞嚴經》深理轉化為當下可用的禪心工夫",
        "法鼓講堂人氣極高之禪修經典專題（全5集）"
      ],
      youtubeSearchQuery: "法鼓講堂 果醒法師 楞嚴禪心"
    },
    {
      id: "guoxing-lengyan-yuanjue",
      title: "【法鼓講堂】楞嚴與圓覺（全5集）",
      masterId: "guo-xing",
      sutraId: "shurangama",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLDuDoO_3m4cYWWJbWg0Mo1F_CQfF6TcjO",
      episodeCount: 5,
      level: "進階禪學",
      year: "法鼓講堂・果醒法師",
      featured: false,
      description: "果醒法師會通《大佛頂首楞嚴經》與《大方廣圓覺經》兩大禪宗根本大典，說明「奢摩他、三摩鉢提、禪那」三種觀行與如來圓覺妙心的修證次第。",
      highlights: [
        "對照《楞嚴經》與《圓覺經》的修行核心架構",
        "釐清破妄顯真與離幻即覺的禪修關鍵"
      ],
      youtubeSearchQuery: "法鼓講堂 果醒法師 楞嚴與圓覺"
    },
    {
      id: "guoxing-mozhao-huatou",
      title: "【法鼓講堂】楞嚴與默照話頭（全4集）",
      masterId: "guo-xing",
      sutraId: "treatises",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLDuDoO_3m4caiMywEjzWKKtu-21GtNVjB",
      episodeCount: 4,
      level: "實修進階",
      year: "法鼓講堂・果醒法師",
      featured: true,
      description: "深入結合《楞嚴經》心法與漢傳禪宗兩大實修利器——曹洞宗「默照禪」與臨濟宗「話頭禪」，解答禪修者在參話頭、修默照過程中的常見瓶頸。",
      highlights: [
        "法鼓山中華禪「默照」與「話頭」雙脈實修指南",
        "以《楞嚴經》印證禪堂實際用功體驗"
      ],
      youtubeSearchQuery: "法鼓講堂 果醒法師 楞嚴與默照話頭"
    },
    {
      id: "guoxing-shenhui",
      title: "【法鼓講堂】神會禪師的悟境（全4集）",
      masterId: "guo-xing",
      sutraId: "liuzu",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLDuDoO_3m4cYovakLGv2YXQZ6aHOUmHnH",
      episodeCount: 4,
      level: "禪宗祖師",
      year: "法鼓講堂・果醒法師",
      featured: false,
      description: "深入六祖惠能大師門下荷澤神會禪師之頓悟思想與「知之一字，眾妙之門」，探索南宗禪如何承先啟後、照亮漢傳禪宗史。",
      highlights: [
        "接續《六祖壇經》脈絡，解析荷澤神會禪師悟境",
        "釐清「無念為宗」與靈知不昧的實修體會"
      ],
      youtubeSearchQuery: "法鼓講堂 果醒法師 神會禪師的悟境"
    },
    {
      id: "guoxing-huayan",
      title: "【法鼓講堂】華嚴心詮與禪（全3集）",
      masterId: "guo-xing",
      sutraId: "treatises",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLDuDoO_3m4cYJE2yNby0ZJBBN-CuYHqKm",
      episodeCount: 3,
      level: "進階禪學",
      year: "法鼓講堂・果醒法師",
      featured: false,
      description: "從華嚴宗「法界緣起、事事無礙」的心性詮釋切入禪宗實修，領悟華嚴大教與當下禪心的圓融無礙。",
      highlights: [
        "探索華嚴一真法界與禪宗明心見性的交會"
      ],
      youtubeSearchQuery: "法鼓講堂 果醒法師 華嚴心詮與禪"
    },
    {
      id: "guoxing-baojing",
      title: "【法鼓講堂】寶鏡無境（全4集）",
      masterId: "guo-xing",
      sutraId: "treatises",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLDuDoO_3m4cZFriGdDPXITHjRdYnR-Htt",
      episodeCount: 4,
      level: "曹洞禪法",
      year: "法鼓講堂・果醒法師",
      featured: false,
      description: "深入詮釋曹洞宗洞山良价禪師《寶鏡三昧》「如是之法，佛祖密付」的禪門精髓，體驗如明鏡照物而無執著的自在境地。",
      highlights: [
        "直探曹洞宗核心經典《寶鏡三昧》與默照心要"
      ],
      youtubeSearchQuery: "法鼓講堂 果醒法師 寶鏡無境"
    },

    // =========================================================================
    // 法鼓講堂 (@ddmtv03)：果徹法師
    // =========================================================================
    {
      id: "guoche-liuzu",
      title: "【法鼓講堂】《六祖壇經》與無相頌（全4集）",
      masterId: "guo-che",
      sutraId: "liuzu",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLDuDoO_3m4caEDAr4k6ldGO_XsWhrSKVZ",
      episodeCount: 4,
      level: "入門至進階",
      year: "法鼓講堂・果徹法師",
      featured: true,
      description: "果徹法師於法鼓講堂精解《六祖壇經》最膾炙人口的〈無相頌〉，剖析「心平何勞持戒，行直何用修禪」之真實義，破除口頭禪誤解、建立正信禪行。",
      highlights: [
        "逐句深入《六祖壇經》〈無相頌〉核心法義",
        "教導如何在俗世生活中落實無相、平直之心"
      ],
      youtubeSearchQuery: "法鼓講堂 果徹法師 六祖壇經 無相頌"
    },
    {
      id: "guoche-madhyamaka",
      title: "【法鼓講堂】中觀的智慧（全4集）",
      masterId: "guo-che",
      sutraId: "vimalakirti",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLDuDoO_3m4cYLZNucR5xBKOnvN1GtXunW",
      episodeCount: 4,
      level: "般若空觀",
      year: "法鼓講堂・果徹法師",
      featured: false,
      description: "果徹法師系統導讀龍樹菩薩「緣起性空、不落二邊」的中觀智慧，協助學佛者打通《金剛經》、《心經》與禪宗空性的理論根基。",
      highlights: [
        "清晰釐清「空不是什麼都沒有」，建立緣起中道正見"
      ],
      youtubeSearchQuery: "法鼓講堂 果徹法師 中觀的智慧"
    },
    {
      id: "guoche-42chapters",
      title: "【法鼓講堂】修行法門的精華錄——《四十二章經講記》選讀（全4集）",
      masterId: "guo-che",
      sutraId: "vimalakirti",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLDuDoO_3m4ca3ytuH3J7Jp7H9tf9CI_kB",
      episodeCount: 4,
      level: "初學推薦",
      year: "法鼓講堂・果徹法師",
      featured: false,
      description: "導讀漢傳佛教第一部譯經《四十二章經》及聖嚴法師講記精選，涵蓋出離、布施、忍辱、精進與斷欲修道等佛法根本要義。",
      highlights: [
        "最適合初學者建立完整漢傳修行基礎的精華選讀"
      ],
      youtubeSearchQuery: "法鼓講堂 果徹法師 四十二章經"
    },
    {
      id: "guoche-daogan",
      title: "【法鼓講堂】《大乘稻稈經》（全5集）",
      masterId: "guo-che",
      sutraId: "vimalakirti",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLDuDoO_3m4cahg1AADV5vmubWn4eg1JfX",
      episodeCount: 5,
      level: "經論進階",
      year: "法鼓講堂・果徹法師",
      featured: false,
      description: "以「見緣起即見法，見法即見佛」為核心，五堂課完整講述《大乘稻稈經》內外緣起法理。",
      highlights: [
        "深入掌握十二因緣與大乘緣起觀照法"
      ],
      youtubeSearchQuery: "法鼓講堂 果徹法師 大乘稻稈經"
    },
    {
      id: "guoche-37factors",
      title: "【法鼓講堂】三十七道品（全3集）",
      masterId: "guo-che",
      sutraId: "treatises",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLDuDoO_3m4cbrki8glsMfxW0ipJjreafb",
      episodeCount: 3,
      level: "基礎實修",
      year: "法鼓講堂・果徹法師",
      featured: false,
      description: "統攝四念處、四正勤、四如意足、五根、五力、七覺支與八正道，三講完整建立佛法解脫道修學藍圖。",
      highlights: [
        "完整鳥瞰三十七道品之實修次第與日常運用"
      ],
      youtubeSearchQuery: "法鼓講堂 果徹法師 三十七道品"
    },

    // =========================================================================
    // 法鼓講堂 (@ddmtv03)：惠敏法師
    // =========================================================================
    {
      id: "huimin-lotus",
      title: "【法鼓講堂】「佛傳」與《法華經》（全4集）",
      masterId: "hui-min",
      sutraId: "lotus",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLDuDoO_3m4calDPao37lgHmfKpxJ1arLw",
      episodeCount: 4,
      level: "經典導讀",
      year: "法鼓講堂・惠敏法師",
      featured: true,
      description: "法鼓山首座惠敏法師從佛陀生平「佛傳」脈絡切入《妙法蓮華經》，深入闡釋釋迦牟尼佛出世本懷與大乘《法華經》的宗教情懷。",
      highlights: [
        "結合佛傳歷史與經教義理，視角新穎且深刻",
        "法鼓講堂官方完整4講清單"
      ],
      youtubeSearchQuery: "法鼓講堂 惠敏法師 佛傳 法華經"
    },
    {
      id: "huimin-yogacara",
      title: "【法鼓講堂】《瑜伽師地論》導讀（全3集）",
      masterId: "hui-min",
      sutraId: "vimalakirti",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLDuDoO_3m4ca19HAwiOeQOsg51qnyphF9",
      episodeCount: 3,
      level: "禪觀論典",
      year: "法鼓講堂・惠敏法師",
      featured: false,
      description: "惠敏法師為唯識與瑜伽行派權威，以三講提綱挈領導讀彌勒菩薩大論《瑜伽師地論》，剖析禪定修習、心理運作與菩薩行地。",
      highlights: [
        "深入淺出掌握唯識禪觀大論《瑜伽師地論》核心架構"
      ],
      youtubeSearchQuery: "法鼓講堂 惠敏法師 瑜伽師地論"
    },
    {
      id: "huimin-brain",
      title: "【法鼓講堂】佛教的心識論與腦科學（全4集）",
      masterId: "hui-min",
      sutraId: "treatises",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLDuDoO_3m4cat5kgQiajG_bhZ6avlrgJQ",
      episodeCount: 4,
      level: "跨界禪學",
      year: "法鼓講堂・惠敏法師",
      featured: false,
      description: "結合現代神經科學、腦科學研究與佛教心識理論、禪修正念訓練，科學化印證禪修對身心的深遠轉化力量。",
      highlights: [
        "現代知識份子最喜愛的佛法與腦科學對話系列"
      ],
      youtubeSearchQuery: "法鼓講堂 惠敏法師 心識論 腦科學"
    },

    // =========================================================================
    // 法鼓講堂 (@ddmtv03)：常寬法師・果鏡法師・法鼓講堂法師群
    // =========================================================================
    {
      id: "changkuan-anxin",
      title: "【法鼓講堂】安心方程式（全4集）",
      masterId: "chang-kuan",
      sutraId: "treatises",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLDuDoO_3m4cbt4ahdlx9VyPNaBtadl7QV",
      episodeCount: 4,
      level: "生活安心",
      year: "法鼓講堂特別講座・常寬法師",
      featured: true,
      description: "常寬法師以生動貼近日常的語言分享法鼓山「面對它、接受它、處理它、放下它」與禪修安心法門，幫助現代人化解焦慮與無常恐懼。",
      highlights: [
        "將聖嚴師父心靈環保與生活禪化為四堂實用安心課"
      ],
      youtubeSearchQuery: "法鼓講堂 常寬法師 安心方程式"
    },
    {
      id: "guojing-guanyin",
      title: "【法鼓講堂】觀音妙智（全4集）",
      masterId: "guo-jing",
      sutraId: "heart",
      sect: "dual",
      ddmHall: true,
      type: "playlist",
      playlistId: "PL511DC453F7FE54F3",
      episodeCount: 4,
      level: "觀音法門",
      year: "法鼓講堂・果鏡法師",
      featured: false,
      description: "果鏡法師深入解析觀世音菩薩之慈悲與般若妙智（結合《心經》、《普門品》與耳根圓通），引導大眾學習觀音菩薩自在觀照、聞聲救苦的精神。",
      highlights: [
        "四講完整認識觀音法門的智慧與慈悲雙運"
      ],
      youtubeSearchQuery: "法鼓講堂 果鏡法師 觀音妙智"
    },
    {
      id: "ddm-shengyen-pureland",
      title: "【法鼓講堂】《聖嚴法師教淨土法門》導讀（果舫法師・全4集）",
      masterId: "ddm-sangha",
      sutraId: "treatises",
      sect: "dual",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLDuDoO_3m4cZAmvZ1jyXCnq4vEimSGkye",
      episodeCount: 4,
      level: "禪淨雙融",
      year: "法鼓講堂・果舫法師主講",
      featured: true,
      description: "由果舫法師系統導讀聖嚴法師重要著作《聖嚴法師教淨土法門》，深入闡述法鼓山如何以禪修的安定覺照配合念佛法門，成就人間淨土與彌陀淨土。",
      highlights: [
        "連接禪宗法鼓山與淨土念佛法門的最佳橋樑（全4集）"
      ],
      youtubeSearchQuery: "法鼓講堂 聖嚴法師教淨土法門 果舫法師"
    },
    {
      id: "ddm-quanji-5",
      title: "【法鼓講堂】《法鼓全集》導讀(5)：修行指導（話頭、默照、淨土・全4集）",
      masterId: "ddm-sangha",
      sutraId: "treatises",
      sect: "dual",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLDuDoO_3m4cZSY9ZGjwwL6L-pdYYe6LoI",
      episodeCount: 4,
      level: "實修總覽",
      year: "法鼓講堂・果徹法師／果鏡法師等聯合主講",
      featured: false,
      description: "法鼓山僧團法師群聯合導讀《法鼓全集》修行指導篇，包含淨土法門（果鏡法師）、話頭與默照禪法（果徹法師）等實修核心。",
      highlights: [
        "一次掌握聖嚴法師三大核心實修法門：默照、話頭、淨土"
      ],
      youtubeSearchQuery: "法鼓講堂 法鼓全集 導讀 修行指導"
    },
    {
      id: "ddm-quanji-6",
      title: "【法鼓講堂】《法鼓全集》導讀(6)：生活實踐（全4集）",
      masterId: "ddm-sangha",
      sutraId: "treatises",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLDuDoO_3m4cbgLji_YwCHRUG5OLwS21vN",
      episodeCount: 4,
      level: "生活禪",
      year: "法鼓講堂・法鼓山法師群主講",
      featured: false,
      description: "導讀《法鼓全集》生活實踐系列，帶領大眾將佛法智慧運用於日常工作、家庭倫理與生命關懷之中。",
      highlights: [
        "落實法鼓山「心靈環保、生活環保、禮儀環保、自然環保」"
      ],
      youtubeSearchQuery: "法鼓講堂 法鼓全集 導讀 生活實踐"
    },
    {
      id: "ddm-quanji-4",
      title: "【法鼓講堂】《法鼓全集》導讀(4)：三學精進（全5集）",
      masterId: "ddm-sangha",
      sutraId: "treatises",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLDuDoO_3m4cYyRuOGGq4G5u8iImSnwYNa",
      episodeCount: 5,
      level: "戒定慧三學",
      year: "法鼓講堂・法鼓山法師群主講",
      featured: false,
      description: "法鼓山法師群系統導讀戒、定、慧三無漏學在《法鼓全集》中的完整開展，打好漢傳佛教修行的深厚根基。",
      highlights: [
        "全5集完整導讀戒學、定學、慧學的現代實踐"
      ],
      youtubeSearchQuery: "法鼓講堂 法鼓全集 導讀 三學精進"
    },
    {
      id: "ddm-quanji-2",
      title: "【法鼓講堂】《法鼓全集》導讀(2)：認識聖嚴師父與法鼓山（全5集）",
      masterId: "ddm-sangha",
      sutraId: "treatises",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLDuDoO_3m4cYM6H_NoHOs96cWyM9NBY-W",
      episodeCount: 5,
      level: "法脈入門",
      year: "法鼓講堂・常寬法師等法師群主講",
      featured: false,
      description: "透過《法鼓全集》導讀認識聖嚴法師一生的行誼、學思歷程與法鼓山漢傳禪佛教之精神理念。",
      highlights: [
        "深入認識聖嚴法師法脈傳承與法鼓山宗風（全5集）"
      ],
      youtubeSearchQuery: "法鼓講堂 認識聖嚴師父 法鼓全集"
    },
    {
      id: "ddm-quanji-2020",
      title: "【法鼓講堂】《法鼓全集2020紀念版》導讀（果毅法師・全3集）",
      masterId: "ddm-sangha",
      sutraId: "treatises",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLDuDoO_3m4cb7NLXXJH87zoWnOrft9is8",
      episodeCount: 3,
      level: "導讀指引",
      year: "法鼓講堂・果毅法師主講",
      featured: false,
      description: "果毅法師為大眾導覽《法鼓全集2020紀念版》之編纂架構與閱讀門徑，幫助學人有條不紊地探索聖嚴師父畢生法寶。",
      highlights: [
        "快速掌握《法鼓全集》百餘冊經典著作的閱讀地圖"
      ],
      youtubeSearchQuery: "法鼓講堂 果毅法師 法鼓全集2020"
    },

    // =========================================================================
    // 淨空老法師 (淨土宗)
    // =========================================================================
    {
      id: "chinkung-dajing-2014",
      title: "《淨土大經科註》（2014第四回・無量壽經）",
      masterId: "chin-kung",
      sutraId: "wuliangshou",
      sect: "pureland",
      type: "playlist",
      playlistId: "PLS1qGEdEAca2jcTmDhoIl6PfPEbupGjLM",
      episodeCount: 370,
      level: "深度研學",
      year: "2014年第四回宣講",
      featured: true,
      description: "淨空老法師晚年最具代表性之《大乘無量壽經》圓滿細講，依據黃念祖老居士《大經科註》逐句剖析，圓融華嚴、法華與淨土一乘了義大法。",
      highlights: [
        "晚年爐火純青之淨土大經系統講記",
        "融合印光、蕅益、善導諸祖與黃念祖老居士註解",
        "支援依集數快速跳轉與自動記憶上次收聽集數"
      ],
      youtubeSearchQuery: "淨空法師 淨土大經科註 2014 播放清單"
    },
    {
      id: "chinkung-amitabha-yaojie",
      title: "《佛說阿彌陀經要解》（1993加州迪安薩大學・全48集）",
      masterId: "chin-kung",
      sutraId: "amitabha",
      sect: "pureland",
      type: "playlist",
      playlistId: "PL0MMDkWhLtbmD5Jw9DAcgdZ3rObcIgZ0I",
      episodeCount: 48,
      level: "入門至進階",
      year: "1993年美國加州宣講",
      featured: true,
      description: "印光大師讚歎蕅益大師《彌陀要解》「即使古佛再來，亦不能加其上」。淨空法師此套48集經典演講神采奕奕、條理清晰，是認識淨土宗信願持名的必聽佳作。",
      highlights: [
        "全48集篇幅精煉，最適合系統完整聽完",
        "詳解蕅益大師「信、願、行」三資糧精髓",
        "明辨事持與理持、極樂世界四土圓融之理"
      ],
      youtubeSearchQuery: "淨空法師 阿彌陀經要解 48集"
    },
    {
      id: "chinkung-dajing-2010",
      title: "《淨土大經解演義》（2010版・全600集）",
      masterId: "chin-kung",
      sutraId: "wuliangshou",
      sect: "pureland",
      type: "playlist",
      playlistId: "PLS1qGEdEAca3Ardcgo82gCm6D7rP_6w4g",
      episodeCount: 600,
      level: "深度長修",
      year: "2010–2011年香港佛陀教育協會",
      featured: false,
      description: "依據黃念祖老居士《佛說大乘無量壽莊嚴清淨平等覺經解》展開之600集鉅作，博引佛門經論與聖賢教誨，適合每日定課一集、長年薰修。",
      highlights: [
        "全600集完整大部頭，支援每50集分區瀏覽",
        "每日定課一集，徹底建立淨土正知正見"
      ],
      youtubeSearchQuery: "淨空法師 淨土大經解演義 播放清單"
    },
    {
      id: "chinkung-dajing-2012",
      title: "《淨土大經科註》（2012版・無量壽經）",
      masterId: "chin-kung",
      sutraId: "wuliangshou",
      sect: "pureland",
      type: "playlist",
      playlistId: "PLS1qGEdEAca1pAISnsaIoWNkkji_UQy0k",
      episodeCount: 500,
      level: "深度長修",
      year: "2012年香港宣講",
      featured: false,
      description: "淨空老法師依據科判脈絡講解《大乘無量壽經》，層次井然，闡發「發菩提心，一向專念」之核心修學綱領。",
      highlights: [
        "依嚴謹科判逐段深入經文脈絡",
        "強調「一門深入，長時薰修」之修學次第"
      ],
      youtubeSearchQuery: "淨空法師 淨土大經科註 2012 播放清單"
    },
    {
      id: "chinkung-wuliangshou-early",
      title: "《無量壽經》早期經典講記（新加坡／澳洲時期）",
      masterId: "chin-kung",
      sutraId: "wuliangshou",
      sect: "pureland",
      type: "playlist",
      playlistId: "PLE87CC70AE38DF83A",
      episodeCount: 60,
      level: "入門必聽",
      year: "新加坡／澳洲早期宣講",
      featured: false,
      description: "淨空法師中壯年時期講述之《無量壽經》精要版本，節奏明快、重點突出，特別適合初次接觸《無量壽經》的蓮友建立全經鳥瞰。",
      highlights: [
        "篇幅適中，比600集演義更易於初學者完整圓滿",
        "早期經典錄影，語氣懇切、直指念佛要領"
      ],
      youtubeSearchQuery: "淨空法師 無量壽經 新加坡 播放清單"
    },
    {
      id: "chinkung-ksitigarbha",
      title: "《地藏菩薩本願經》講記（1998新加坡・全51集）",
      masterId: "chin-kung",
      sutraId: "ksitigarbha",
      sect: "pureland",
      type: "playlist",
      playlistId: "PLkg6HpSCyjIpwk9uPmQJXT3jhGtWVhUp0",
      episodeCount: 51,
      level: "初學必聽",
      year: "1998年新加坡淨宗學會",
      featured: true,
      description: "淨空法師於新加坡居士林宣講之經典51集《地藏經》，從孝親尊師與深信因果切入，將《地藏經》定位為學佛與修學淨土的根本築基。",
      highlights: [
        "全51集結構完整，廣受初學佛友推崇",
        "詳解孝道、因果報應、懺悔滅罪與超度之正理"
      ],
      youtubeSearchQuery: "淨空法師 地藏菩薩本願經 51集"
    },
    {
      id: "chinkung-diamond",
      title: "《金剛經講記》（1995新加坡・依江味農講義）",
      masterId: "chin-kung",
      sutraId: "diamond",
      sect: "dual",
      type: "playlist",
      playlistId: "PLkg6HpSCyjIq1QDnmddBtiPHtKSJJIh57",
      episodeCount: 120,
      level: "進階研學",
      year: "1995年新加坡居士林",
      featured: false,
      description: "依據近代大德江味農居士《金剛經講義》深入剖析，將般若「離一切相，即一切法」之智慧導歸淨土念佛，示現「教宗般若，行歸彌陀」之大乘風範。",
      highlights: [
        "以般若智慧破除執著，助益念佛功夫成片",
        "融會江味農居士畢生治經心血"
      ],
      youtubeSearchQuery: "淨空法師 金剛經講記 新加坡 播放清單"
    },

    // =========================================================================
    // 宣化上人 (禪宗溈仰宗・禪淨兼弘)
    // =========================================================================
    {
      id: "hsuanhua-shurangama",
      title: "《大佛頂首楞嚴經淺釋》（1968三藩市講堂全集）",
      masterId: "hsuan-hua",
      sutraId: "shurangama",
      sect: "dual",
      type: "playlist",
      playlistId: "PLkg6HpSCyjIrcT6KZvTVjry2SEKEvV5oe",
      episodeCount: 107,
      level: "經典大部",
      year: "1968年美國三藩市佛教講堂",
      featured: true,
      description: "宣化上人開創美國楞嚴暑假講修班之不朽法寶！上人以直指人心、嚴持戒律的禪門家風逐句淺釋《楞嚴經》，是修學楞嚴大定與辨明五十陰魔的無上指南。",
      highlights: [
        "「楞嚴經在，佛法就在」——上人一生最重視之根本大經",
        "直白樸實卻字字珠璣，含攝七處徵心、楞嚴咒與五十陰魔"
      ],
      youtubeSearchQuery: "宣化上人 大佛頂首楞嚴經淺釋 播放清單"
    },
    {
      id: "hsuanhua-ksitigarbha",
      title: "《地藏菩薩本願經淺釋》（4K高清影音優化版）",
      masterId: "hsuan-hua",
      sutraId: "ksitigarbha",
      sect: "dual",
      type: "playlist",
      playlistId: "PLpJd3xvoJYHdb4It8HrhqFg8ds0obaP8J",
      episodeCount: 36,
      level: "入門必聽",
      year: "法界佛教總會影音優化版",
      featured: false,
      description: "經過現代音頻降噪與高畫質字幕優化之宣化上人《地藏經淺釋》系列，深入闡釋地藏菩薩大悲願力、三世因果與修行戒定慧之要領。",
      highlights: [
        "高清音畫優化，適合 Windows 10 電腦大螢幕舒心聞法",
        "上人以生動公案與因果事證，令聞者發起深切道心"
      ],
      youtubeSearchQuery: "宣化上人 地藏菩薩本願經淺釋 播放清單"
    },

    // =========================================================================
    // 慧律法師 (禪淨雙修)
    // =========================================================================
    {
      id: "huilu-shurangama",
      title: "《大佛頂首楞嚴經》完整講記合集",
      masterId: "hui-lu",
      sutraId: "shurangama",
      sect: "dual",
      type: "playlist",
      playlistId: "PLUOlQoTLnOezkmdx7e5pCTbkhZP27dsK5",
      episodeCount: 120,
      level: "核心大部",
      year: "高雄文殊講堂歷年宣講",
      featured: true,
      description: "慧律法師耗費數十年心血弘揚《楞嚴經》，包含〈楞嚴經總論〉、〈七處徵心〉、〈十番顯見〉、〈二十五圓通〉與〈五十陰魔〉，深入淺出、法喜充滿。",
      highlights: [
        "當代公認最生動透徹的《楞嚴經》白話講記之一",
        "極力強調建立佛法正見、破除著相執著"
      ],
      youtubeSearchQuery: "慧律法師 楞嚴經 播放清單"
    },
    {
      id: "huilu-liuzu",
      title: "《六祖大師法寶壇經》白話講解（第01集起）",
      masterId: "hui-lu",
      sutraId: "liuzu",
      sect: "chan",
      type: "video",
      videoId: "PMhWyGVofrA",
      episodeCount: 1,
      level: "入門至進階",
      year: "高雄文殊講堂",
      featured: false,
      description: "慧律法師以俐落明快的禪門機鋒剖析《六祖壇經》，直指六祖惠能大師「本來無一物」、「自性具足」之見性心法。內附一鍵前往完整後續集數清單。",
      highlights: [
        "破除對禪宗的神秘誤解，直顯平常心是道",
        "善用生活實例對照六祖法語，聽來酣暢淋漓"
      ],
      youtubeSearchQuery: "慧律法師 六祖壇經 播放清單"
    },
    {
      id: "huilu-diamond-lecture",
      title: "《金剛般若波羅蜜經》講解（大崗山吉祥精舍第01集）",
      masterId: "hui-lu",
      sutraId: "diamond",
      sect: "chan",
      type: "video",
      videoId: "lTKPgSNn2W8",
      episodeCount: 1,
      level: "入門推薦",
      year: "大崗山吉祥精舍",
      featured: false,
      description: "慧律法師闡發《金剛經》甚深般若空義，說明如何以空性智慧觀照人生逆境、降伏煩惱妄心，令修行人得大自在。",
      highlights: [
        "點破「應無所住而生其心」的實修關鍵",
        "由淺入深領悟緣起性空與離相無執"
      ],
      youtubeSearchQuery: "慧律法師 金剛經 講解 播放清單"
    },
    {
      id: "huilu-diamond-chant",
      title: "《金剛經》莊嚴領眾唱誦與讀誦共修合集",
      masterId: "hui-lu",
      sutraId: "diamond",
      sect: "dual",
      type: "playlist",
      playlistId: "PLpbsMW2RjOKCkqP8CMmmS8o99_cU_yCYD",
      videoId: "XWNV49hzf90",
      episodeCount: 12,
      level: "每日早晚課",
      year: "共修唱誦精選",
      featured: false,
      description: "收錄慧律法師莊嚴清亮的《金剛經》領眾唱誦（約30分鐘完整共修版）與經典讀誦合輯，極適合用於居家每日定課共修、沉澱心靈。",
      highlights: [
        "音聲莊嚴攝受，節奏穩定適合跟誦"
      ],
      youtubeSearchQuery: "慧律法師 金剛經 唱誦"
    },

    // =========================================================================
    // 淨界法師 (淨土宗・教觀並重)
    // =========================================================================
    {
      id: "jingjie-amitabha-yaojie",
      title: "《佛說阿彌陀經要解》精華導讀",
      masterId: "jing-jie",
      sutraId: "amitabha",
      sect: "pureland",
      type: "playlist",
      playlistId: "PLbHDOn5U0Fa1kBO--QJF54ePp_Ht1u08H",
      videoId: "1rIaufDt1D4",
      episodeCount: 32,
      level: "入門必聽",
      year: "淨土教觀學苑／海外弘法系列",
      featured: true,
      description: "淨界法師以嚴謹的天台教觀與唯識架構導讀蕅益大師《彌陀要解》，闡明「厭離娑婆、欣求極樂」與「都攝六根、淨念相繼」之實修次第。",
      highlights: [
        "邏輯清晰、圖表化思維，徹底釐清淨土正見",
        "詳解「臨終正念」如何建立於平時的「理觀」"
      ],
      youtubeSearchQuery: "淨界法師 阿彌陀經要解 導讀 播放清單"
    },
    {
      id: "jingjie-shurangama",
      title: "《大佛頂首楞嚴經》完整講記（淨土教觀學苑）",
      masterId: "jing-jie",
      sutraId: "shurangama",
      sect: "dual",
      type: "playlist",
      playlistId: "PLzu_IlG_LARhUa4l0i8a4H9YkzX74mfW1",
      videoId: "frECdWJwNGE",
      episodeCount: 160,
      level: "深度系統",
      year: "淨土教觀學苑完整版",
      featured: true,
      description: "淨界法師代表鉅作！將《楞嚴經》「安住力、調伏力、引導力」三大修學核心與淨土法門深度融合，教導先破妄顯真、再以佛號直趨極樂。",
      highlights: [
        "極具系統性的《楞嚴經》現代詮釋（百餘集完整版）",
        "將「首楞嚴王三昧」轉化為每日面對逆境的觀照工夫"
      ],
      youtubeSearchQuery: "淨界法師 楞嚴經 播放清單"
    },
    {
      id: "jingjie-guanwuliangshou",
      title: "《佛說觀無量壽佛經》導讀",
      masterId: "jing-jie",
      sutraId: "guanwuliangshou",
      sect: "pureland",
      type: "playlist",
      playlistId: "PLzu_IlG_LARjY2DtDAPRKPqilqo53Xxap1",
      videoId: "vj0Wc2docRM",
      episodeCount: 24,
      level: "進階推薦",
      year: "淨土教觀學苑",
      featured: false,
      description: "深入導讀《觀無量壽佛經》之淨業三福、定善十三觀與散善三福九品，闡明如何透過觀想極樂依正莊嚴生起真切願力。",
      highlights: [
        "解析「是心作佛，是心是佛」之淨土心法",
        "詳述淨業三福如何作為往生極樂的穩固根基"
      ],
      youtubeSearchQuery: "淨界法師 觀無量壽佛經 導讀 播放清單"
    },
    {
      id: "jingjie-shiyilun",
      title: "《淨土十疑論》導讀與淨界法師弘法精華",
      masterId: "jing-jie",
      sutraId: "treatises",
      sect: "pureland",
      type: "playlist",
      playlistId: "PLbHDOn5U0Fa1b5ANv44HTuSoThVwGZ3cB",
      videoId: "7hRsi7Opa9R",
      episodeCount: 20,
      level: "解疑起信",
      year: "淨土教觀學苑／弘法精華",
      featured: false,
      description: "針對學佛者對淨土法門最常見的十大疑問，依據天台智者大師《淨土十疑論》逐一破疑生信。",
      highlights: [
        "以智者大師十大問答直擊現代人對淨土的常見疑惑"
      ],
      youtubeSearchQuery: "淨界法師 淨土十疑論 導讀"
    },

    // =========================================================================
    // 大安法師 (廬山東林寺・淨土宗)
    // =========================================================================
    {
      id: "daan-wuliangshou",
      title: "《佛說無量壽經》述義（廬山東林寺・全96講）",
      masterId: "da-an",
      sutraId: "wuliangshou",
      sect: "pureland",
      type: "playlist",
      playlistId: "PLemnnLzaQQygnUalJHPrRi1QzyGXzl7tT",
      episodeCount: 96,
      level: "系統研學",
      year: "2020–2024年廬山東林寺僧團宣講",
      featured: true,
      description: "大安法師於淨土宗發源地廬山東林寺為常住僧團系統宣講康僧鎧譯本《佛說無量壽經》，全96講字字精審，法義醇厚莊嚴。",
      highlights: [
        "依曹魏康僧鎧原譯本逐句深入述義（全96講完整清單）",
        "詳釋阿彌陀佛四十八大願與極樂淨土之不可思議功德"
      ],
      youtubeSearchQuery: "大安法師 佛說無量壽經 述義 96講"
    },
    {
      id: "daan-yuanzhongchao",
      title: "《阿彌陀經略解圓中鈔》（東林淨土學院・全53講）",
      masterId: "da-an",
      sutraId: "amitabha",
      sect: "pureland",
      type: "playlist",
      playlistId: "PLemnnLzaQQyiLYeQgVEjITOR-WqF0_tSO",
      episodeCount: 53,
      level: "進階深造",
      year: "東林淨土學院研習班",
      featured: false,
      description: "依據明代天台高僧幽溪傳燈大師《阿彌陀經略解圓中鈔》講述，全53講融會性具圓教與淨土實相。",
      highlights: [
        "深入明代四大註疏之一《圓中鈔》，難得一見的系統講記"
      ],
      youtubeSearchQuery: "大安法師 阿彌陀經 圓中鈔 53講"
    },

    // =========================================================================
    // 惟覺老和尚・星雲大師・慧淨法師・夢參老和尚
    // =========================================================================
    {
      id: "weichueh-chanqi",
      title: "惟覺老和尚禪七與佛法開示合集（含〈覺與迷〉）",
      masterId: "wei-chueh",
      sutraId: "treatises",
      sect: "chan",
      type: "playlist",
      playlistId: "PL_Xv67l7LDTj857nQ2X7k_cE8eW15e5vX",
      videoId: "Kt8wNYtN72M",
      episodeCount: 30,
      level: "實修禪法",
      year: "中台禪寺禪七法會開示",
      featured: true,
      description: "收錄中台禪寺開山祖師惟覺老和尚珍貴的禪七主七開示與中道思想專題（含經典名篇〈覺與迷〉），直指「師父說法、諸位聽法這念心」的當下安住工夫。",
      highlights: [
        "直白而極具力量的禪七現場開示原音重現",
        "深入闡述「堅住正念、隨順覺性」與中道實相觀"
      ],
      youtubeSearchQuery: "惟覺老和尚 禪七開示 播放清單"
    },
    {
      id: "hsingyun-classics-hub",
      title: "《六祖壇經偈頌大意》《金剛經大義》《心經》專區",
      masterId: "hsing-yun",
      sutraId: "liuzu",
      sect: "chan",
      type: "channel",
      externalUrl: "https://www.youtube.com/results?search_query=%E6%98%9F%E9%9B%B2%E5%A4%A7%E5%B8%AB+%E5%85%AD%E7%A5%96%E5%A3%87%E7%B6%93+%E9%87%91%E5%89%9B%E7%B6%93+%E5%85%A8%E9%9B%86",
      episodeCount: 30,
      level: "大眾入門",
      year: "佛光山／香港紅館／西來大學講座",
      featured: false,
      description: "彙整星雲大師講授《六祖壇經偈頌大意》、《金剛經大義》與《般若心經的生活觀》之 YouTube 官方與佛光山檢索入口。",
      highlights: [
        "涵蓋香港紅館大型佛學講座與西來大學心經系列",
        "支援一鍵前往 YouTube 並可隨時匯入清單至本平台"
      ],
      youtubeSearchQuery: "星雲大師 六祖壇經 金剛經 心經 全集"
    },
    {
      id: "huijing-shandao-hub",
      title: "《觀無量壽經》概說與善導大師淨土思想官方頻道",
      masterId: "hui-jing",
      sutraId: "guanwuliangshou",
      sect: "pureland",
      type: "channel",
      externalUrl: "https://www.youtube.com/@Plbamt/playlists",
      episodeCount: 40,
      level: "安心入門",
      year: "淨土宗官方頻道 (@Plbamt)",
      featured: false,
      description: "直達「淨土宗官方 YouTube 頻道 (@Plbamt)」播放清單總覽，完整收錄慧淨法師主講之《觀無量壽經》概說與善導大師思想專題。",
      highlights: [
        "完整呈現唐代善導大師「本願稱名、平生業成」淨土宗風",
        "多數官方影片附有清晰繁體中文 CC 字幕"
      ],
      youtubeSearchQuery: "慧淨法師 觀無量壽經 概說 播放清單"
    },
    {
      id: "mengcan-ksitigarbha-hub",
      title: "《地藏菩薩本願經》《金剛經》《阿彌陀經》百歲法音專區",
      masterId: "meng-can",
      sutraId: "ksitigarbha",
      sect: "dual",
      type: "channel",
      externalUrl: "https://www.youtube.com/results?search_query=%E5%A4%A2%E5%8F%83%E8%80%81%E5%92%8C%E5%B0%9A+%E5%9C%B0%E8%97%8F%E8%8F%A9%E8%96%A9%E6%9C%AC%E9%A1%98%E7%B6%93+%E6%92%AD%E6%94%BE%E6%B8%85%E5%96%AE",
      episodeCount: 37,
      level: "慈悲實修",
      year: "五台山普壽寺／雲居山真如禪寺",
      featured: false,
      description: "集結夢參老和尚於五台山普壽寺、雲居山真如禪寺宣講《地藏菩薩本願經》（37集）、《金剛經》八講與《佛說阿彌陀經》之 YouTube 檢索入口。",
      highlights: [
        "百歲高僧親證實修法語，樸實親切、攝受力深厚"
      ],
      youtubeSearchQuery: "夢參老和尚 地藏菩薩本願經 金剛經 阿彌陀經 播放清單"
    }
  ]
};
