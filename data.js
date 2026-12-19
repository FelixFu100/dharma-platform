/**
 * 法海津梁｜漢傳佛教影音藏經閣 — 核心資料庫
 * 涵蓋禪宗（法鼓山聖嚴法師、法鼓講堂法師群、見輝法師、佛光山）、淨土宗、禪淨雙修大德講經
 * 以及日常修持共修專區（念佛、楞嚴咒、漢傳大悲咒、早晚課、八十八佛、共修法會、法鼓山禪修、頌缽禪樂）
 */

window.DHARMA_DATA = {
  sects: [
    {
      id: "all",
      name: "全部宗派",
      shortName: "全宗",
      badgeClass: "sect-all",
      description: "總覽漢傳佛教禪宗、淨土宗、禪淨雙修講經與日常修持共修影音"
    },
    {
      id: "chan",
      name: "禪宗",
      shortName: "禪宗",
      badgeClass: "sect-chan",
      description: "直指人心，見性成佛——含法鼓山聖嚴法師、法鼓講堂諸位法師、見輝法師、佛光山等禪門法寶"
    },
    {
      id: "pureland",
      name: "淨土宗",
      shortName: "淨土宗",
      badgeClass: "sect-pureland",
      description: "信願持名，求生極樂——以淨土三經及諸祖論著、阿彌陀佛聖號念佛修持為依歸"
    },
    {
      id: "dual",
      name: "禪淨雙修",
      shortName: "禪淨雙修",
      badgeClass: "sect-dual",
      description: "有禪有淨土，猶如戴角虎——融通禪宗明心見性與淨土信願念佛，解行並重"
    }
  ],

  practiceGroups: [
    {
      id: "nianfo",
      icon: "📿",
      title: "念佛修持（阿彌陀佛・四字／六字聖號）",
      subtitle: "精選法鼓山、佛光山與淨土宗莊嚴梵唄，提供 10 分鐘、44 分鐘、1 小時、2 小時至 5 小時長時念佛音檔。"
    },
    {
      id: "shurangama-mantra",
      icon: "🔔",
      title: "持咒修持（楞嚴咒・漢傳大悲咒｜法鼓山／佛光山）",
      subtitle: "收錄佛光山梵唄與法鼓山僧團《大佛頂首楞嚴神咒》及漢傳《大悲咒》持誦版本。"
    },
    {
      id: "morning-evening",
      icon: "🌅",
      title: "早課・晚課（法鼓山・佛光山雙版本）",
      subtitle: "居家早晚定課一鍵共修：法鼓山大悲早課／阿彌陀經晚課／禮佛大懺悔文晚課，與佛光山楞嚴咒／普門品早課、阿彌陀經／藥師佛晚課。"
    },
    {
      id: "puja",
      icon: "🕯️",
      title: "線上共修與八十八佛大懺悔文（阿彌陀經・金剛經・藥師經・大悲懺）",
      subtitle: "集結法鼓山、佛光山《八十八佛大懺悔文》及各部經典線上共修法會，居家打開手機、平板或電腦即可同步跟誦。"
    },
    {
      id: "ddm-meditation",
      icon: "🧘",
      title: "法鼓山帶領禪修（八式動禪・放鬆引導・靜坐步驟）",
      subtitle: "法鼓山官方傳燈院與 DDMTV 帶領之立姿／坐姿八式動禪、心呼吸練習、四分鐘放鬆與完整上座止靜下座指引。"
    },
    {
      id: "zen-music",
      icon: "🎵",
      title: "禪修與學習背景音樂（頌缽・禪修輕音樂）",
      subtitle: "精選無干擾純西藏頌缽與靜心古箏禪樂，適合靜坐禪修、抄經閱讀、專心學習或睡前放鬆助眠。"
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
      keywords: ["惠能大師", "明心見性", "無相頌", "頓悟", "見輝法師", "聖嚴法師"]
    },
    {
      id: "diamond",
      title: "金剛般若波羅蜜經",
      shortTitle: "金剛經",
      category: "般若禪宗",
      sect: "chan",
      summary: "禪宗五祖弘忍與六祖惠能傳法印心要典，以「應無所住而生其心」、「凡所有相皆是虛妄」破除我法二執，直契般若實相。",
      keywords: ["應無所住", "離相布施", "般若空性", "金剛經寫經禪", "金剛經共修"]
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
      summary: "古德云「開悟的楞嚴」，全經由七處徵心、十番顯見展開如來藏妙真如性，含攝二十五圓通、楞嚴神咒與默照話頭禪修印證。",
      keywords: ["七處徵心", "十番顯見", "楞嚴禪心", "楞嚴百問", "秒懂楞嚴經", "楞嚴咒"]
    },
    {
      id: "huayan-yuanjue",
      title: "華嚴經・圓覺經與大乘起信論",
      shortTitle: "華嚴・圓覺・起信論",
      category: "圓頓大教",
      sect: "chan",
      summary: "收錄見輝法師《華嚴經》各卷簡說、《秒懂圓覺經》、《大乘起信論》及果醒法師《華嚴心詮與禪》、《楞嚴與圓覺》，直顯法界緣起與如來圓覺妙心。",
      keywords: ["華嚴經", "雲端華嚴", "圓覺經", "大乘起信論", "見輝法師", "一真法界"]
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
      keywords: ["維摩經", "八大人覺經", "四十二章經", "大乘稻稈經", "瑜伽師地論", "中觀"]
    },
    {
      id: "wuliangshou",
      title: "佛說大乘無量壽經",
      shortTitle: "無量壽經",
      category: "淨土三經",
      sect: "pureland",
      summary: "淨土宗根本大經，詳述阿彌陀佛因地法藏比丘發四十八大願、成就西方極樂世界依正莊嚴，以及眾生發菩提心、一向專念之往生正因。",
      keywords: ["四十八願", "極樂世界", "無量壽經述義", "大安法師", "聖嚴法師"]
    },
    {
      id: "amitabha",
      title: "佛說阿彌陀經",
      shortTitle: "阿彌陀經",
      category: "淨土三經",
      sect: "pureland",
      summary: "鳩摩羅什大師譯，言簡義豐，為漢傳早晚課必誦經典。蕅益大師《彌陀要解》譽為「佛佛道同，諸佛護念」，開示信願持名、執持名號之殊勝法門。",
      keywords: ["彌陀要解", "執持名號", "信願行", "圓中鈔", "阿彌陀經共修"]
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
      title: "地藏菩薩本願經與藥師經",
      shortTitle: "地藏經・藥師經",
      category: "消災延壽・孝道大願",
      sect: "dual",
      summary: "涵蓋《地藏菩薩本願經》（孝道因果、懺悔滅罪）與《藥師琉璃光如來本願功德經》（消災延壽、身心安樂）之講記與共修法會。",
      keywords: ["地藏經", "藥師經", "大願法門", "消災延壽", "藥師經共修"]
    },
    {
      id: "treatises",
      title: "禪修法門・法鼓全集與淨土論典",
      shortTitle: "禪修與祖師論典",
      category: "實修與導讀",
      sect: "dual",
      summary: "彙整法鼓講堂《法鼓全集》導讀、天台止觀《釋禪波羅蜜》、默照禪、話頭禪、安般禪觀、禪七開示、《聖嚴法師教淨土法門》與《淨土十疑論》等實修要訣。",
      keywords: ["法鼓講堂", "法鼓全集", "釋禪波羅蜜", "默照禪", "話頭禪", "淨土十疑論"]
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
      name: "法鼓山僧團／法鼓講堂",
      title: "果舫法師・果毅法師・常遠法師與傳燈院禪修中心",
      era: "法鼓講堂與共修",
      sect: "dual",
      group: "ddm",
      lineage: "中華禪法鼓宗僧團（禪淨雙融・共修帶領）",
      monastery: "台灣法鼓山・法鼓講堂／傳燈院",
      seal: "法鼓",
      bio: "彙集法鼓講堂《法鼓全集》系統導讀、《聖嚴法師教淨土法門》，以及法鼓山僧團與傳燈院帶領之八式動禪、靜坐引導、楞嚴早課、四字／六字念佛與大悲懺／阿彌陀經／金剛經／藥師經線上共修。",
      officialChannelUrl: "https://www.youtube.com/@ddmtv03/playlists",
      officialChannelName: "法鼓講堂官方頻道 (@ddmtv03)"
    },

    // ================== 見輝法師（寶嚴禪寺／圓道禪院・禪宗） ==================
    {
      id: "jian-hui",
      name: "見輝法師",
      title: "寶嚴禪寺開山住持／圓道禪院創辦人",
      era: "當代禪宗大德",
      sect: "chan",
      lineage: "禪宗・深研楞嚴・華嚴・圓覺・天台止觀",
      monastery: "台灣寶嚴禪寺／圓道禪院",
      seal: "見輝",
      bio: "當代深具影響力之禪宗弘法法師，講經風格明快生動、條理清晰且善用佛法心理學與現代實例。其「見輝法師閱藏居」完整收錄《六祖壇經通說》、《秒懂楞嚴經》、《楞嚴百問》、《金剛經》、《雲端華嚴》、《秒懂圓覺經》、《大乘起信論》與《釋禪波羅蜜》等高畫質字幕系列。",
      officialChannelUrl: "https://www.youtube.com/results?search_query=%E8%A6%8B%E8%BC%9D%E6%B3%95%E5%B8%AB%E9%96%B1%E8%97%8F%E5%B1%85",
      officialChannelName: "見輝法師閱藏居官方頻道"
    },

    // ================== 其他禪宗、淨土宗、禪淨雙修領袖級大德 ==================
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
      id: "hsing-yun",
      name: "星雲大師／佛光山梵唄",
      title: "佛光山開山祖師與佛光山梵唄讚頌團",
      era: "1927–2023",
      sect: "chan",
      lineage: "臨濟宗第四十八代傳人・人間佛教",
      monastery: "台灣高雄佛光山",
      seal: "佛光",
      bio: "提倡「人間佛教」，著述等身，以淺白生活化語言講述《六祖壇經》、《金剛經》、《心經》；佛光山梵唄讚頌團之《楞嚴神咒》、《金剛經》、《藥師經》與阿彌陀佛聖號唱誦亦莊嚴聞名全球。",
      officialChannelUrl: "https://www.youtube.com/results?search_query=%E4%BD%9B%E5%85%89%E5%B1%B1%E6%A2%B5%E5%94%84+%E6%98%9F%E9%9B%B2%E5%A4%A7%E5%B8%AB",
      officialChannelName: "佛光山／梵唄讚頌團影音"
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
    // 日常修持共修專區（念佛・楞嚴咒・共修法會・法鼓山帶領禪修）
    // =========================================================================
    {
      id: "practice-nianfo-4char",
      title: "【念佛修持】四字「阿彌陀佛」聖號共修合集（法鼓山・佛光山）",
      masterId: "ddm-sangha",
      sutraId: "daily-practice",
      sect: "pureland",
      ddmHall: true,
      practiceGroup: "nianfo",
      type: "collection",
      episodeCount: 4,
      level: "每日定課",
      year: "法鼓山 DDMTV・佛光山梵唄",
      featured: true,
      description: "收錄法鼓山四字「阿彌陀佛」聖號 10 分鐘、60 分鐘、2 小時完整版，以及佛光山梵唄〈回家〉阿彌陀佛聖號 2 小時版，依個人時間自由點選共修。",
      highlights: [
        "四字佛號明快攝心，適合日常散念、經行與長時念佛",
        "一鍵切換 10 分鐘短課、1 小時與 2 小時深修版本"
      ],
      episodes: [
        { title: "法鼓山 四字「阿彌陀佛」佛號誦念（10分鐘版）", videoId: "lbHBOmmYDmY", duration: "10:20", channel: "DDMTV法鼓山網路電視台" },
        { title: "法鼓山 四字「阿彌陀佛」佛號誦念（60分鐘版）", videoId: "XrwfLyc24a4", duration: "1:00:19", channel: "DDMTV法鼓山網路電視台" },
        { title: "法鼓山 四字「阿彌陀佛」佛號誦念（2小時版）", videoId: "AT06ryObOeI", duration: "2:00:00", channel: "DDMTV法鼓山網路電視台" },
        { title: "佛光山梵唄〈回家〉阿彌陀佛聖號（2小時05分）", videoId: "GNDgsaSlCGI", duration: "2:05:00", channel: "佛光山梵唄讚頌團-如是我聞" }
      ],
      youtubeSearchQuery: "四字阿彌陀佛 念佛 法鼓山 佛光山"
    },
    {
      id: "practice-nianfo-6char",
      title: "【念佛修持】六字「南無阿彌陀佛」聖號共修合集（法鼓山・佛光山・淨土宗）",
      masterId: "hui-jing",
      sutraId: "daily-practice",
      sect: "pureland",
      practiceGroup: "nianfo",
      type: "collection",
      episodeCount: 4,
      level: "每日定課",
      year: "法鼓山・佛光山・淨土宗台中念佛會",
      featured: true,
      description: "集結法鼓山香港道場、香港佛光道場（5 小時長時念佛）、佛光山心培法師自由調與淨土宗台中念佛會「南無阿彌陀佛」六字名號，聲調溫柔攝受、淨念相繼。",
      highlights: [
        "含 44 分鐘、22 分鐘與 5 小時不間斷長時念佛版本",
        "適合居家佛七、靜坐念佛或睡前安神聆聽"
      ],
      episodes: [
        { title: "法鼓山香港道場〈南無阿彌陀佛〉聖號", videoId: "tt-PR7Yg8bU", duration: "44:39", channel: "法鼓山香港道場" },
        { title: "香港佛光道場 淨念相繼〈南無阿彌陀佛〉（5小時念佛版）", videoId: "-nyg9XW8a2o", duration: "5:01:00", channel: "香港佛光道場" },
        { title: "佛光山心培法師〈南無阿彌陀佛〉自由調", videoId: "sWU87ZGRrcc", duration: "22:00", channel: "佛光山梵唄" },
        { title: "淨土宗台中念佛會 極樂梵音「南無阿彌陀佛」六字名號", videoId: "7UeZkRGIRrM", duration: "03:44", channel: "淨土宗台中念佛會" }
      ],
      youtubeSearchQuery: "六字南無阿彌陀佛 念佛 法鼓山 佛光山"
    },
    {
      id: "practice-lengyan-fgs",
      title: "【楞嚴神咒】佛光山梵唄《大佛頂首楞嚴神咒》（早晚課／三遍／完整版）",
      masterId: "hsing-yun",
      sutraId: "daily-practice",
      sect: "dual",
      practiceGroup: "shurangama-mantra",
      type: "collection",
      episodeCount: 3,
      level: "早課持誦",
      year: "佛光山梵唄讚頌團",
      featured: true,
      description: "收錄佛光山梵唄讚頌團經典《大佛頂首楞嚴神咒》三種常用修持版本：28 分鐘早晚課版、58 分鐘三遍持誦版與 1 小時 11 分鐘莊嚴完整版。",
      highlights: [
        "佛光山梵唄清亮莊嚴、字正腔圓，最適合跟誦學習",
        "內含單遍早課、三遍精進與長時持誦三種節奏"
      ],
      episodes: [
        { title: "佛光山梵唄 早晚課《大佛頂首楞嚴神咒》", videoId: "G_j8ShD7jgQ", duration: "28:00", channel: "佛光山梵唄讚頌團-如是我聞" },
        { title: "佛光山梵唄《楞嚴咒》（三遍精進版）", videoId: "bU3okf93qZs", duration: "58:00", channel: "佛光山梵唄讚頌團" },
        { title: "佛光山梵唄〈大佛頂首楞嚴神咒〉完整版", videoId: "xMPOD_tpa-I", duration: "1:10:58", channel: "佛光山梵唄讚頌團-如是我聞" }
      ],
      youtubeSearchQuery: "楞嚴咒 佛光山梵唄"
    },
    {
      id: "practice-lengyan-ddm",
      title: "【楞嚴神咒】法鼓山僧團《楞嚴咒》早課版",
      masterId: "ddm-sangha",
      sutraId: "daily-practice",
      sect: "chan",
      ddmHall: true,
      practiceGroup: "shurangama-mantra",
      type: "collection",
      episodeCount: 2,
      level: "早課持誦",
      year: "法鼓山 DDMTV・法鼓山僧團",
      featured: true,
      description: "收錄法鼓山僧團清淨攝心的《楞嚴咒早課》兩版影音（約 38 分鐘），完整呈現法鼓山叢林早課之莊嚴梵唄節奏。",
      highlights: [
        "法鼓山叢林早課原音重現，節拍沉穩安詳",
        "適合每日清晨隨僧團共修持誦《楞嚴咒》"
      ],
      episodes: [
        { title: "法鼓山 DDMTV《楞嚴咒早課》（2018 完整版）", videoId: "gHoF77sqBXw", duration: "38:50", channel: "DDMTV法鼓山網路電視台" },
        { title: "法鼓山僧團《楞嚴早課》清淨梵唄版", videoId: "iw97JbVsRNc", duration: "38:00", channel: "法鼓山僧團" }
      ],
      youtubeSearchQuery: "楞嚴咒 法鼓山 早課"
    },
    {
      id: "practice-puja-amitabha",
      title: "【共修法會】《佛說阿彌陀經》線上共修儀軌與念誦（法鼓山）",
      masterId: "ddm-sangha",
      sutraId: "daily-practice",
      sect: "pureland",
      ddmHall: true,
      practiceGroup: "puja",
      type: "collection",
      episodeCount: 2,
      level: "晚課共修",
      year: "DDMTV法鼓山網路電視台",
      featured: false,
      description: "收錄法鼓山官方《佛說阿彌陀經》完整共修儀軌（23 分鐘，含爐香讚、經文、往生咒、讚佛偈與迴向）及精簡純念誦版（12 分鐘）。",
      highlights: [
        "完整標準漢傳晚課儀軌，居家即可莊嚴共修",
        "另有 12 分鐘精簡念誦版，方便忙碌日定課不間斷"
      ],
      episodes: [
        { title: "法鼓山 誦念《阿彌陀經》完整儀軌", videoId: "iGKbccVrWnA", duration: "23:04", channel: "DDMTV法鼓山網路電視台" },
        { title: "法鼓山《阿彌陀經》純念誦版", videoId: "3dUZBzOhuqg", duration: "12:27", channel: "DDMTV法鼓山網路電視台" }
      ],
      youtubeSearchQuery: "法鼓山 阿彌陀經 共修"
    },
    {
      id: "practice-puja-diamond",
      title: "【共修法會】《金剛經》線上共修法會與莊嚴讀誦（法鼓山・佛光山・慧律法師）",
      masterId: "ddm-sangha",
      sutraId: "daily-practice",
      sect: "chan",
      ddmHall: true,
      practiceGroup: "puja",
      type: "collection",
      episodeCount: 4,
      level: "經典共修",
      year: "法鼓山・佛光山・文殊講堂",
      featured: true,
      description: "一次整合法鼓山《金剛經》念誦（26 分鐘）、佛光山梵唄讀誦（1 小時）、佛光山台北道場完整共修法會（近 2 小時）及慧律法師領眾唱誦版（30 分鐘）。",
      highlights: [
        "四大經典道場版本任選，從 25 分鐘日常讀誦到 2 小時完整法會皆備"
      ],
      episodes: [
        { title: "法鼓山《金剛般若波羅蜜經》清淨念誦", videoId: "RquHJ4jzXKs", duration: "25:58", channel: "DDMTV法鼓山網路電視台" },
        { title: "佛光山梵唄《金剛經》莊嚴讀誦版", videoId: "ATOWBwCcXgk", duration: "1:02:00", channel: "佛光山梵唄讚頌團-如是我聞" },
        { title: "佛光山台北道場《金剛經》線上共修法會", videoId: "tPze9NQtt2w", duration: "1:56:00", channel: "佛光山台北道場" },
        { title: "慧律法師《金剛經》領眾唱誦共修版", videoId: "XWNV49hzf90", duration: "30:00", channel: "文殊講堂共修" }
      ],
      youtubeSearchQuery: "金剛經 共修 法鼓山 佛光山"
    },
    {
      id: "practice-puja-medicine",
      title: "【共修法會】《藥師經》線上共修與消災延壽梵唄（法鼓山・佛光山）",
      masterId: "ddm-sangha",
      sutraId: "daily-practice",
      sect: "dual",
      ddmHall: true,
      practiceGroup: "puja",
      type: "collection",
      episodeCount: 3,
      level: "消災祈福",
      year: "法鼓山安和／溫哥華分院・佛光山梵唄",
      featured: true,
      description: "收錄法鼓山安和分院與溫哥華道場《藥師琉璃光如來本願功德經》線上共修（約 42 分鐘），以及佛光山梵唄《藥師經》莊嚴唱誦版（1 小時 4 分）。",
      highlights: [
        "適合為家人健康祈福、消災延壽與平日定課共修"
      ],
      episodes: [
        { title: "法鼓山安和分院《藥師經》線上共修法會", videoId: "Co5oCG33pc4", duration: "41:43", channel: "法鼓山安和分院" },
        { title: "法鼓山溫哥華道場《藥師經》網路共修", videoId: "tjtJEtK6_Vs", duration: "43:37", channel: "Dharma Drum Vancouver" },
        { title: "佛光山梵唄《藥師本願功德經》莊嚴讀誦", videoId: "Lzc_rK0aHDg", duration: "1:04:00", channel: "佛光山梵唄讚頌團-如是我聞" }
      ],
      youtubeSearchQuery: "藥師經 共修 法鼓山 佛光山"
    },
    {
      id: "practice-puja-other",
      title: "【共修法會】《大悲懺》《普門品》《地藏經》線上共修合集（法鼓山）",
      masterId: "ddm-sangha",
      sutraId: "daily-practice",
      sect: "dual",
      ddmHall: true,
      practiceGroup: "puja",
      type: "collection",
      episodeCount: 4,
      level: "懺悔祈願",
      year: "法鼓山官方頻道・香港道場・紫雲寺",
      featured: false,
      description: "完整收錄法鼓山線上《大悲懺》拜懺法會、法鼓山《普門品／大悲咒／心經》共修，以及紫雲寺《地藏菩薩本願經》共修，滿足懺悔業障與追思祈福修持所需。",
      highlights: [
        "涵蓋法鼓山最受歡迎之《大悲懺》、《普門品》與《地藏經》完整法會"
      ],
      episodes: [
        { title: "法鼓山官方 線上《大悲懺》共修法會", videoId: "jFmnXudDI1g", duration: "1:50:00", channel: "法鼓山DDM官方頻道" },
        { title: "法鼓山香港道場《大悲懺》共修", videoId: "w_nBc2ofZ6A", duration: "1:50:44", channel: "法鼓山香港道場" },
        { title: "法鼓山《普門品》〈大悲咒〉《心經》共修", videoId: "utu5jer0Nao", duration: "32:00", channel: "DDMTV法鼓山網路電視台" },
        { title: "法鼓山紫雲寺《地藏經》線上共修法會", videoId: "zdmylee5bP8", duration: "1:31:00", channel: "法鼓山紫雲寺" }
      ],
      youtubeSearchQuery: "法鼓山 大悲懺 普門品 地藏經 共修"
    },
    {
      id: "practice-ddm-meditation-guide",
      title: "【法鼓山帶領禪修】八式動禪・放鬆引導・靜坐步驟完整實作",
      masterId: "ddm-sangha",
      sutraId: "daily-practice",
      sect: "chan",
      ddmHall: true,
      practiceGroup: "ddm-meditation",
      type: "collection",
      episodeCount: 6,
      level: "每日禪修",
      year: "法鼓山傳燈院・DDMTV・常遠法師",
      featured: true,
      description: "由法鼓山傳燈院（禪修中心）、DDMTV 與常遠法師親自帶領：包含立姿與坐姿《八式動禪》完整跟練、上座止靜下座完整禪修步驟，以及 4–5 分鐘快速放鬆與心呼吸練習。",
      highlights: [
        "上班族 4 分鐘快速放鬆、睡前靜坐與 30 分鐘八式動禪一次到位",
        "遵循聖嚴師父「身在哪裡，心在哪裡」的清楚放鬆禪修指引"
      ],
      episodes: [
        { title: "法鼓八式動禪（2015 立姿完整跟練版）", videoId: "nh55lThfQsc", duration: "29:51", channel: "DDMTV法鼓山網路電視台" },
        { title: "法鼓八式動禪（2015 坐姿完整跟練版）", videoId: "tBHyPyYLLWg", duration: "37:00", channel: "DDMTV法鼓山網路電視台" },
        { title: "法鼓山傳燈院：禪修的步驟（上座・放鬆・止靜・下座）", videoId: "S4Rr5ai8tdo", duration: "完整引導", channel: "法鼓山傳燈院（禪修中心）" },
        { title: "法鼓山網路禪修：禪修的步驟實作帶領", videoId: "hDopJrEjSsc", duration: "完整引導", channel: "法鼓山DDM官方頻道" },
        { title: "常遠法師【心呼吸養成計畫】21天自我禪修引導", videoId: "SfeFnjex7ps", duration: "05:42", channel: "法鼓山DDM官方頻道" },
        { title: "常遠法師【四分鐘放鬆引導】呼吸與正念練習", videoId: "AVHgF3TQoV8", duration: "04:36", channel: "法鼓山護法總會 DDMF" }
      ],
      youtubeSearchQuery: "法鼓山 帶領禪修 八式動禪 靜坐"
    },
    {
      id: "practice-ddm-8form-playlist",
      title: "【法鼓山帶領禪修】《法鼓八式動禪》立姿逐式分解教學（官方全8集）",
      masterId: "ddm-sangha",
      sutraId: "daily-practice",
      sect: "chan",
      ddmHall: true,
      practiceGroup: "ddm-meditation",
      type: "playlist",
      playlistId: "PL-hZMgffJyOG5kxm0GbOeMDcwaJAw4S-9",
      episodeCount: 8,
      level: "初學分式教學",
      year: "法鼓山傳燈院（禪修中心）官方清單",
      featured: false,
      description: "法鼓山傳燈院官方製作之《法鼓八式動禪》立姿八個招式分集教學播放清單，每一式獨立拆解動作細節與身心覺察要領，最適合初學者逐式學好基本功。",
      highlights: [
        "官方 8 集逐式拆解，清楚掌握呼吸配合與放鬆技巧"
      ],
      youtubeSearchQuery: "2015 法鼓八式動禪立姿 播放清單"
    },
    {
      id: "practice-dabeizhou-ddm",
      title: "【漢傳大悲咒】法鼓山版本（DDMTV 念誦／法鼓山僧團精進大悲咒）",
      masterId: "ddm-sangha",
      sutraId: "daily-practice",
      sect: "chan",
      ddmHall: true,
      practiceGroup: "shurangama-mantra",
      type: "collection",
      episodeCount: 2,
      level: "每日持咒",
      year: "法鼓山 DDMTV・法鼓山僧團",
      featured: true,
      description: "收錄法鼓山清淨攝心的漢傳《大悲咒》兩大常用版本：8 分半簡明念誦版與 28 分鐘精進持誦版，慈悲安詳。",
      episodes: [
        { title: "法鼓山 DDMTV〈大悲咒〉念誦", videoId: "NFWMSwfr4to", duration: "08:28", channel: "DDMTV法鼓山網路電視台" },
        { title: "法鼓山僧團《精進大悲咒》", videoId: "jSmQS_7B1jE", duration: "28:00", channel: "法鼓山僧團" }
      ],
      youtubeSearchQuery: "大悲咒 法鼓山"
    },
    {
      id: "practice-dabeizhou-fgs",
      title: "【漢傳大悲咒】佛光山梵唄版本（108遍 1小時／大慈悲完整版）",
      masterId: "hsing-yun",
      sutraId: "daily-practice",
      sect: "dual",
      practiceGroup: "shurangama-mantra",
      type: "collection",
      episodeCount: 2,
      level: "每日持咒",
      year: "佛光山梵唄讚頌團",
      featured: true,
      description: "佛光山梵唄讚頌團莊嚴唱誦漢傳《大悲咒》，包含 108 遍 1 小時精進版與大慈悲完整版，適合長期持咒祈福懺悔。",
      episodes: [
        { title: "佛光山梵唄〈大悲咒〉108遍（1小時版）", videoId: "0NzMrGry6RY", duration: "1:05:56", channel: "佛光山梵唄讚頌團-如是我聞" },
        { title: "佛光山梵唄《大悲咒》撼動天地的大慈悲", videoId: "KpyqTmlG4aU", duration: "1:05:38", channel: "佛光山梵唄讚頌團" }
      ],
      youtubeSearchQuery: "大悲咒 佛光山"
    },
    {
      id: "practice-morning-evening-ddm",
      title: "【早課・晚課】法鼓山早晚課完整合集（大悲早課・阿彌陀經晚課・禮佛大懺悔文）",
      masterId: "ddm-sangha",
      sutraId: "daily-practice",
      sect: "dual",
      ddmHall: true,
      practiceGroup: "morning-evening",
      type: "collection",
      episodeCount: 4,
      level: "每日早晚課",
      year: "法鼓山 DDMTV・法鼓山僧團",
      featured: true,
      description: "完整收錄法鼓山叢林早晚課：有字幕大悲咒十小咒早課、2018 大悲早課、佛說阿彌陀經晚課與禮佛大懺悔文晚課，居家每日跟隨僧團如法修持。",
      episodes: [
        { title: "法鼓山早課：大悲咒十小咒早課（有字幕版）", videoId: "A80SNDxLXvg", duration: "34:47", channel: "法鼓山僧團 / DDMCeremony" },
        { title: "法鼓山早課：大悲早課（2018 官方版）", videoId: "bSkt3zjnE7U", duration: "34:41", channel: "DDMTV法鼓山網路電視台" },
        { title: "法鼓山晚課：佛說阿彌陀經晚課（2018 官方版）", videoId: "2BqNVut7d34", duration: "28:47", channel: "DDMTV法鼓山網路電視台" },
        { title: "法鼓山晚課：禮佛大懺悔文晚課（2018 官方版）", videoId: "nCrTyh4PQko", duration: "31:14", channel: "DDMTV法鼓山網路電視台" }
      ],
      youtubeSearchQuery: "法鼓山 早課 晚課"
    },
    {
      id: "practice-morning-evening-fgs",
      title: "【早課・晚課】佛光山早晚課完整合集（楞嚴咒・普門品早課／阿彌陀經・藥師佛晚課）",
      masterId: "hsing-yun",
      sutraId: "daily-practice",
      sect: "dual",
      practiceGroup: "morning-evening",
      type: "collection",
      episodeCount: 4,
      level: "每日早晚課",
      year: "佛光山梵唄讚頌團-如是我聞",
      featured: true,
      description: "佛光山梵唄讚頌團經典早晚課合集：早課《大佛頂首楞嚴神咒》與《觀世音菩薩普門品》，晚課《佛說阿彌陀經》與《南無消災延壽藥師佛》。",
      episodes: [
        { title: "佛光山早課：《大佛頂首楞嚴神咒》", videoId: "G_j8ShD7jgQ", duration: "28:40", channel: "佛光山梵唄讚頌團-如是我聞" },
        { title: "佛光山早課：《觀世音菩薩普門品》", videoId: "tukLNS8vUYU", duration: "25:51", channel: "佛光山梵唄讚頌團-如是我聞" },
        { title: "佛光山晚課：《佛說阿彌陀經》", videoId: "56ORxkfgi8U", duration: "30:31", channel: "佛光山梵唄讚頌團-如是我聞" },
        { title: "佛光山晚課：《南無消災延壽藥師佛》", videoId: "Dqa4NEJzfno", duration: "25:46", channel: "佛光山梵唄讚頌團-如是我聞" }
      ],
      youtubeSearchQuery: "佛光山 早課 晚課"
    },
    {
      id: "practice-88buddhas",
      title: "【懺悔共修】《八十八佛大懺悔文》（法鼓山・佛光山雙版本）",
      masterId: "ddm-sangha",
      sutraId: "daily-practice",
      sect: "dual",
      ddmHall: true,
      practiceGroup: "puja",
      type: "collection",
      episodeCount: 4,
      level: "禮佛懺悔",
      year: "法鼓山 DDMTV／香港道場・佛光山梵唄",
      featured: true,
      description: "集結法鼓山（禮佛大懺悔文晚課 31 分、香港道場 49 分）與佛光山（早晚課 27 分、完整禮拜版 58 分）四種《八十八佛大懺悔文》莊嚴唱誦，至誠禮佛消災滅罪。",
      episodes: [
        { title: "法鼓山《禮佛大懺悔文》晚課（2018 官方版）", videoId: "nCrTyh4PQko", duration: "31:14", channel: "DDMTV法鼓山網路電視台" },
        { title: "法鼓山香港道場《禮佛大懺悔文》", videoId: "BFNYTOY5HLk", duration: "49:00", channel: "法鼓山香港道場" },
        { title: "佛光山早晚課《八十八佛大懺悔文》", videoId: "LDffkmSgUm8", duration: "27:25", channel: "佛光山梵唄讚頌團-如是我聞" },
        { title: "佛光山梵唄《八十八佛大懺悔文》完整禮拜版", videoId: "0uWah4f9bok", duration: "58:00", channel: "佛光山梵唄讚頌團-如是我聞" }
      ],
      youtubeSearchQuery: "八十八佛大懺悔文 法鼓山 佛光山"
    },
    {
      id: "practice-music-singing-bowl",
      title: "【背景音樂】純西藏頌缽靜心冥想合集（30分鐘・1小時・2小時無廣告）",
      masterId: "ddm-sangha",
      sutraId: "daily-practice",
      sect: "chan",
      practiceGroup: "zen-music",
      type: "collection",
      episodeCount: 3,
      level: "靜坐助眠",
      year: "頌缽靜心背景音樂",
      featured: true,
      description: "沉靜純粹的西藏頌缽共鳴音頻，適合靜坐禪修、專心學習、讀經抄經或睡前放鬆身心、安定思緒。",
      episodes: [
        { title: "頌缽療癒靜心伴侶（30分鐘打坐冥想）", videoId: "eDgI2H5x61Q", duration: "29:37", channel: "SoundTherapyWellness" },
        { title: "頌缽紓壓靜心音樂（1小時版）", videoId: "tVDAEipGMPw", duration: "1:00:00", channel: "Eydis Meditation" },
        { title: "純西藏頌缽靜心助眠（2小時無廣告版）", videoId: "MRQsx1-_1jc", duration: "2:06:01", channel: "DHARMA SOUL" }
      ],
      youtubeSearchQuery: "頌缽 禪修 冥想 音樂"
    },
    {
      id: "practice-music-zen-light",
      title: "【背景音樂】禪修與學習靜心輕音樂（古箏・品茶・心靈環保）",
      masterId: "ddm-sangha",
      sutraId: "daily-practice",
      sect: "chan",
      practiceGroup: "zen-music",
      type: "collection",
      episodeCount: 3,
      level: "學習靜心",
      year: "禪意輕音樂合集",
      featured: true,
      description: "柔和典雅的中國傳統禪意輕音樂與古箏獨奏，提供 45 分鐘、1 小時與 2 小時無廣告版本，陪伴您靜心閱讀、抄經與日常禪修。",
      episodes: [
        { title: "靜心・冥想・心靈環保禪樂（1小時版）", videoId: "0Mo41pmVX2Q", duration: "1:00:52", channel: "音樂禪 Musical Zen" },
        { title: "養生靜心・品茶書法禪修輕音樂（45分鐘）", videoId: "NpCu0cNhYy4", duration: "45:32", channel: "穿越古今 Across Time" },
        { title: "古箏冥想・禪意輕音樂（2小時無廣告版）", videoId: "s8-pqA0t_qA", duration: "2:00:45", channel: "詩歌新韻" }
      ],
      youtubeSearchQuery: "禪修 輕音樂 靜心 讀書"
    },

    // =========================================================================
    // 見輝法師（寶嚴禪寺／圓道禪院・見輝法師閱藏居）— 10 部完整官方講經清單
    // =========================================================================
    {
      id: "jianhui-liuzu",
      title: "《六祖壇經通說》（佛陀教育基金會字幕版・全43集）",
      masterId: "jian-hui",
      sutraId: "liuzu",
      sect: "chan",
      type: "playlist",
      playlistId: "PL6Fhf9WQNVGHep0oOANju5Qw4sqKCaviE",
      episodeCount: 43,
      level: "入門至進階",
      year: "見輝法師閱藏居・佛陀教育基金會",
      featured: true,
      description: "見輝法師於佛陀教育基金會系統宣講《六祖壇經》完整 43 堂課（附清晰繁體字幕），從行由品到付囑品逐品深入，幫助現代學人透徹六祖惠能大師的頓悟心法。",
      highlights: [
        "全 43 集附字幕，脈絡完整、言辭生動易懂",
        "將祖師禪機轉化為調伏煩惱的日常觀照工夫"
      ],
      youtubeSearchQuery: "見輝法師 六祖壇經通說"
    },
    {
      id: "jianhui-lengyan-30",
      title: "《開悟第一・秒懂楞嚴經》（30日精華・佛法心理學入門）",
      masterId: "jian-hui",
      sutraId: "shurangama",
      sect: "chan",
      type: "playlist",
      playlistId: "PL6Fhf9WQNVGH87XtVaxktSSbazOgxwUY4",
      episodeCount: 30,
      level: "楞嚴入門首選",
      year: "見輝法師閱藏居",
      featured: true,
      description: "專為現代人設計的《楞嚴經》30 日精華課程！以佛法心理學視角帶您透視前塵虛妄相、七處徵心與十番顯見，大幅降低研讀《楞嚴經》的門檻。",
      highlights: [
        "30 集輕量精華設計，每日一集即可打通《楞嚴經》核心架構",
        "搭配科判精解，清晰分辨真心與妄心"
      ],
      youtubeSearchQuery: "見輝法師 秒懂楞嚴經"
    },
    {
      id: "jianhui-lengyan-100q",
      title: "《楞嚴百問》在生活修練首楞嚴三昧（2024字幕版・全59集）",
      masterId: "jian-hui",
      sutraId: "shurangama",
      sect: "chan",
      type: "playlist",
      playlistId: "PL6Fhf9WQNVGHb7cL4VGHfQK9J3hcQmqRn",
      episodeCount: 59,
      level: "生活實修",
      year: "見輝法師閱藏居・2024年",
      featured: false,
      description: "見輝法師透過 59 集問答形式剖析《楞嚴經》於現代人情緒、人際與修行盲點上的實際應用，引導學人於日常生活中修練首楞嚴大定。",
      highlights: [
        "以問題導向切入，直指日常起心動念與煩惱對治"
      ],
      youtubeSearchQuery: "見輝法師 楞嚴百問"
    },
    {
      id: "jianhui-diamond-full",
      title: "《金剛般若波羅蜜經》完整講經（圓道禪院・全64集）",
      masterId: "jian-hui",
      sutraId: "diamond",
      sect: "chan",
      type: "playlist",
      playlistId: "PLoFDoU56jADFU9VgYVs1jIOwkH3T5LzXe",
      episodeCount: 64,
      level: "深度系統",
      year: "圓道禪院・見輝法師",
      featured: true,
      description: "圓道禪院完整 64 集《金剛經》細講，逐分展開須菩提請問、離相布施、降伏其心與無住生心，法味醇厚。",
      highlights: [
        "全 64 集逐句細講，深入體會般若空性智慧"
      ],
      youtubeSearchQuery: "見輝法師 金剛般若波羅蜜經 圓道禪院"
    },
    {
      id: "jianhui-diamond-copy",
      title: "《金剛經寫經禪》開示集（全42集）",
      masterId: "jian-hui",
      sutraId: "diamond",
      sect: "chan",
      type: "playlist",
      playlistId: "PL6Fhf9WQNVGELOHbnOJFT11jY12DgaKU4",
      episodeCount: 42,
      level: "寫經靜心",
      year: "見輝法師閱藏居",
      featured: false,
      description: "結合抄寫《金剛經》與禪修定慧的 42 集精華開示，非常適合搭配居家抄經、靜坐與沉澱心靈時聆聽。",
      highlights: [
        "將抄經轉化為「寫經禪」，一邊筆耕一邊體悟經義"
      ],
      youtubeSearchQuery: "見輝法師 金剛經寫經禪"
    },
    {
      id: "jianhui-huayan-cloud",
      title: "《雲端華嚴》華嚴經各卷簡說（字幕版・全84集）",
      masterId: "jian-hui",
      sutraId: "huayan-yuanjue",
      sect: "chan",
      type: "playlist",
      playlistId: "PL6Fhf9WQNVGHdflTObMeejBF2O4WHFO6-",
      episodeCount: 84,
      level: "經王巡禮",
      year: "見輝法師閱藏居",
      featured: true,
      description: "「不讀華嚴，不知佛家之富貴！」見輝法師以 84 堂簡明字幕課程逐卷導覽八十卷《大方廣佛華嚴經》，帶您一覽華嚴海會之浩瀚莊嚴。",
      highlights: [
        "84 集完整巡禮《華嚴經》各卷大意，附清晰字幕",
        "化繁為簡，令現代忙碌讀者也能親近佛門第一富貴大經"
      ],
      youtubeSearchQuery: "見輝法師 雲端華嚴"
    },
    {
      id: "jianhui-huayan-quick",
      title: "《秒懂華嚴經》秒懂佛經系列（全32集）",
      masterId: "jian-hui",
      sutraId: "huayan-yuanjue",
      sect: "chan",
      type: "playlist",
      playlistId: "PL6Fhf9WQNVGGxsubDLvFE2wCEpEMMG6Y9",
      episodeCount: 32,
      level: "華嚴入門",
      year: "見輝法師閱藏居",
      featured: false,
      description: "以 32 集精要短講提煉《華嚴經》核心修行法門（如十住、十行、十迴向、十地、善財童子五十三參），迅速建立華嚴圓融視野。",
      highlights: [
        "篇幅精煉，最適合作為進入八十卷《華嚴經》前導課程"
      ],
      youtubeSearchQuery: "見輝法師 秒懂華嚴經"
    },
    {
      id: "jianhui-yuanjue",
      title: "《秒懂圓覺經》（字幕版・全24集）",
      masterId: "jian-hui",
      sutraId: "huayan-yuanjue",
      sect: "chan",
      type: "playlist",
      playlistId: "PL6Fhf9WQNVGFeJibsiszhhv5RyfptXe9x",
      episodeCount: 24,
      level: "禪宗要典",
      year: "見輝法師閱藏居",
      featured: false,
      description: "見輝法師以 24 集字幕版系統闡釋禪宗根本經典《大方廣圓覺修多羅了義經》，解析十二大菩薩問答與「知幻即離、離幻即覺」之圓頓禪法。",
      highlights: [
        "24 集系統完整，深入《圓覺經》三觀（奢摩他、三摩鉢提、禪那）"
      ],
      youtubeSearchQuery: "見輝法師 秒懂圓覺經"
    },
    {
      id: "jianhui-qixinlun",
      title: "《大乘起信論》僧眾詳實版（2025字幕版・全35集）",
      masterId: "jian-hui",
      sutraId: "huayan-yuanjue",
      sect: "dual",
      type: "playlist",
      playlistId: "PL6Fhf9WQNVGFu164TO_WO5ked0tW3-uuB",
      episodeCount: 35,
      level: "大乘總綱",
      year: "見輝法師閱藏居・2025年",
      featured: false,
      description: "馬鳴菩薩所造《大乘起信論》乃漢傳大乘佛法（含禪宗與淨土宗）之總綱！見輝法師 2025 年詳實剖析一心二門（心真如門、心生滅門）、覺與不覺及止觀實修。",
      highlights: [
        "2025 最新高清字幕版，打通漢傳禪宗、如來藏與淨土勝方便之共同基石"
      ],
      youtubeSearchQuery: "見輝法師 大乘起信論"
    },
    {
      id: "jianhui-chan-paramita",
      title: "天台止觀《釋禪波羅蜜》（2023–2026・全60集）",
      masterId: "jian-hui",
      sutraId: "treatises",
      sect: "chan",
      type: "playlist",
      playlistId: "PL6Fhf9WQNVGGmfy0Lsxz7tWKKDIsvXylR",
      episodeCount: 60,
      level: "止觀實修",
      year: "見輝法師閱藏居・2023–2026",
      featured: false,
      description: "深度宣講天台智者大師《釋禪波羅蜜次第法門》60 集鉅作，從二十五前方便、調身調息調心到四禪八定、六妙門與觀心實相，為極罕見的完整止觀系統課程。",
      highlights: [
        "涵蓋調飲食、調睡眠、調身息心及各層次禪定實修方法"
      ],
      youtubeSearchQuery: "見輝法師 釋禪波羅蜜"
    },

    // =========================================================================
    // 法鼓山：聖嚴法師經典講座 (@DDMTV02) — 13 部官方真實播放清單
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
        "解析四相（我相、人相、眾生相、壽者相）的超越"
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
        "以四集專題落實《金剛經》於日常生活"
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
        "心經與人生的意義、生活的實踐、生命的超越"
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
        "條理分明剖析《楞嚴經》緣起與「七處徵心」"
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
        "完整48集詳釋「十番顯見」與不生不滅之見性"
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
        "法鼓山官方完整13集，一次掌握《法華經》一佛乘精神"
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
        "六講完整涵蓋：社會關懷、福慧雙修、淨化人生、心靈環保、慈悲喜捨與人間淨土"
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
        "從法鼓山圓融視角認識阿彌陀佛願海與極樂莊嚴"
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
        "正信解讀地藏菩薩大願與因果業力"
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
    // 法鼓講堂 (@ddmtv03)：果暉・果醒・果徹・惠敏・常寬・果鏡・法師群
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
      description: "法鼓山方丈和尚果暉法師於法鼓講堂主講《八大人覺經》，帶領大眾透過佛陀遺教的八大覺悟，在變動不安的時代中境隨心轉、安定身心。",
      highlights: [
        "法鼓講堂官方完整4講清單，方丈和尚親自講授"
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
        "系統講解安般守意（呼吸法門）與次第禪觀"
      ],
      youtubeSearchQuery: "法鼓講堂 果暉法師 次第禪觀 安般法門"
    },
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
      description: "果醒法師於法鼓講堂主講之《楞嚴禪心》五講，直探《楞嚴經》「真心」與「禪修用功」的密合之處，指導現代人安住清明覺性。",
      highlights: [
        "將《楞嚴經》深理轉化為當下可用的禪心工夫"
      ],
      youtubeSearchQuery: "法鼓講堂 果醒法師 楞嚴禪心"
    },
    {
      id: "guoxing-lengyan-yuanjue",
      title: "【法鼓講堂】楞嚴與圓覺（全5集）",
      masterId: "guo-xing",
      sutraId: "huayan-yuanjue",
      sect: "chan",
      ddmHall: true,
      type: "playlist",
      playlistId: "PLDuDoO_3m4cYWWJbWg0Mo1F_CQfF6TcjO",
      episodeCount: 5,
      level: "進階禪學",
      year: "法鼓講堂・果醒法師",
      featured: false,
      description: "果醒法師會通《大佛頂首楞嚴經》與《大方廣圓覺經》兩大禪宗根本大典，說明奢摩他、三摩鉢提、禪那三種觀行與圓覺妙心修證次第。",
      highlights: [
        "對照《楞嚴經》與《圓覺經》的修行核心架構"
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
        "法鼓山中華禪「默照」與「話頭」雙脈實修指南"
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
        "接續《六祖壇經》脈絡，解析荷澤神會禪師悟境"
      ],
      youtubeSearchQuery: "法鼓講堂 果醒法師 神會禪師的悟境"
    },
    {
      id: "guoxing-huayan",
      title: "【法鼓講堂】華嚴心詮與禪（全3集）",
      masterId: "guo-xing",
      sutraId: "huayan-yuanjue",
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
      description: "果徹法師於法鼓講堂精解《六祖壇經》〈無相頌〉，剖析「心平何勞持戒，行直何用修禪」之真實義，破除口頭禪誤解、建立正信禪行。",
      highlights: [
        "逐句深入《六祖壇經》〈無相頌〉核心法義"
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
        "結合佛傳歷史與經教義理，視角新穎且深刻"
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
      featured: false,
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
      description: "果鏡法師深入解析觀世音菩薩之慈悲與般若妙智（結合《心經》、《普門品》與耳根圓通），引導大眾學習觀音菩薩自在觀照的精神。",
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
      featured: false,
      description: "由果舫法師系統導讀聖嚴法師重要著作《聖嚴法師教淨土法門》，闡述法鼓山如何以禪修的安定覺照配合念佛法門，成就人間淨土與彌陀淨土。",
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
    // 慧律法師・淨界法師・大安法師・星雲大師・慧淨法師・夢參老和尚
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
        "當代公認最生動透徹的《楞嚴經》白話講記之一"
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
      description: "慧律法師以俐落明快的禪門機鋒剖析《六祖壇經》，直指六祖惠能大師「本來無一物」、「自性具足」之見性心法。",
      highlights: [
        "破除對禪宗的神秘誤解，直顯平常心是道"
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
      description: "慧律法師闡發《金剛經》甚深般若空義，說明如何以空性智慧觀照人生逆境、降伏煩惱妄心。",
      highlights: [
        "點破「應無所住而生其心」的實修關鍵"
      ],
      youtubeSearchQuery: "慧律法師 金剛經 講解 播放清單"
    },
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
        "極具系統性的《楞嚴經》現代詮釋（百餘集完整版）"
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
        "解析「是心作佛，是心是佛」之淨土心法"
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
        "涵蓋香港紅館大型佛學講座與西來大學心經系列"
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
        "完整呈現唐代善導大師「本願稱名、平生業成」淨土宗風"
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
