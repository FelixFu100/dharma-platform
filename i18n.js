/**
 * 法海津梁｜三語切換引擎（繁體中文 zh-Hant / 简体中文 zh-Hans / English en）
 * 內建高覆蓋繁簡轉換表（涵蓋日常介面與漢傳佛典常用字）與優雅英文佛法介面翻譯
 */
(function () {
  "use strict";

  const T_CHARS =
    "萬與專業叢東絲丟兩嚴喪個豐臨為麗舉麼義烏樂喬習鄉書買亂爭於虧雲亞產畝親億僅從侖倉儀們價眾優會傘偉傳傷倫偽佇體餘佛作你傭佩佳併來例供依俠侶偵側僑傑備傢催傲傳債傷傾僅像僑僧價儀億儒儘優償儲允兒兌黨蘭關興茲養內冊再寫軍農馮沖決況凍淨淒涼凌減湊凜凝幾鳳憑凱擊函鑿劉則剛創刪別判利刮到制刷券剎刺刻劑剝劇劉劍力功加務動助努劫勵勁勞勢勤勸勻勾包匆匯匱區醫華協單賣盧衛卻捲廠廳歷厲壓厭廁原廂廈廚去參又雙反發叔取受變敘疊口古句另只叫召叮可台史右葉號司嘆吃各合吉吊同名後吏吐向嚇嗎君吝吞吟否吧含聽啟吳吸吹吻吼呀呆呈告吶員唌喚鳴嗚嘆嘉嘗嘛嘴器噪噬嚴囉囊四回因團園困圍固國圖圓圈土聖在圭地場壞坐坑塊堅壇壩塢墜增墨墮壁墾壓壘壞壟壯聲殼壺壽處備復夏夠夢夥大天太夫央失頭奪夾奇奉奮獎奧女好如婦媽妖妙妥妨妮妹妻姆姊始姐姑姓委姿威娃娘娛婁婆婚婦媒媽嫁嫌嫩嫻子孔孕字存孫學宅宇守安宋完宏宗官定宛宜寶實客宣室宮宰害宴宵家容寬賓宿寂寄密富寒寓寢察寡實寧審寫寬寵寶寸對寺尋導壽將專尊對小少爾塵尚嘗尤就屍尺盡層居屆屬履歲豈岡島峽崇崑嶺嶽巔巒川州巡工左巧巨差己已巴幣市布帥師席帳帶常帽幅幕幟幫幹平年並幸幹幻幼廣莊慶庇床序底店廟府龐廢度座庫庭庵庶康庸廉廊廄廓廠廢廣廳延建開異棄弄弊式引弘弟張彌弦彎弱彈強歸當錄彙形彩彬彭影彷役彼往征徑待很律後徐徒得徘從御復循微徵德徹心必忌忍志忘忙忠快念忽忿懷態慍慘慚慟慢慣慧慮慰慶慾憂憎憐憑憲憶懇應懷懲懶懸懺懼戀戈戲成我戒戰截戴戶房所扁扇手才扎撲打托扣執擴掃揚扭扮扯擾批找承技抄把抑抓投抗折撫拋搶護報披抬抱抵抹押抽拂擔拆拉拌拍拐拒拓拔拖拘拙招拜擬擴攏揀擁攔擰撥擇括拭拳拷拼拾拿持掛指按挑挖摯攣挪振挺挽挾插捉捕捨捲捷掃授掉掌排掛掠採探接控推掩措揀描提插揚換握揮援損搖搜搞搬搭攜攝擺搖攤摔摘摩摸摹撐撒撞撤撥撫播撮撰撲撻撼擁擂擅擇擊擋操擎擒擔據擠擦擬擱擲擴擺攀攏攔攘攜攝攢攤攪攬支收改攻放政故效敵敏救教斂敞敢散敦敬數整敵敷文齋斑鬥料斜斤斥斷斯新方於施旁旅旋族旗無既日旦舊旨早旬旭旺昂昆昌明昏易昔星映春昨昭是時晉曬曉晚晝晨普景晴晶智晾暫暑暖暗暢暝暢曆暫暮暴曉曖曠曝曦曲更書曹曼曾替最會月有朋服朗望朝期木未末本術朱機殺雜權杉李材村杖杜束條來楊杭杯傑東松板極構枇枉析枕林枚果枝樞棗槍楓架柏某染柔查柬柯柳柴標棧棟欄樹棲樣校核根格栽桂桃框案桌桐桑桓桔檔橋樺檜檢檣櫻欄權次歡欣歐欲欺欽款歇歉歌歎歐歡止正此步武歲歷歸死殲殘殞殤殯殲殼毀毆毅母每毒比畢毛毫毯氣氫氧氮氯水永求漢匯汗汝江池污湯汪汲決汽沃沈沉沒沖沙溝沒澤瀝淪滄滬沫沮河沸油治沼沾沿況泉泊法泛泡波泣泥注淚泰泳瀉潑澤潔洋灑洗洛洞津洪洲活洽派流淺漿澆濁測濟瀏渾濃浙浚浜浣浦浩浪浮浴海浸塗涅消涉湧涎涕濤澇淶漣渦渙滌潤澗漲澀澱淵涵涸涼淀淑淚淡淨凌淪淫淮深淳淵混淹淺添清漸渡測港游渾湊湖湘湛湧湯源準溝溪溫溯滄滅滋滑滌滾滯滿漁漂漆漏演漠漢漣漫漬漲漸漿潑潔潘潛潤潮潰澄澆澈澎瀾澡澤濃濁濕濟濤濫濱濺濾瀉瀋瀏瀑瀕瀝瀟灘灣火滅燈灰靈災燦爐炎炒炕炙炫炮炯炳炸點煉熾爛烈烘烤煩燒燭煙烤烹無焦焰然煉煌煎煞煤照煮煽熊熏熔熙熟熱燃燈燉燒燕營燥燦燭燴燻燼爍爐爛爪爬愛爵父爺爸爽爾牆片版牌牘牙牛牡牢牧物牽特犧犬犯狀猶狂獨狹獅獄狸狼獵猛猜豬貓獻猴猶獻獸玄率玉王玖瑪玩環現玻珀珊珍珠班現球理琉瑣琴琵琶瑞瑟瑰瑤瑩瑪璆璃磚環璽瓊瓜瓢瓣瓦瓶瓷產用甫田由甲申電男甸畫暢界畏畔留畜畢略番畫異當疇疆疊疏疑療疫瘋疲疼疾痛癡癢痕痘痙痛痢痣痰痺癡瘟瘡瘤瘦瘧療癆癇癎癌癒癖癤癥癩癬癮癰癱癲癸登發白百皂的皆皇皈皋皎皓碗盤盛盟監盡監盤盧盪目直相盼盾省眉看真眠眾眶眷眼著睜睞睡督睦睛睜瞧瞪瞭瞰瞳瞻矇瞿矗矛矣知短矮矯石研碎磚碑碗碟碧碩確碼碾磁磅磊磋磐磨磯礦礫礬示禮社祈祇祐祖祝神祥票祭禱禍禁祿禪禮禱禹離禽禾禿秀私秉秋種科秒秘租秤秦秧秩稱移稀程稍稅稚稟稠種稱穩穀積穎穆蘇積穩穫穴究窮空穿突窄窈窒窗窖窩窪窮窯窺竄竅竇立站競竟章竣童竭端競竹竺竿筆筍筋策答箏籌簽簡算管箭箱節範築篤篩籠簽籌籃籌籍籠籤籬米類粉粒粗粘糧粹精糊糕糖糟糠糧系糾紀約紅紋納紐純紗紙級紛素紡索緊紫紮累細紳紹紺終組結絕絞絡給絨絮統絲絹綁經綜綠維綱網綴綵綸綺綻綽綾綿緊緋總綠緒線緝締緣編緩緬緯練縛縣縫縮縱總績繁繃繆織繞繪繳繼續缸缺網罕羅罰罷罵羈羊美羞群義羽翁翅翔翠翩翰翻翼耀老考者耆而耐耕耗耳耶聖聘聚聞聯聰聲聳職聽聾肅肆肉肌肖肚肝腸股肢肥肩肯育肺腎腫脹脅胃膽背胎胖脈脊腳脫臉脾臘腐腕腥腦腫腰腳腸腹騰腿臂臆臉膿膽膾膿臟臘臏臣臥臨自臭至致興舉舊舌舍舒舞舟航般艦船艙良艱色艷藝艾節芋芝蘆芬芭芯花芳芹芽葦蒼蘇苑苔苗苛若苦英蘋果茂范茄茅茉茶草荊薦荒藥荷莊莖莢莫萊蓮獲瑩營蕭薩落著葛葡董葦葬蔥葵葷蔣蒙蒜蒞蒲蒸蒼蓄蓋蓮蓽蔔蔑蔓蔗蔚蔡蔬蔭蔽蕉蕊蕩蕪蕭蕾薄薑薔薪薩藉藍藏藐藝藥藤藥蘆蘇蘊蘋蘑蘭蘿虎處虛虜虞號虧蟲虹蚊蚌蚓蠶蚜蛙蜂蝸蜜蠟蠅蟬蟲蟻蠅蟹蟾蠕蠢血行術街衙衛衝衡衣表衰衷袁袋袍袖被襲裁裂裝裡裔裕補裝製複褲褐褒褻襲西要覆見觀規覓視覽覺覽角解觸言訂計訊討訓託記訛訝訟訣訪設許訴診註證評詛詞詠詢詣試詩話該詳誇誌認誓誕誘語誠誡誤說誦誨誰課誼調談請諒論諦諧諫諭諮諱諳諷諸諺諾謀謁謂謄謎謐講謝謠謗謙謹證識譜警譯議護譽讀變讓讚谷豆豈豎豐象豪豬貓貝貞負財貢貧貨販貪貫責貯貴貶買貸費貼貿賀賂賄賃資賈賊賑賓賜賞賠賢賣賤賦質賬賭賴賺購賽贊贈贏赤赦赫走赴趙趕起趁超越趨足趴距跟跡路跳踏踐踢踩蹤躍蹟躋躍身躲車軋軌軒轉輪軟轟輕載較輔輛輩輝輟輥輩輪輯輸輻轉轍轟辛辭辦辨辯農迅迎近返還這進遠違連遲迥追退送適逃逆選遜透逐遞途逕通逝速造逢連逮週進逸逼逾遁遂遇遍過遏道達違遙遜遞遠遣適遭遮遲遵遷選遺遼邁還邊邏邑那邦邪郵邱鄰郁郊郎鄭鄰鄧鄭配酒酸醉醒醜醫醬釀采釋里重野量釐金針釘釜釣釧鈣鈍鈔鐘鈉鋼欽鈞鉤鈕錢鉗鑽鐵鉛鉤鉢銀銅銘銜銷鋁鋒鋅銳錯錨錫錄錘錦錠鍵鋸鋼錄錐錘錠錢錦錫錯鍋鍍鍛鎮鎖鎧鎳鎮鏡鐘鐵鑄鑑鑒鑰鑲鑼鑽長門閃閉問闖閏閒間悶閘鬧閨閩閣閥閱閹閻闊闌闔闖關闡闢阜隊階阻阿陀附陋降限院陣除陪陰陳陵陶陷陸陽隄隅隆隊隋階隔隕隙際障鄰隨險隱隻雄雅集雇雌雍雕雖雙雛雜雞離難雨雪雲零雷雹霧需震霉霍霖霜霞霧露霸霹靈青靜非靠面革鞋鞍鞏鞠鞭韋韓韌韻頁頂頃項順須頌預頑頒頓頗領頗頸頭頰穎頻顆題額顏願顛類顧顯風飄飆飛食飢飯飲飾飽飼餅養餌餐餘餚館饋饑饒首香馬馭馳馴駁駐駕駛駝駭駱駿騎騙騷驅騾驕驗驚驛驟驢骨體高髮鬆鬍鬥鬧鬱鬼魂魄魅魔魚魯鮮鯉鯨鱷鳥鳴鳳鴉鴨鴻鵝鵑鵬鶴鷹鷺鹽鹿麥麵麻麼黃黎黑默點黨鼓鼠鼻齊齋齒齡龍龜";
  const S_CHARS =
    "万与专业丛东丝丢两严丧个丰临为丽举么义乌乐乔习乡书买乱争于亏云亚产亩亲亿仅从仑仓仪们价众优会伞伟传伤伦伪伫体余佛作你佣佩佳并来例供依侠侣侦侧侨杰备家催傲传债伤倾仅像侨僧价仪亿儒尽优偿储允儿兑党兰关兴兹养内册再写军农冯冲决况冻净凄凉凌减凑凛凝几凤凭凯击函凿刘则刚创删别判利刮到制刷券刹刺刻剂剥剧刘剑力功加务动助努劫励劲劳势勤劝匀勾包匆汇匮区医华协单卖卢卫却卷厂厅历厉压厌厕原厢厦厨去参又双反发叔取受变叙叠口古句另只叫召叮可台史右叶号司叹吃各合吉吊同名后吏吐向吓吗君吝吞吟否吧含听启吴吸吹吻吼呀呆呈告呐员唌唤鸣呜叹嘉尝嘛嘴器噪噬严啰囊四回因团园困围固国图圆圈土圣在圭地场坏坐坑块坚坛坝坞坠增墨堕壁垦压垒坏垄壮声壳壶寿处备复夏够梦伙大天太夫央失头夺夹奇奉奋奖奥女好如妇妈妖妙妥妨妮妹妻姆姊始姐姑姓委姿威娃娘娱娄婆婚妇媒妈嫁嫌嫩娴子孔孕字存孙学宅宇守安宋完宏宗官定宛宜宝实客宣室宫宰害宴宵家容宽宾宿寂寄密富寒寓寝察寡实宁审写宽宠宝寸对寺寻导寿将专尊对小少尔尘尚尝尤就尸尺尽层居届属履岁岂岗岛峡崇昆岭岳巅峦川州巡工左巧巨差己已巴币市布帅师席帐带常帽幅幕帜帮干平年并幸干幻幼广庄庆庇床序底店庙府庞废度座库庭庵庶康庸廉廊厩廓厂废广厅延建开异弃弄弊式引弘弟张弥弦弯弱弹强归当录汇形彩彬彭影彷役彼往征径待很律后徐徒得徘从御复循微征德彻心必忌忍志忘忙忠快念忽忿怀态愠惨惭恸慢惯慧虑慰庆欲忧憎怜凭宪忆恳应怀惩懒悬忏惧恋戈戏成我戒战截戴户房所扁扇手才扎扑打托扣执扩扫扬扭扮扯扰批找承技抄把抑抓投抗折抚抛抢护报披抬抱抵抹押抽拂担拆拉拌拍拐拒拓拔拖拘拙招拜拟扩拢拣拥拦拧拨择括拭拳拷拼拾拿持挂指按挑挖挚挛挪振挺挽挟插捉捕舍卷捷扫授掉掌排挂掠采探接控推掩措拣描提插扬换握挥援损摇搜搞搬搭携摄摆摇摊摔摘摩摸摹撑撒撞撤拨抚播撮撰扑挞撼拥擂擅择击挡操擎擒担据挤擦拟搁掷扩摆攀拢拦攘携摄攒摊搅揽支收改攻放政故效敌敏救教敛敞敢散敦敬数整敌敷文斋斑斗料斜斤斥断斯新方于施旁旅旋族旗无既日旦旧旨早旬旭旺昂昆昌明昏易昔星映春昨昭是时晋晒晓晚昼晨普景晴晶智晾暂暑暖暗畅暝畅历暂暮暴晓暧旷曝曦曲更书曹曼曾替最会月有朋服朗望朝期木未末本术朱机杀杂权杉李材村杖杜束条来杨杭杯杰东松板极构枇枉析枕林枚果枝枢枣枪枫架柏某染柔查柬柯柳柴标栈栋栏树栖样校核根格栽桂桃框案桌桐桑桓桔档桥桦桧检樯樱栏权次欢欣欧欲欺钦款歇歉歌叹欧欢止正此步武岁历归死歼残陨殇殡歼壳毁殴毅母每毒比毕毛毫毯气氢氧氮氯水永求汉汇汗汝江池污汤汪汲决汽沃沈沉没冲沙沟没泽沥沦沧沪沫沮河沸油治沼沾沿况泉泊法泛泡波泣泥注泪泰泳泻泼泽洁洋洒洗洛洞津洪洲活洽派流浅浆浇浊测济浏浑浓浙浚浜浣浦浩浪浮浴海浸涂涅消涉涌涎涕涛涝涞涟涡涣涤润涧涨涩淀渊涵涸凉淀淑泪淡净凌沦淫淮深淳渊混淹浅添清渐渡测港游浑凑湖湘湛涌汤源准沟溪温溯沧灭滋滑涤滚滞满渔漂漆漏演漠汉涟漫渍涨渐浆泼洁潘潜润潮溃澄浇澈澎澜澡泽浓浊湿济涛滥滨溅滤泻沈浏瀑濒沥潇滩湾火灭灯灰灵灾灿炉炎炒炕炙炫炮炯炳炸点炼炽烂烈烘烤烦烧烛烟烤烹无焦焰然炼煌煎煞煤照煮煽熊熏熔熙熟热燃灯炖烧燕营燥灿烛烩熏烬烁炉烂爪爬爱爵父爷爸爽尔墙片版牌牍牙牛牡牢牧物牵特牺犬犯状犹狂独狭狮狱狸狼猎猛猜猪猫献猴犹献兽玄率玉王玖玛玩环现玻珀珊珍珠班现球理琉琐琴琵琶瑞瑟瑰瑶莹玛璆璃砖环玺琼瓜瓢瓣瓦瓶瓷产用甫田由甲申电男甸画畅界畏畔留畜毕略番画异当畴疆叠疏疑疗疫疯疲疼疾痛痴痒痕痘痉痛痢痣痰痹痴瘟疮瘤瘦疟疗痨痫癎癌愈癖疖症癞癣瘾痈瘫癫癸登发白百皂的皆皇皈皋皎皓碗盘盛盟监尽监盘卢荡目直相盼盾省眉看真眠众眶眷眼着睁睐睡督睦睛睁瞧瞪了瞰瞳瞻蒙瞿矗矛矣知短矮矫石研碎砖碑碗碟碧硕确码碾磁磅磊磋磐磨矶矿砾矾示礼社祈祇佑祖祝神祥票祭祷祸禁禄禅礼祷禹离禽禾秃秀私秉秋种科秒秘租秤秦秧秩称移稀程稍税稚禀稠种称稳谷积颖穆苏积稳获穴究穷空穿突窄窈窒窗窖窝洼穷窑窥窜窍窦立站竞竟章竣童竭端竞竹竺竿笔笋筋策答筝筹签简算管箭箱节范筑笃筛笼签筹篮筹籍笼签篱米类粉粒粗粘粮粹精糊糕糖糟糠粮系纠纪约红纹纳纽纯纱纸级纷素纺索紧紫扎累细绅绍绀终组结绝绞络给绒絮统丝绢绑经综绿维纲网缀彩纶绮绽绰绫绵紧绯总绿绪线缉缔缘编缓缅纬练缚县缝缩纵总绩繁绷缪织绕绘缴继续缸缺网罕罗罚罢骂羁羊美羞群义羽翁翅翔翠翩翰翻翼耀老考者耆而耐耕耗耳耶圣聘聚闻联聪声耸职听聋肃肆肉肌肖肚肝肠股肢肥肩肯育肺肾肿胀胁胃胆背胎胖脉脊脚脱脸脾腊腐腕腥脑肿腰脚肠腹腾腿臂臆脸脓胆脍脓脏腊膑臣卧临自臭至致兴举旧舌舍舒舞舟航般舰船舱良艰色艳艺艾节芋芝芦芬芭芯花芳芹芽苇苍苏苑苔苗苛若苦英苹果茂范茄茅茉茶草荆荐荒药荷庄茎荚莫莱莲获莹营萧萨落着葛葡董苇葬葱葵荤蒋蒙蒜莅蒲蒸苍蓄盖莲荜卜蔑蔓蔗蔚蔡蔬荫蔽蕉蕊荡芜萧蕾薄姜蔷薪萨藉蓝藏藐艺药藤药芦苏蕴苹蘑兰萝虎处虚虏虞号亏虫虹蚊蚌蚓蚕蚜蛙蜂蜗蜜蜡蝇蝉虫蚁蝇蟹蟾蠕蠢血行术街衙卫冲衡衣表衰衷袁袋袍袖被袭裁裂装里裔裕补装制复裤褐褒亵袭西要覆见观规觅视览觉览角解触言订计讯讨训托记讹讶讼诀访设许诉诊注证评诅词咏询诣试诗话该详夸志认誓诞诱语诚诫误说诵诲谁课谊调谈请谅论谛谐谏谕咨讳谙讽诸谚诺谋谒谓誊谜谧讲谢谣谤谦谨证识谱警译议护誉读变让赞谷豆岂竖丰象豪猪猫贝贞负财贡贫货贩贪贯责贮贵贬买贷费贴贸贺赂贿赁资贾贼赈宾赐赏赔贤卖贱赋质账赌赖赚购赛赞赠赢赤赦赫走赴赵赶起趁超越趋足趴距跟迹路跳踏践踢踩踪跃迹跻跃身躲车轧轨轩转轮软轰轻载较辅辆辈辉辍辊辈轮辑输辐转辙轰辛辞办辨辩农迅迎近返还这进远违连迟迥追退送适逃逆选逊透逐递途径通逝速造逢连逮周进逸逼逾遁遂遇遍过遏道达违遥逊递远遣适遭遮迟遵迁选遗辽迈还边逻邑那邦邪邮邱邻郁郊郎郑邻邓郑配酒酸醉醒丑医酱酿采释里重野量厘金针钉釜钓钏钙钝钞钟钠钢钦钧钩钮钱钳钻铁铅钩钵银铜铭衔销铝锋锌锐错锚锡录锤锦锭键锯钢录锥锤锭钱锦锡错锅镀锻镇锁铠镍镇镜钟铁铸鉴鉴钥镶锣钻长门闪闭问闯闰闲间闷闸闹闺闽阁阀阅阉阎阔阑阖闯关阐辟阜队阶阻阿陀附陋降限院阵除陪阴陈陵陶陷陆阳堤隅隆队隋阶隔陨隙际障邻随险隐只雄雅集雇雌雍雕虽双雏杂鸡离难雨雪云零雷雹雾需震霉霍霖霜霞雾露霸霹灵青静非靠面革鞋鞍巩鞠鞭韦韩韧韵页顶顷项顺须颂预顽颁顿颇领颇颈头颊颖频颗题额颜愿颠类顾显风飘飙飞食饥饭饮饰饱饲饼养饵餐余肴馆馈饥饶首香马驭驰驯驳驻驾驶驼骇骆骏骑骗骚驱骡骄验惊驿骤驴骨体高发松胡斗闹郁鬼魂魄魅魔鱼鲁鲜鲤鲸鳄鸟鸣凤鸦鸭鸿鹅鹃鹏鹤鹰鹭盐鹿麦面麻么黄黎黑默点党鼓鼠鼻齐斋齿龄龙龟";

  const T2S_MAP = Object.create(null);
  const len = Math.min(T_CHARS.length, S_CHARS.length);
  for (let i = 0; i < len; i++) {
    if (T_CHARS[i] !== S_CHARS[i]) {
      T2S_MAP[T_CHARS[i]] = S_CHARS[i];
    }
  }

  // v4.0.6: missing-char supplement + word-level conversion (char map alone
  // produced errors like 祖师着作 / 计画 / 关螢幕)
  const T2S_EXTRA = {"礎":"础","螢":"萤","佈":"布","運":"运","響":"响","惱":"恼","詰":"诘","勝":"胜","訶":"诃","巖":"岩","簷":"檐","樓":"楼","唄":"呗","暉":"晖","廬":"庐","悅":"悦","籟":"籁","礙":"碍","盞":"盏","粵":"粤","迴":"回","臺":"台","簫":"箫","鷲":"鹫","詮":"诠","諍":"诤","祕":"秘","曇":"昙","鸞":"鸾","係":"系","囑":"嘱","鉅":"巨","紓":"纾","崗":"岗","膩":"腻","縷":"缕","惡":"恶","盜":"盗","繫":"系","憤":"愤","劃":"划","妝":"妆","恆":"恒","槓":"杠","駒":"驹","綢":"绸","箋":"笺","勳":"勋","暈":"晕","囂":"嚣","姍":"姗","瑋":"玮","鍾":"钟","啓":"启","証":"证","罣":"挂","牠":"它","妳":"你","敗":"败","儉":"俭","鍊":"炼","佔":"占","嚐":"尝","恥":"耻","喫":"吃","闆":"板","羨":"羡","撿":"捡","墊":"垫","樸":"朴","撓":"挠","榮":"荣","遊":"游","纏":"缠","擷":"撷","摺":"折","乾":"干","藉":"借","覆":"覆","沈":"沈"};
  Object.assign(T2S_MAP, T2S_EXTRA);
  delete T2S_MAP["著"]; // 著作/著名 keep 著 in Simplified; only 著急/著涼 take 着 (word layer)
  delete T2S_MAP["乾"]; // 乾隆/乾坤 keep 乾; 乾燥/乾淨 handled by word layer
  delete T2S_MAP["藉"];
  const T2S_WORDS = [
    ["著作","著作"],["著名","著名"],["顯著","显著"],["著者","著者"],["著述","著述"],["執著","执著"],
    ["著急","着急"],["著涼","着凉"],["計畫","计划"],["計劃","计划"],["規劃","规划"],["劃分","划分"],["劃定","划定"],
    ["乾燥","干燥"],["乾淨","干净"],["乾杯","干杯"],["藉口","借口"],["覆蓋","覆盖"],
    ["螢幕","屏幕"],["主畫面","主屏幕"],["軟體","软件"],["網路","网络"],["檔案","文件"],["滑鼠","鼠标"],
    ["品質","质量"],["水準","水平"],["透過","通过"],["支援","支持"],["資訊","信息"],["伺服器","服务器"],
    ["帳號","账号"],["登入","登录"],["訊息","信息"],["音檔","音频"],["播放清單","播放列表"],["視窗","窗口"],
    ["捲動","滚动"],["備份","备份"],["匯出","导出"],["匯入","导入"],["連結","链接"],["點選","点击"],
    ["預設","默认"],["設定","设置"],["介面","界面"],["搜尋","搜索"],["檢視","查看"],["儲存","保存"],
    ["線上","在线"],["捷徑","快捷方式"],["截圖","截图"],["圓滿","圆满"],["台灣","台湾"]
  ];

  function toSimplified(text) {
    if (!text) return "";
    let s = String(text);
    const held = [];
    T2S_WORDS.forEach(([zh, simp]) => {
      if (s.includes(zh)) {
        const token = "\uE000" + held.length + "\uE001";
        held.push(simp);
        s = s.split(zh).join(token);
      }
    });
    let out = "";
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      out += T2S_MAP[ch] || ch;
    }
    held.forEach((simp, i) => { out = out.split("\uE000" + i + "\uE001").join(simp); });
    return out;
  }

  const DICT = {
    "zh-Hant": {
      pageTitle: "法海講經閣｜DHARMA OCEAN",
      brandTitle: "法海講經閣",
      brandSubtitle: "DHARMA OCEAN",
      navLectures: "聞法",
      navLibrary: "藏經",
      navLive: "共修",
      navPractice: "修持",
      navAi: "我的",
      navStudy: "我的",
      tabHot: "🔥 熱門影片",
      footerPoeticHeadline: "法海無邊，一閣傳燈。",
      footerPoeticMission: "以禪淨雙修為本，匯集漢傳佛教講經影音與日常修持，<br />願人人皆能隨時聞法，隨處修心。",
      footerPoeticDedication: "願以此功德，普及於一切。<br />—— 寬證 合十",
      footerBarCredit: "發起與設計｜寬證 Felix",
      footerCopyrightNotice: "© 法海講經閣　內容僅供個人修學，轉載請註明出處",
      footerLinkOrigin: "命名由來",
      footerLinkCopyright: "影音來源與版權聲明",
      footerLinkPrivacy: "隱私權說明",
      footerLinkContact: "聯絡與建議 ↗",
      statsVisitsLabel: "累計聞法瀏覽人次",
      footerFeedback: "若您在使用操作上有任何優化建議，或有推薦收錄的正信佛法頻道，誠摯歡迎來信分享，讓這座法海講經閣更加圓滿。",
      themeDark: "夜間",
      themeLight: "日間",
      themeNordic: "柔和",
      btnInstall: "安裝",
      fontNormal: "標準字",
      fontLarge: "大字",
      fontXlarge: "特大字",
      heroEyebrow: "禪淨雙修・清淨聞思",
      heroSub: "以「禪淨雙修法門」為主軸，彙整漢傳諸大德經典講記、純音播客與日常念佛禪修定課。",
      greetMorning: "早安，願今日身心自在",
      greetNoon: "午安，片刻靜心安住當下",
      greetAfternoon: "午後好，一盞茶香聞法修心",
      greetEvening: "晚安，願今夜清淨安眠",
      resumeLabel: "上次收聽進度",
      featuredPodLabel: "今日精選純音・關螢幕可聽",
      featuredPodSub: "清淨純音串流",
      btnContinue: "繼續聽",
      btnListenNow: "立即聽",
      dialTitle: "日常修持快捷盤",
      dialAll: "全部修持 →",
      qNianfo: "念佛",
      qMantra: "持咒",
      qMorning: "早晚課",
      qPuja: "共修",
      qMeditation: "禪修",
      qPodcast: "純音播客",
      tabSutras: "依主題",
      tabMasters: "依法師",
      tabPodcasts: "純音播客",
      searchPlaceholder: "搜尋經名、法師或主題（例：壇經、金剛經、阿彌陀佛）",
      btnClear: "清除",
      practiceTitle: "日常修持共修",
      btnShowAll: "顯示全部",
      fmtAll: "全部版本",
      fmtPodcast: "純音關螢幕",
      fmtVideo: "影音優美版",
      tileNianfo: "念佛",
      tileMantra: "持咒",
      tileMorning: "早晚課",
      tilePuja: "共修懺悔",
      tileMeditation: "禪修",
      tileMusic: "音樂",
      podBanner: "<strong>原生純音檔播客</strong>：關閉螢幕、放入口袋或通勤運動皆可持續播放，支援單集循環、音量調整與定時關閉。",
      podScopeLectures: "講經播客",
      podScopePractice: "修持純音",
      backToTopics: "← 返回書目",
      backToMasters: "← 返回名錄",
      allMasters: "全部法師",
      groupDdm: "法鼓山",
      groupFgs: "佛光山",
      groupOther: "淨土・經論",
      footerOriginTitle: "關於「法海津梁」與禪淨雙修初心",
      footerOriginSub: "寬心聞妙法・證果登彼岸｜禪淨雙修法門專精平台",
      footerOriginP1: "<strong>法海</strong>，喻佛法深廣如大海——「佛法大海，信為能入，智為能度」；<strong>津梁</strong>，指渡口與橋樑，古德常以「入道之津梁」讚譽能引路契入佛法核心的總集。",
      footerOriginP2: "本頻道以<strong>禪淨雙修法門</strong>為主軸——融合禪宗「明心見性、當下覺察」與淨土宗「信願持名、安住彌陀」之圓融修持，將散落於各處的漢傳大德經典講座與日常念佛、持咒、早晚課彙整於同一清淨介面，願成為您在浩瀚法海中聞思修持的一座橋樑，每次打開皆能安穩銜接、循序深入。",
      footerOriginSign: "—— 寬證合十敬輯，願以此功德，普及於一切。",
      footerTitle: "法海津梁　禪淨雙修・漢傳佛教講經與日常修持",
      footerNote: "影音與純音均連結自各弘法道場公開頻道，版權歸原道場所有；本平台不蒐集個人資料，紀錄皆存於您的裝置。如有版權異議請來信聯繫，將立即配合下架。",
      footerSeal: "寬證",
      footerCredit: "發心整理與設計：寬證（Felix）　｜　聯繫窗口：<a href=\"mailto:yusiang.felix@gmail.com\">yusiang.felix@gmail.com</a>",
      toastLang: "已切換為繁體中文"
    },
    "en": {
      pageTitle: "Dharma Ocean Lecture Hall | Chan & Pure Land",
      brandTitle: "Dharma Ocean Lecture Hall",
      brandSubtitle: "法海講經閣 · CHAN & PURE LAND",
      navLectures: "Listen",
      navLibrary: "Library",
      navLive: "Live",
      navPractice: "Practice",
      navAi: "My",
      navStudy: "My",
      tabHot: "🔥 Popular",
      footerPoeticHeadline: "Boundless Dharma Sea, One Lantern Pavilion.",
      footerPoeticMission: "Rooted in Chan & Pure Land Dual Practice, gathering classical Buddhist lectures and daily chanting,<br />so anyone may hear the Dharma anytime and cultivate peace anywhere.",
      footerPoeticDedication: "May this merit extend universally to all beings.<br />— Kuan-Zheng (寬證), Palms Joined",
      footerBarCredit: "Curated & Designed by Kuan-Zheng (Felix)",
      footerCopyrightNotice: "© Dharma Ocean Lecture Hall. For personal practice only; please credit the source when sharing.",
      footerLinkOrigin: "Naming Origin",
      footerLinkCopyright: "Sources & Copyright",
      footerLinkPrivacy: "Privacy",
      footerLinkContact: "Contact & Suggest ↗",
      statsVisitsLabel: "Total Visits",
      themeDark: "Night",
      themeLight: "Day",
      themeNordic: "Calm",
      btnInstall: "Install",
      fontNormal: "A",
      fontLarge: "A+",
      fontXlarge: "A++",
      heroEyebrow: "Chan & Pure Land Dual Practice",
      heroSub: "Rooted in Chan & Pure Land Dual Practice — uniting classical Chinese Buddhist sutra lectures, audio podcasts, and daily chanting & meditation.",
      greetMorning: "Good Morning · May Your Mind Be at Peace",
      greetNoon: "Good Afternoon · Rest in Mindful Awareness",
      greetAfternoon: "Peaceful Afternoon · Dharma & Tea",
      greetEvening: "Good Evening · Serene Night Practice",
      resumeLabel: "Continue Listening",
      featuredPodLabel: "Featured Audio Podcast · Screen-Off Ready",
      featuredPodSub: "Pure audio stream",
      btnContinue: "Resume",
      btnListenNow: "Listen",
      dialTitle: "Daily Practice Quick Dial",
      dialAll: "All Practice →",
      qNianfo: "Nianfo",
      qMantra: "Mantras",
      qMorning: "Chants",
      qPuja: "Repentance",
      qMeditation: "Chan",
      qPodcast: "Podcasts",
      tabSutras: "By Topic",
      tabMasters: "By Master",
      tabPodcasts: "Podcasts",
      searchPlaceholder: "Search sutras, masters, or topics...",
      btnClear: "Clear",
      practiceTitle: "Daily Practice & Chanting",
      btnShowAll: "Show All",
      fmtAll: "All Formats",
      fmtPodcast: "Audio Only",
      fmtVideo: "Video Edition",
      tileNianfo: "Nianfo",
      tileMantra: "Mantras",
      tileMorning: "Chants",
      tilePuja: "Repentance",
      tileMeditation: "Meditation",
      tileMusic: "Music",
      podBanner: "<strong>Native Audio Podcasts</strong>: Background & screen-off playback ready, with single-track loop, volume control, and sleep timer.",
      podScopeLectures: "Dharma Talks",
      podScopePractice: "Daily Chants",
      backToTopics: "← All Topics",
      backToMasters: "← All Masters",
      allMasters: "All Masters",
      groupDdm: "DDM",
      groupFgs: "Fo Guang Shan",
      groupOther: "Pure Land & Sutras",
      footerOriginTitle: "About “Dharma Sea Bridge” & Chan–Pure Land Mission",
      footerOriginSub: "Curated by Kuan-Zheng (寬證) · Chan & Pure Land Dual Practice",
      footerOriginP1: "<strong>Dharma Sea (法海)</strong> symbolizes the boundless depth of the Buddha's wisdom; <strong>Bridge (津梁)</strong> refers to the ferry and bridge guiding practitioners across the ocean of samsara.",
      footerOriginP2: "Rooted in <strong>Chan & Pure Land Dual Practice (禪淨雙修)</strong>—harmonizing Chan mindful awakening with Pure Land Amitabha mindfulness—this sanctuary gathers scattered Dharma lectures, audio podcasts, and daily chanting into one tranquil home.",
      footerOriginSign: "— Curated with palms joined by Kuan-Zheng (寬證). May all beings share the merit.",
      footerTitle: "Dharma Sea Bridge · Chan & Pure Land Lectures & Practice",
      footerNote: "All media links to public Dharma channels; copyrights belong to respective monasteries. Zero tracking—all data stays on your device. Contact us for any takedown requests.",
      footerSeal: "寬證",
      footerCredit: "Curated & Designed by Kuan-Zheng (Felix) | Contact: <a href=\"mailto:yusiang.felix@gmail.com\">yusiang.felix@gmail.com</a>",
      footerFeedback: "Have suggestions to improve the experience or a Dharma channel you'd like to recommend? Feel free to write to us and help enrich this sanctuary.",
      toastLang: "Switched to English"
    }
  };

  // Auto-generate zh-Hans dictionary from zh-Hant via T2S_MAP
  DICT["zh-Hans"] = {};
  Object.keys(DICT["zh-Hant"]).forEach((k) => {
    DICT["zh-Hans"][k] = toSimplified(DICT["zh-Hant"][k]);
  });
  DICT["zh-Hans"].toastLang = "已切换为简体中文";

  const TOPIC_EN = {
    "prajna": "Prajna · Diamond & Heart Sutras",
    "chan-patriarchs": "Platform Sutra & Chan Patriarchs",
    "chan-mozhao-huatou": "Silent Illumination & Huatou Chan",
    "shurangama": "Shurangama Sutra & Mantra",
    "pureland-teachings": "Pure Land Five Sutras & Nianfo",
    "huayan-yuanjue": "Avatamsaka & Perfect Enlightenment",
    "mahayana-sutras": "Lotus, Vimalakirti & Mahayana",
    "bodhisattva-vows": "Ksitigarbha, Guanyin & Vows",
    "agama-yogacara": "Agama, Madhyamaka & Yogacara",
    "life-buddhism": "Buddhism in Daily Life & Q&A"
  };

  function t(key, lang) {
    const l = DICT[lang] ? lang : "zh-Hant";
    return DICT[l][key] !== undefined ? DICT[l][key] : DICT["zh-Hant"][key] || key;
  }

  function convertDomToSimplified(root) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentNode && (node.parentNode.tagName === "SCRIPT" || node.parentNode.tagName === "STYLE")) continue;
      const orig = node.nodeValue;
      if (orig && orig.trim()) {
        const converted = toSimplified(orig);
        if (converted !== orig) node.nodeValue = converted;
      }
    }
    root.querySelectorAll("[placeholder], [title], [aria-label], [alt]").forEach((el) => {
      ["placeholder", "title", "aria-label", "alt"].forEach((attr) => {
        const v = el.getAttribute(attr);
        if (v) { const c = toSimplified(v); if (c !== v) el.setAttribute(attr, c); }
      });
    });
  }

  window.DHARMA_I18N = {
    t,
    toSimplified,
    convertDomToSimplified,
    TOPIC_EN
  };
})();
