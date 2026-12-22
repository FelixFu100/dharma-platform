/* 法海講經閣 · 電子藏經閣經典資料庫
   window.DHARMA_LIBRARY = { categories, classics, resources }
   經文摘錄為公版短句；canonId 為大正藏（T）／卍續藏（X）編號，null 者見 canonNote。
   relatedSeriesIds 先留空陣列，由主程式比對站內系列講座。 */
window.DHARMA_LIBRARY = {
  "categories": [
    {
      "id": "beginner",
      "name": "初學入門",
      "enName": "Getting Started",
      "desc": "篇幅較短、義理平實，適合初次接觸佛法的讀者建立正見與日常修持基礎。",
      "enDesc": "Short, accessible texts for building right view and a daily practice foundation."
    },
    {
      "id": "prajna",
      "name": "般若智慧",
      "enName": "Prajñā Wisdom",
      "desc": "闡明空性與般若波羅蜜，破除我法二執，照見諸法實相。",
      "enDesc": "Teachings on emptiness and prajñā-pāramitā that dissolve attachment to self and phenomena."
    },
    {
      "id": "chan",
      "name": "禪宗心法",
      "enName": "Chan / Zen Mind",
      "desc": "直指人心、見性成佛的經典與語錄，重視當下覺照與自性體悟。",
      "enDesc": "Scriptures and records pointing directly to the mind and awakening to one's true nature."
    },
    {
      "id": "pureland",
      "name": "淨土法門",
      "enName": "Pure Land",
      "desc": "以信願行念佛求生西方極樂世界為核心的五經一論與相關著作。",
      "enDesc": "The five sutras and one treatise centred on faith, vows, and recitation of Amitābha's name."
    },
    {
      "id": "bodhisattva",
      "name": "菩薩願行",
      "enName": "Bodhisattva Vows & Practice",
      "desc": "彰顯地藏、觀音、藥師等菩薩與佛的慈悲願力，引導發菩提心、行菩薩道。",
      "enDesc": "The compassionate vows of bodhisattvas and buddhas, inspiring the bodhisattva path."
    },
    {
      "id": "mahayana",
      "name": "大乘經典",
      "enName": "Mahāyāna Sutras",
      "desc": "華嚴、法華、涅槃等大乘根本經典，展現一乘圓教與佛果境界。",
      "enDesc": "Foundational Mahāyāna sutras such as the Avataṃsaka, Lotus, and Nirvāṇa sutras."
    },
    {
      "id": "yogacara",
      "name": "唯識與中觀",
      "enName": "Yogācāra & Madhyamaka",
      "desc": "唯識學的心識分析與中觀學的緣起性空，屬大乘哲學的兩大體系。",
      "enDesc": "Yogācāra analysis of consciousness and Madhyamaka's dependent origination and emptiness."
    },
    {
      "id": "vinaya",
      "name": "戒律與禪修",
      "enName": "Precepts & Meditation",
      "desc": "出家與在家戒律，以及止觀、六妙門等禪修方法與次第。",
      "enDesc": "Monastic and lay precepts together with śamatha-vipaśyanā meditation methods."
    },
    {
      "id": "patriarchs",
      "name": "祖師著作",
      "enName": "Patriarchs' Works",
      "desc": "歷代祖師大德的註疏、語錄與文鈔，是深入經藏的重要橋樑。",
      "enDesc": "Commentaries, records, and writings of patriarchs that bridge scripture and practice."
    }
  ],
  "classics": [
    {
      "id": "eight-great-awakenings",
      "title": "佛說八大人覺經",
      "shortTitle": "八大人覺經",
      "enTitle": "Sutra of the Eight Great Awakenings",
      "aliases": [
        "八大人覺"
      ],
      "categories": [
        "beginner"
      ],
      "type": "佛經",
      "translator": "安世高",
      "author": null,
      "dynasty": "東漢",
      "canonId": "T0779",
      "canonNote": null,
      "volumes": 1,
      "difficulty": "入門",
      "minutes": 20,
      "description": "以八項覺悟提醒修行人看破無常、少欲知足、精進修道，是初學者建立出離心與菩提心的短經。",
      "coreIdea": "世間無常，唯有覺悟與精進能引導眾生離苦得樂。",
      "audience": "適合初學佛法、想建立正確人生觀的讀者。",
      "excerpt": "世間無常，國土危脆。",
      "excerptSource": "《佛說八大人覺經》",
      "keywords": [
        "無常",
        "少欲",
        "精進",
        "菩提心"
      ],
      "beginner": true,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0779",
      "relatedIds": [
        "buddha-last-teaching",
        "forty-two-chapters",
        "dhammapada"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "buddha-last-teaching",
      "title": "佛遺教經",
      "shortTitle": "遺教經",
      "enTitle": "Sutra of the Buddha's Last Teaching",
      "aliases": [
        "佛垂般涅槃略說教誡經"
      ],
      "categories": [
        "beginner",
        "vinaya"
      ],
      "type": "佛經",
      "translator": "鳩摩羅什",
      "author": null,
      "dynasty": "後秦",
      "canonId": "T0389",
      "canonNote": null,
      "volumes": 1,
      "difficulty": "入門",
      "minutes": 30,
      "description": "佛陀臨入涅槃前對弟子的最後教誡，強調持戒、少欲、禪定與智慧，被視為修行人的座右銘。",
      "coreIdea": "以戒為師，少欲知足，攝心正念，方能解脫。",
      "audience": "適合所有佛弟子，尤其初學與出家眾。",
      "excerpt": "汝等比丘，於我滅後，當尊重珍敬波羅提木叉。",
      "excerptSource": "《佛遺教經》",
      "keywords": [
        "持戒",
        "少欲知足",
        "涅槃",
        "教誡"
      ],
      "beginner": true,
      "featured": true,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0389",
      "relatedIds": [
        "eight-great-awakenings",
        "forty-two-chapters",
        "upasaka-sila-sutra"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "forty-two-chapters",
      "title": "四十二章經",
      "shortTitle": "四十二章經",
      "enTitle": "Sutra of Forty-two Chapters",
      "aliases": [],
      "categories": [
        "beginner"
      ],
      "type": "佛經",
      "translator": "迦葉摩騰、竺法蘭（傳）",
      "author": null,
      "dynasty": "東漢",
      "canonId": "T0784",
      "canonNote": null,
      "volumes": 1,
      "difficulty": "入門",
      "minutes": 40,
      "description": "相傳為中國最早漢譯佛經，以四十二段短章闡述出家修道、斷欲去愛與明心見性的要義。",
      "coreIdea": "斷欲去愛、識心達本，是修道解脫的根本。",
      "audience": "適合初學者與對佛教傳入中國歷史有興趣者。",
      "excerpt": "佛言：辭親出家，識心達本，解無為法，名曰沙門。",
      "excerptSource": "《四十二章經》",
      "keywords": [
        "出家",
        "斷欲",
        "沙門"
      ],
      "beginner": true,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0784",
      "relatedIds": [
        "eight-great-awakenings",
        "buddha-last-teaching",
        "dhammapada"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "ten-wholesome-actions",
      "title": "佛說十善業道經",
      "shortTitle": "十善業道經",
      "enTitle": "Sutra of the Ten Wholesome Courses of Action",
      "aliases": [
        "十善業道經"
      ],
      "categories": [
        "beginner",
        "vinaya"
      ],
      "type": "佛經",
      "translator": "實叉難陀",
      "author": null,
      "dynasty": "唐",
      "canonId": "T0600",
      "canonNote": null,
      "volumes": 1,
      "difficulty": "入門",
      "minutes": 40,
      "description": "闡明身口意十善業的功德與果報，是在家修行、培養善業與人格的基礎經典。",
      "coreIdea": "離殺盜淫、妄語等十惡，修十善得人天福報與菩提資糧。",
      "audience": "適合在家居士與初學者建立倫理生活。",
      "excerpt": "一切眾生，心想異故，造業亦異。",
      "excerptSource": "《佛說十善業道經》",
      "keywords": [
        "十善",
        "因果",
        "在家修行"
      ],
      "beginner": true,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0600",
      "relatedIds": [
        "singala-sutra",
        "upasaka-sila-sutra",
        "dhammapada"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "dhammapada",
      "title": "法句經",
      "shortTitle": "法句經",
      "enTitle": "Dhammapada",
      "aliases": [
        "法句譬喻經"
      ],
      "categories": [
        "beginner"
      ],
      "type": "佛經",
      "translator": "維祇難等",
      "author": null,
      "dynasty": "三國吳",
      "canonId": "T0210",
      "canonNote": null,
      "volumes": 2,
      "difficulty": "入門",
      "minutes": 120,
      "description": "以偈頌形式彙集佛陀教誡，涵蓋無常、戒定慧與日常處世，是流傳最廣的佛教格言集。",
      "coreIdea": "諸惡莫作，眾善奉行，自淨其意。",
      "audience": "適合初學者每日讀誦一二偈，陶冶身心。",
      "excerpt": "諸惡莫作，眾善奉行，自淨其意，是諸佛教。",
      "excerptSource": "《法句經》",
      "keywords": [
        "偈頌",
        "戒定慧",
        "格言"
      ],
      "beginner": true,
      "featured": true,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0210",
      "relatedIds": [
        "forty-two-chapters",
        "ten-wholesome-actions",
        "samyukta-agama-selections"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "singala-sutra",
      "title": "善生經",
      "shortTitle": "善生經",
      "enTitle": "Sigālovāda Sutta (Singala Sutra)",
      "aliases": [
        "尸迦羅越六方禮經"
      ],
      "categories": [
        "beginner"
      ],
      "type": "佛經",
      "translator": "僧伽提婆",
      "author": null,
      "dynasty": "東晉",
      "canonId": "T0026",
      "canonNote": "收於《中阿含經》",
      "volumes": 1,
      "difficulty": "入門",
      "minutes": 40,
      "description": "佛陀教導青年善生如何禮敬六方、處理家庭與社會人際關係，被稱為在家人的戒經。",
      "coreIdea": "以五戒十善待人，家庭社會自然和樂。",
      "audience": "適合在家居士、青年與重視家庭倫理者。",
      "excerpt": "善生當知，六方者何？東方父母，南方師長。",
      "excerptSource": "《善生經》（《中阿含經》）",
      "keywords": [
        "六方禮",
        "家庭倫理",
        "在家戒"
      ],
      "beginner": true,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0026",
      "relatedIds": [
        "ten-wholesome-actions",
        "upasaka-sila-sutra",
        "dhammapada"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "samyukta-agama-selections",
      "title": "雜阿含經選讀",
      "shortTitle": "雜阿含經",
      "enTitle": "Selections from the Saṃyukta Āgama",
      "aliases": [
        "雜阿含經"
      ],
      "categories": [
        "beginner"
      ],
      "type": "節選",
      "translator": "求那跋陀羅",
      "author": null,
      "dynasty": "劉宋",
      "canonId": "T0099",
      "canonNote": "原經五十卷，此為選讀",
      "volumes": 50,
      "difficulty": "進階",
      "minutes": 600,
      "description": "原始佛教重要經典，記載佛陀與弟子關於五蘊、十二因緣、四聖諦的對話，選讀可把握佛法根本。",
      "coreIdea": "緣起無我，觀五蘊無常苦空而得解脫。",
      "audience": "適合想了解原始佛教與佛法根本教義者。",
      "excerpt": "色無常，無常即苦，苦即非我。",
      "excerptSource": "《雜阿含經》",
      "keywords": [
        "五蘊",
        "緣起",
        "四聖諦",
        "阿含"
      ],
      "beginner": true,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0099",
      "relatedIds": [
        "dhammapada",
        "heart-sutra",
        "mulamadhyamakakarika"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "heart-sutra",
      "title": "般若波羅蜜多心經",
      "shortTitle": "心經",
      "enTitle": "Heart Sutra",
      "aliases": [
        "心經",
        "摩訶般若波羅蜜多心經"
      ],
      "categories": [
        "prajna",
        "beginner"
      ],
      "type": "佛經",
      "translator": "玄奘",
      "author": null,
      "dynasty": "唐",
      "canonId": "T0251",
      "canonNote": null,
      "volumes": 1,
      "difficulty": "入門",
      "minutes": 10,
      "description": "二百餘字濃縮般若思想精華，觀自在菩薩照見五蘊皆空，度一切苦厄，是最普及的經典。",
      "coreIdea": "色即是空，空即是色，般若智慧照破無明。",
      "audience": "適合所有人每日持誦，也適合深入研讀空性者。",
      "excerpt": "色即是空，空即是色。",
      "excerptSource": "《般若波羅蜜多心經》",
      "keywords": [
        "般若",
        "空性",
        "五蘊",
        "觀自在"
      ],
      "beginner": true,
      "featured": true,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0251",
      "relatedIds": [
        "diamond-sutra",
        "maha-prajnaparamita",
        "avalokitesvara-universal-gate"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "diamond-sutra",
      "title": "金剛般若波羅蜜經",
      "shortTitle": "金剛經",
      "enTitle": "Diamond Sutra",
      "aliases": [
        "金剛經"
      ],
      "categories": [
        "prajna",
        "chan"
      ],
      "type": "佛經",
      "translator": "鳩摩羅什",
      "author": null,
      "dynasty": "後秦",
      "canonId": "T0235",
      "canonNote": null,
      "volumes": 1,
      "difficulty": "進階",
      "minutes": 60,
      "description": "佛陀與須菩提對話，破除我相、人相、眾生相、壽者相，闡明無住生心的般若智慧。",
      "coreIdea": "應無所住而生其心，離一切相即名諸佛。",
      "audience": "適合禪修者與研讀般若、破執著的讀者。",
      "excerpt": "應無所住而生其心。",
      "excerptSource": "《金剛般若波羅蜜經》",
      "keywords": [
        "無住",
        "四相",
        "般若",
        "須菩提"
      ],
      "beginner": true,
      "featured": true,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0235",
      "relatedIds": [
        "heart-sutra",
        "platform-sutra",
        "maha-prajnaparamita"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "maha-prajnaparamita",
      "title": "大般若波羅蜜多經",
      "shortTitle": "大般若經",
      "enTitle": "Mahāprajñāpāramitā Sūtra",
      "aliases": [
        "大般若經"
      ],
      "categories": [
        "prajna"
      ],
      "type": "佛經",
      "translator": "玄奘",
      "author": null,
      "dynasty": "唐",
      "canonId": "T0220",
      "canonNote": null,
      "volumes": 600,
      "difficulty": "深入",
      "minutes": 108000,
      "description": "六百卷的般若部集大成之作，玄奘法師譯出，系統闡述般若波羅蜜多與菩薩修行階位。",
      "coreIdea": "一切法空、無所得，般若為諸佛母。",
      "audience": "適合發心深入般若經藏、長期研讀者。",
      "excerpt": "一切法無性故，般若波羅蜜多無性。",
      "excerptSource": "《大般若波羅蜜多經》",
      "keywords": [
        "般若",
        "六百卷",
        "玄奘",
        "空性"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0220",
      "relatedIds": [
        "heart-sutra",
        "diamond-sutra",
        "small-prajnaparamita"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "small-prajnaparamita",
      "title": "小品般若波羅蜜經",
      "shortTitle": "小品般若經",
      "enTitle": "Aṣṭasāhasrikā Prajñāpāramitā Sūtra",
      "aliases": [
        "小品般若經"
      ],
      "categories": [
        "prajna"
      ],
      "type": "佛經",
      "translator": "鳩摩羅什",
      "author": null,
      "dynasty": "後秦",
      "canonId": "T0227",
      "canonNote": null,
      "volumes": 10,
      "difficulty": "進階",
      "minutes": 1800,
      "description": "早期般若經典的代表，敘述菩薩行般若波羅蜜的功德與魔事辨別，篇幅適中。",
      "coreIdea": "行般若波羅蜜者，不著一切法而度眾生。",
      "audience": "適合已讀心經、金剛經，想進一步研讀般若者。",
      "excerpt": "菩薩行般若波羅蜜，不應住色。",
      "excerptSource": "《小品般若波羅蜜經》",
      "keywords": [
        "般若",
        "菩薩行",
        "魔事"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0227",
      "relatedIds": [
        "heart-sutra",
        "diamond-sutra",
        "maha-prajna-sastra"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "manjushri-prajna",
      "title": "文殊般若經",
      "shortTitle": "文殊般若經",
      "enTitle": "Mañjuśrī Prajñāpāramitā Sūtra",
      "aliases": [
        "文殊師利所說摩訶般若波羅蜜經"
      ],
      "categories": [
        "prajna",
        "chan"
      ],
      "type": "佛經",
      "translator": "曼陀羅仙",
      "author": null,
      "dynasty": "梁",
      "canonId": "T0232",
      "canonNote": null,
      "volumes": 2,
      "difficulty": "進階",
      "minutes": 360,
      "description": "文殊師利菩薩闡述一行三昧與般若法門，教導繫心一佛、專稱名字而入念佛三昧。",
      "coreIdea": "一行三昧者，於一切處心不攀緣。",
      "audience": "適合禪修與念佛兼修、研讀文殊法門者。",
      "excerpt": "欲入一行三昧，應處空閑，捨諸亂意。",
      "excerptSource": "《文殊般若經》",
      "keywords": [
        "文殊",
        "一行三昧",
        "念佛三昧"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0232",
      "relatedIds": [
        "heart-sutra",
        "diamond-sutra",
        "mahasthamaprapta-chapter"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "platform-sutra",
      "title": "六祖壇經",
      "shortTitle": "壇經",
      "enTitle": "Platform Sutra of the Sixth Patriarch",
      "aliases": [
        "壇經",
        "六祖大師法寶壇經"
      ],
      "categories": [
        "chan",
        "beginner"
      ],
      "type": "祖師著作",
      "translator": null,
      "author": "惠能（法海編）",
      "dynasty": "唐",
      "canonId": "T2008",
      "canonNote": null,
      "volumes": 1,
      "difficulty": "進階",
      "minutes": 180,
      "description": "禪宗六祖惠能大師的開示錄，闡明自性本自清淨、頓悟見性的心法，是中國佛教的瑰寶。",
      "coreIdea": "菩提自性，本來清淨，但用此心，直了成佛。",
      "audience": "適合禪修者與所有想認識禪宗思想的讀者。",
      "excerpt": "菩提本無樹，明鏡亦非臺。",
      "excerptSource": "《六祖壇經》",
      "keywords": [
        "惠能",
        "頓悟",
        "自性",
        "禪宗"
      ],
      "beginner": true,
      "featured": true,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T2008",
      "relatedIds": [
        "diamond-sutra",
        "faith-mind-inscription",
        "linji-record"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "shurangama-sutra",
      "title": "大佛頂首楞嚴經",
      "shortTitle": "楞嚴經",
      "enTitle": "Śūraṅgama Sūtra",
      "aliases": [
        "楞嚴經"
      ],
      "categories": [
        "chan",
        "mahayana"
      ],
      "type": "佛經",
      "translator": "般剌密諦",
      "author": null,
      "dynasty": "唐",
      "canonId": "T0945",
      "canonNote": null,
      "volumes": 10,
      "difficulty": "深入",
      "minutes": 1800,
      "description": "開悟的楞嚴，以七處徵心、十番顯見破妄顯真，並詳述修行次第與五十陰魔。",
      "coreIdea": "狂心頓歇，歇即菩提；真心常住，不生不滅。",
      "audience": "適合深入禪修、辨別妄心真心者。",
      "excerpt": "狂心頓歇，歇即菩提。",
      "excerptSource": "《大佛頂首楞嚴經》",
      "keywords": [
        "真心",
        "妄心",
        "楞嚴咒",
        "五十陰魔"
      ],
      "beginner": false,
      "featured": true,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0945",
      "relatedIds": [
        "perfect-enlightenment",
        "mahasthamaprapta-chapter",
        "lankavatara"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "perfect-enlightenment",
      "title": "大方廣圓覺修多羅了義經",
      "shortTitle": "圓覺經",
      "enTitle": "Sutra of Perfect Enlightenment",
      "aliases": [
        "圓覺經"
      ],
      "categories": [
        "chan",
        "mahayana"
      ],
      "type": "佛經",
      "translator": "佛陀多羅",
      "author": null,
      "dynasty": "唐",
      "canonId": "T0842",
      "canonNote": null,
      "volumes": 1,
      "difficulty": "進階",
      "minutes": 180,
      "description": "佛陀為十二位菩薩開示圓覺妙心與修行次第，闡明本來成佛、知幻即離的義理。",
      "coreIdea": "一切眾生皆證圓覺，知幻即離，不作方便。",
      "audience": "適合禪修者與研讀如來藏思想者。",
      "excerpt": "知幻即離，不作方便；離幻即覺，亦無漸次。",
      "excerptSource": "《圓覺經》",
      "keywords": [
        "圓覺",
        "知幻即離",
        "如來藏"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0842",
      "relatedIds": [
        "shurangama-sutra",
        "tathagatagarbha-sutra",
        "awakening-of-faith"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "lankavatara",
      "title": "入楞伽經",
      "shortTitle": "楞伽經",
      "enTitle": "Laṅkāvatāra Sūtra",
      "aliases": [
        "楞伽經",
        "楞伽阿跋多羅寶經"
      ],
      "categories": [
        "chan",
        "yogacara"
      ],
      "type": "佛經",
      "translator": "菩提留支",
      "author": null,
      "dynasty": "北魏",
      "canonId": "T0670",
      "canonNote": "另有求那跋陀羅譯四卷本 T0672",
      "volumes": 10,
      "difficulty": "深入",
      "minutes": 1800,
      "description": "禪宗初祖達摩傳法印心之經，闡述如來藏、阿賴耶識與五法三自性，義理深邃。",
      "coreIdea": "自心現量，離言說相、名字相、心緣相。",
      "audience": "適合深入禪宗與唯識、如來藏思想者。",
      "excerpt": "一切法如幻，遠離於心識。",
      "excerptSource": "《入楞伽經》",
      "keywords": [
        "如來藏",
        "阿賴耶識",
        "達摩"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0670",
      "relatedIds": [
        "shurangama-sutra",
        "awakening-of-faith",
        "yogacarabhumi"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "vimalakirti",
      "title": "維摩詰所說經",
      "shortTitle": "維摩詰經",
      "enTitle": "Vimalakīrti Sūtra",
      "aliases": [
        "維摩詰經",
        "淨名經"
      ],
      "categories": [
        "chan",
        "mahayana",
        "bodhisattva"
      ],
      "type": "佛經",
      "translator": "鳩摩羅什",
      "author": null,
      "dynasty": "後秦",
      "canonId": "T0475",
      "canonNote": null,
      "volumes": 3,
      "difficulty": "進階",
      "minutes": 540,
      "description": "在家居士維摩詰以病說法，與文殊菩薩對談不二法門，展現大乘菩薩的智慧與方便。",
      "coreIdea": "入不二法門者，無言無說，默然無言。",
      "audience": "適合在家居士與研讀大乘不二思想者。",
      "excerpt": "如我病者，非真非有，眾生病亦非真非有。",
      "excerptSource": "《維摩詰所說經》",
      "keywords": [
        "不二法門",
        "維摩詰",
        "在家菩薩"
      ],
      "beginner": false,
      "featured": true,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0475",
      "relatedIds": [
        "heart-sutra",
        "lotus-sutra",
        "perfect-enlightenment"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "tathagatagarbha-sutra",
      "title": "大方等如來藏經",
      "shortTitle": "如來藏經",
      "enTitle": "Tathāgatagarbha Sūtra",
      "aliases": [
        "如來藏經"
      ],
      "categories": [
        "chan",
        "mahayana"
      ],
      "type": "佛經",
      "translator": "佛陀跋陀羅",
      "author": null,
      "dynasty": "東晉",
      "canonId": "T0666",
      "canonNote": null,
      "volumes": 1,
      "difficulty": "進階",
      "minutes": 120,
      "description": "以九種譬喻說明眾生身中皆具如來藏，煩惱覆藏而佛性不失，是如來藏思想的根本經典。",
      "coreIdea": "眾生身中皆有如來藏，具足佛之智慧德相。",
      "audience": "適合研讀佛性與如來藏思想者。",
      "excerpt": "我以佛眼觀一切眾生，貪欲恚癡諸煩惱中，有如來智。",
      "excerptSource": "《大方等如來藏經》",
      "keywords": [
        "如來藏",
        "佛性",
        "九喻"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0666",
      "relatedIds": [
        "perfect-enlightenment",
        "srimala-sutra",
        "awakening-of-faith"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "srimala-sutra",
      "title": "勝鬘師子吼一乘大方便方廣經",
      "shortTitle": "勝鬘經",
      "enTitle": "Śrīmālā Sūtra",
      "aliases": [
        "勝鬘經"
      ],
      "categories": [
        "chan",
        "mahayana",
        "bodhisattva"
      ],
      "type": "佛經",
      "translator": "求那跋陀羅",
      "author": null,
      "dynasty": "劉宋",
      "canonId": "T0353",
      "canonNote": null,
      "volumes": 1,
      "difficulty": "進階",
      "minutes": 120,
      "description": "勝鬘夫人受佛授記，闡述一乘、如來藏與自性清淨心，是女性菩薩說法的代表經典。",
      "coreIdea": "如來藏者，是法界藏、法身藏、出世間上上藏。",
      "audience": "適合研讀一乘與如來藏思想者。",
      "excerpt": "生死者依如來藏，以如來藏故說本際不可知。",
      "excerptSource": "《勝鬘經》",
      "keywords": [
        "一乘",
        "如來藏",
        "勝鬘夫人"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0353",
      "relatedIds": [
        "tathagatagarbha-sutra",
        "lotus-sutra",
        "perfect-enlightenment"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "amitabha-sutra",
      "title": "佛說阿彌陀經",
      "shortTitle": "阿彌陀經",
      "enTitle": "Amitābha Sūtra",
      "aliases": [
        "阿彌陀經",
        "小經"
      ],
      "categories": [
        "pureland",
        "beginner"
      ],
      "type": "佛經",
      "translator": "鳩摩羅什",
      "author": null,
      "dynasty": "後秦",
      "canonId": "T0366",
      "canonNote": null,
      "volumes": 1,
      "difficulty": "入門",
      "minutes": 30,
      "description": "淨土宗根本經典，描繪西方極樂世界依正莊嚴，教導執持名號、一心不亂而得往生。",
      "coreIdea": "執持名號，一心不亂，臨命終時心不顛倒。",
      "audience": "適合念佛修行者與初學淨土法門者。",
      "excerpt": "若有善男子、善女人，聞說阿彌陀佛，執持名號。",
      "excerptSource": "《佛說阿彌陀經》",
      "keywords": [
        "念佛",
        "極樂世界",
        "一心不亂"
      ],
      "beginner": true,
      "featured": true,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0366",
      "relatedIds": [
        "infinite-life-sutra",
        "contemplation-sutra",
        "amitabha-essential-explanation"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "infinite-life-sutra",
      "title": "佛說無量壽經",
      "shortTitle": "無量壽經",
      "enTitle": "Infinite Life Sūtra (Sukhāvatīvyūha)",
      "aliases": [
        "無量壽經",
        "大經"
      ],
      "categories": [
        "pureland"
      ],
      "type": "佛經",
      "translator": "康僧鎧",
      "author": null,
      "dynasty": "曹魏",
      "canonId": "T0360",
      "canonNote": null,
      "volumes": 2,
      "difficulty": "進階",
      "minutes": 360,
      "description": "詳述法藏比丘四十八願與極樂世界莊嚴，是淨土五經之首、念佛法門的根本依據。",
      "coreIdea": "法藏發四十八願，成就極樂淨土，攝受十方眾生。",
      "audience": "適合深入淨土教理與念佛修行者。",
      "excerpt": "設我得佛，十方眾生，至心信樂，欲生我國。",
      "excerptSource": "《佛說無量壽經》",
      "keywords": [
        "四十八願",
        "法藏比丘",
        "極樂世界"
      ],
      "beginner": true,
      "featured": true,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0360",
      "relatedIds": [
        "amitabha-sutra",
        "contemplation-sutra",
        "rebirth-treatise"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "contemplation-sutra",
      "title": "佛說觀無量壽佛經",
      "shortTitle": "觀無量壽經",
      "enTitle": "Contemplation Sūtra (Amitāyurdhyāna Sūtra)",
      "aliases": [
        "觀無量壽經",
        "觀經"
      ],
      "categories": [
        "pureland"
      ],
      "type": "佛經",
      "translator": "畺良耶舍",
      "author": null,
      "dynasty": "劉宋",
      "canonId": "T0365",
      "canonNote": null,
      "volumes": 1,
      "difficulty": "進階",
      "minutes": 120,
      "description": "韋提希夫人請法，佛陀開示十六觀想與九品往生，並提出淨業三福為修行基礎。",
      "coreIdea": "是心作佛，是心是佛；淨業三福為往生正因。",
      "audience": "適合修觀想念佛與研讀淨土教理者。",
      "excerpt": "是心作佛，是心是佛。",
      "excerptSource": "《佛說觀無量壽佛經》",
      "keywords": [
        "十六觀",
        "九品往生",
        "淨業三福"
      ],
      "beginner": false,
      "featured": true,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0365",
      "relatedIds": [
        "amitabha-sutra",
        "infinite-life-sutra",
        "contemplation-sutra-four-books"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "mahasthamaprapta-chapter",
      "title": "大勢至菩薩念佛圓通章",
      "shortTitle": "勢至圓通章",
      "enTitle": "Mahāsthāmaprāpta's Chapter on Perfect Penetration through Buddha-Recitation",
      "aliases": [
        "勢至圓通章"
      ],
      "categories": [
        "pureland",
        "chan"
      ],
      "type": "節選",
      "translator": "般剌密諦",
      "author": null,
      "dynasty": "唐",
      "canonId": "T0945",
      "canonNote": "《楞嚴經》節選",
      "volumes": 1,
      "difficulty": "入門",
      "minutes": 15,
      "description": "大勢至菩薩自述念佛圓通法門，都攝六根、淨念相繼，被印光法師列為淨土五經之一。",
      "coreIdea": "都攝六根，淨念相繼，不假方便，自得心開。",
      "audience": "適合念佛修行者作為日常修持指引。",
      "excerpt": "都攝六根，淨念相繼。",
      "excerptSource": "《楞嚴經·大勢至菩薩念佛圓通章》",
      "keywords": [
        "都攝六根",
        "淨念相繼",
        "念佛圓通"
      ],
      "beginner": true,
      "featured": true,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0945",
      "relatedIds": [
        "amitabha-sutra",
        "shurangama-sutra",
        "manjushri-prajna"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "samantabhadra-vows",
      "title": "普賢菩薩行願品",
      "shortTitle": "普賢行願品",
      "enTitle": "Samantabhadra's Vows (Bhadracarī)",
      "aliases": [
        "普賢行願品",
        "行願品"
      ],
      "categories": [
        "pureland",
        "bodhisattva",
        "mahayana"
      ],
      "type": "節選",
      "translator": "般若",
      "author": null,
      "dynasty": "唐",
      "canonId": "T0293",
      "canonNote": "《華嚴經·入法界品》節出",
      "volumes": 1,
      "difficulty": "入門",
      "minutes": 60,
      "description": "普賢菩薩十大願王導歸極樂，禮敬諸佛、稱讚如來乃至普皆回向，是大乘行願的典範。",
      "coreIdea": "十大願王導歸極樂，願願回向眾生與佛道。",
      "audience": "適合發菩提心、修普賢行願與回向者。",
      "excerpt": "一者禮敬諸佛，二者稱讚如來。",
      "excerptSource": "《普賢菩薩行願品》",
      "keywords": [
        "十大願王",
        "回向",
        "普賢菩薩"
      ],
      "beginner": true,
      "featured": true,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0293",
      "relatedIds": [
        "avatamsaka-sutra",
        "infinite-life-sutra",
        "ksitigarbha-sutra"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "rebirth-treatise",
      "title": "無量壽經優婆提舍願生偈",
      "shortTitle": "往生論",
      "enTitle": "Treatise on Rebirth in the Pure Land",
      "aliases": [
        "往生論",
        "淨土論"
      ],
      "categories": [
        "pureland"
      ],
      "type": "論典",
      "translator": "菩提留支",
      "author": "世親",
      "dynasty": "北魏",
      "canonId": "T1524",
      "canonNote": null,
      "volumes": 1,
      "difficulty": "進階",
      "minutes": 90,
      "description": "世親菩薩造論，闡述五念門修行與願生淨土的義理，為淨土五經一論之論。",
      "coreIdea": "五念門成就，願生安樂國，見阿彌陀佛。",
      "audience": "適合研讀淨土教理與五念門修行者。",
      "excerpt": "世尊我一心，歸命盡十方，無礙光如來。",
      "excerptSource": "《無量壽經優婆提舍願生偈》",
      "keywords": [
        "五念門",
        "世親",
        "願生淨土"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T1524",
      "relatedIds": [
        "infinite-life-sutra",
        "rebirth-treatise-commentary",
        "contemplation-sutra"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "ksitigarbha-sutra",
      "title": "地藏菩薩本願經",
      "shortTitle": "地藏經",
      "enTitle": "Kṣitigarbha Sūtra",
      "aliases": [
        "地藏經"
      ],
      "categories": [
        "bodhisattva",
        "beginner"
      ],
      "type": "佛經",
      "translator": "實叉難陀",
      "author": null,
      "dynasty": "唐",
      "canonId": "T0412",
      "canonNote": null,
      "volumes": 2,
      "difficulty": "入門",
      "minutes": 240,
      "description": "地藏菩薩發願救度地獄眾生，闡述因果報應與孝親尊師，是民間最普及的經典之一。",
      "coreIdea": "地獄未空，誓不成佛；眾生度盡，方證菩提。",
      "audience": "適合孝親、超薦、認識因果與地藏願力者。",
      "excerpt": "地獄未空，誓不成佛。",
      "excerptSource": "《地藏菩薩本願經》",
      "keywords": [
        "地藏菩薩",
        "因果",
        "孝親",
        "本願"
      ],
      "beginner": true,
      "featured": true,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0412",
      "relatedIds": [
        "medicine-buddha-sutra",
        "avalokitesvara-universal-gate",
        "samantabhadra-vows"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "medicine-buddha-sutra",
      "title": "藥師琉璃光如來本願功德經",
      "shortTitle": "藥師經",
      "enTitle": "Medicine Buddha Sūtra",
      "aliases": [
        "藥師經"
      ],
      "categories": [
        "bodhisattva",
        "beginner"
      ],
      "type": "佛經",
      "translator": "玄奘",
      "author": null,
      "dynasty": "唐",
      "canonId": "T0450",
      "canonNote": null,
      "volumes": 1,
      "difficulty": "入門",
      "minutes": 60,
      "description": "藥師如來十二大願，祈願消災延壽、身心安樂，是祈福消災法會常誦經典。",
      "coreIdea": "藥師如來十二大願，令眾生身心安樂、消災延壽。",
      "audience": "適合祈福消災、關懷病苦與修藥師法門者。",
      "excerpt": "願我來世得菩提時，身如琉璃，內外明徹。",
      "excerptSource": "《藥師琉璃光如來本願功德經》",
      "keywords": [
        "藥師如來",
        "十二大願",
        "消災延壽"
      ],
      "beginner": true,
      "featured": true,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0450",
      "relatedIds": [
        "ksitigarbha-sutra",
        "avalokitesvara-universal-gate",
        "great-compassion-dharani"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "avalokitesvara-universal-gate",
      "title": "觀世音菩薩普門品",
      "shortTitle": "普門品",
      "enTitle": "Universal Gate Chapter of Avalokiteśvara",
      "aliases": [
        "普門品"
      ],
      "categories": [
        "bodhisattva",
        "beginner",
        "mahayana"
      ],
      "type": "節選",
      "translator": "鳩摩羅什",
      "author": null,
      "dynasty": "後秦",
      "canonId": "T0262",
      "canonNote": "《妙法蓮華經》節選",
      "volumes": 1,
      "difficulty": "入門",
      "minutes": 30,
      "description": "觀世音菩薩尋聲救苦、普門示現，稱念聖號即可離諸災難，是最親切的菩薩法門。",
      "coreIdea": "應以何身得度者，即現何身而為說法。",
      "audience": "適合所有人，尤其祈求平安、修觀音法門者。",
      "excerpt": "應以何身得度者，即現何身而為說法。",
      "excerptSource": "《妙法蓮華經·觀世音菩薩普門品》",
      "keywords": [
        "觀世音菩薩",
        "尋聲救苦",
        "普門示現"
      ],
      "beginner": true,
      "featured": true,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0262",
      "relatedIds": [
        "lotus-sutra",
        "heart-sutra",
        "great-compassion-dharani"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "great-compassion-dharani",
      "title": "千手千眼觀世音菩薩廣大圓滿無礙大悲心陀羅尼經",
      "shortTitle": "大悲心陀羅尼經",
      "enTitle": "Great Compassion Dhāraṇī Sūtra",
      "aliases": [
        "大悲心陀羅尼經",
        "大悲咒經"
      ],
      "categories": [
        "bodhisattva"
      ],
      "type": "佛經",
      "translator": "伽梵達摩",
      "author": null,
      "dynasty": "唐",
      "canonId": "T1060",
      "canonNote": null,
      "volumes": 1,
      "difficulty": "入門",
      "minutes": 60,
      "description": "觀世音菩薩說大悲心陀羅尼（大悲咒）的緣起與功德，是漢傳佛教早晚課與大悲懺的依據。",
      "coreIdea": "大悲心陀羅尼能除一切災難，成就一切善法。",
      "audience": "適合持誦大悲咒、修大悲懺者。",
      "excerpt": "南無喝囉怛那哆囉夜耶。",
      "excerptSource": "《大悲心陀羅尼經》",
      "keywords": [
        "大悲咒",
        "觀世音菩薩",
        "陀羅尼"
      ],
      "beginner": true,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T1060",
      "relatedIds": [
        "avalokitesvara-universal-gate",
        "medicine-buddha-sutra",
        "ksitigarbha-sutra"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "avatamsaka-sutra",
      "title": "大方廣佛華嚴經",
      "shortTitle": "華嚴經",
      "enTitle": "Avataṃsaka Sūtra (Flower Garland Sutra)",
      "aliases": [
        "華嚴經",
        "八十華嚴"
      ],
      "categories": [
        "mahayana",
        "bodhisattva"
      ],
      "type": "佛經",
      "translator": "實叉難陀",
      "author": null,
      "dynasty": "唐",
      "canonId": "T0279",
      "canonNote": "八十卷本",
      "volumes": 80,
      "difficulty": "深入",
      "minutes": 14400,
      "description": "經中之王，展現毗盧遮那佛的華藏世界與善財童子五十三參，事事無礙的圓融境界。",
      "coreIdea": "一即一切，一切即一，法界緣起，事事無礙。",
      "audience": "適合深入大乘圓教與華嚴思想者。",
      "excerpt": "一即一切，一切即一。",
      "excerptSource": "《大方廣佛華嚴經》",
      "keywords": [
        "華藏世界",
        "善財童子",
        "法界緣起"
      ],
      "beginner": false,
      "featured": true,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0279",
      "relatedIds": [
        "samantabhadra-vows",
        "lotus-sutra",
        "perfect-enlightenment"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "lotus-sutra",
      "title": "妙法蓮華經",
      "shortTitle": "法華經",
      "enTitle": "Lotus Sūtra",
      "aliases": [
        "法華經"
      ],
      "categories": [
        "mahayana",
        "bodhisattva"
      ],
      "type": "佛經",
      "translator": "鳩摩羅什",
      "author": null,
      "dynasty": "後秦",
      "canonId": "T0262",
      "canonNote": null,
      "volumes": 7,
      "difficulty": "進階",
      "minutes": 1260,
      "description": "開權顯實、會三歸一，宣說一切眾生皆可成佛的一乘教義，是大乘佛教的根本經典。",
      "coreIdea": "十方佛土中，唯有一乘法；一切眾生皆得成佛。",
      "audience": "適合研讀一乘思想與菩薩道者。",
      "excerpt": "十方佛土中，唯有一乘法。",
      "excerptSource": "《妙法蓮華經》",
      "keywords": [
        "一乘",
        "會三歸一",
        "成佛"
      ],
      "beginner": false,
      "featured": true,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0262",
      "relatedIds": [
        "avalokitesvara-universal-gate",
        "avatamsaka-sutra",
        "srimala-sutra"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "mahaparinirvana-sutra",
      "title": "大般涅槃經",
      "shortTitle": "涅槃經",
      "enTitle": "Mahāparinirvāṇa Sūtra",
      "aliases": [
        "涅槃經"
      ],
      "categories": [
        "mahayana"
      ],
      "type": "佛經",
      "translator": "曇無讖",
      "author": null,
      "dynasty": "北涼",
      "canonId": "T0374",
      "canonNote": "北本四十卷",
      "volumes": 40,
      "difficulty": "深入",
      "minutes": 7200,
      "description": "佛陀入滅前最後說法，闡明常樂我淨的涅槃四德與一切眾生悉有佛性。",
      "coreIdea": "一切眾生悉有佛性，如來常住無有變易。",
      "audience": "適合研讀佛性與涅槃思想者。",
      "excerpt": "一切眾生悉有佛性。",
      "excerptSource": "《大般涅槃經》",
      "keywords": [
        "佛性",
        "涅槃四德",
        "常樂我淨"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0374",
      "relatedIds": [
        "tathagatagarbha-sutra",
        "lotus-sutra",
        "buddha-last-teaching"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "maharatnakuta",
      "title": "大寶積經",
      "shortTitle": "寶積經",
      "enTitle": "Mahāratnakūṭa Sūtra",
      "aliases": [
        "寶積經"
      ],
      "categories": [
        "mahayana"
      ],
      "type": "佛經",
      "translator": "菩提流志",
      "author": null,
      "dynasty": "唐",
      "canonId": "T0310",
      "canonNote": null,
      "volumes": 120,
      "difficulty": "深入",
      "minutes": 21600,
      "description": "彙集四十九會大乘經典的寶庫，涵蓋菩薩修行、淨土、般若等多種法門。",
      "coreIdea": "菩薩寶積，積集一切善法與智慧資糧。",
      "audience": "適合長期研讀大乘經藏者。",
      "excerpt": "菩薩摩訶薩修行般若波羅蜜多。",
      "excerptSource": "《大寶積經》",
      "keywords": [
        "四十九會",
        "大乘彙編"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0310",
      "relatedIds": [
        "avatamsaka-sutra",
        "mahasamnipata",
        "infinite-life-sutra"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "mahasamnipata",
      "title": "大方等大集經",
      "shortTitle": "大集經",
      "enTitle": "Mahāsamnipāta Sūtra",
      "aliases": [
        "大集經"
      ],
      "categories": [
        "mahayana"
      ],
      "type": "佛經",
      "translator": "曇無讖",
      "author": null,
      "dynasty": "北涼",
      "canonId": "T0397",
      "canonNote": null,
      "volumes": 60,
      "difficulty": "深入",
      "minutes": 10800,
      "description": "大乘經集，涵蓋陀羅尼、菩薩行與護國思想，對中國佛教懺法與密教影響深遠。",
      "coreIdea": "大集法門，護持正法，利益眾生。",
      "audience": "適合研讀大乘經集與護國思想者。",
      "excerpt": "一切法空，無有定相。",
      "excerptSource": "《大方等大集經》",
      "keywords": [
        "大集",
        "陀羅尼",
        "護國"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0397",
      "relatedIds": [
        "maharatnakuta",
        "avatamsaka-sutra",
        "great-compassion-dharani"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "samdhinirmocana",
      "title": "解深密經",
      "shortTitle": "解深密經",
      "enTitle": "Saṃdhinirmocana Sūtra",
      "aliases": [
        "解深密經"
      ],
      "categories": [
        "yogacara",
        "mahayana"
      ],
      "type": "佛經",
      "translator": "玄奘",
      "author": null,
      "dynasty": "唐",
      "canonId": "T0676",
      "canonNote": null,
      "volumes": 5,
      "difficulty": "深入",
      "minutes": 900,
      "description": "唯識宗根本經典，闡述三時教判、三自性與阿賴耶識，是瑜伽行派的源頭。",
      "coreIdea": "三自性、三無性，解了深密義理而離執著。",
      "audience": "適合研讀唯識學與三時教判者。",
      "excerpt": "一切法皆無自性，無生無滅，本來寂靜。",
      "excerptSource": "《解深密經》",
      "keywords": [
        "三自性",
        "阿賴耶識",
        "三時教"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T0676",
      "relatedIds": [
        "yogacarabhumi",
        "cheng-weishi-lun",
        "lankavatara"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "hundred-dharmas",
      "title": "大乘百法明門論",
      "shortTitle": "百法明門論",
      "enTitle": "Treatise on the Hundred Dharmas",
      "aliases": [
        "百法明門論"
      ],
      "categories": [
        "yogacara",
        "beginner"
      ],
      "type": "論典",
      "translator": "玄奘",
      "author": "世親",
      "dynasty": "唐",
      "canonId": "T1614",
      "canonNote": null,
      "volumes": 1,
      "difficulty": "進階",
      "minutes": 60,
      "description": "將一切法歸納為心法、心所法、色法、心不相應行法、無為法五位百法，是唯識入門必讀。",
      "coreIdea": "一切法無我，五位百法攝盡諸法。",
      "audience": "適合初學唯識、建立法相概念者。",
      "excerpt": "一切法無我，何等一切法？云何為無我？",
      "excerptSource": "《大乘百法明門論》",
      "keywords": [
        "五位百法",
        "唯識入門",
        "法相"
      ],
      "beginner": true,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T1614",
      "relatedIds": [
        "thirty-verses",
        "eight-consciousnesses-verse",
        "cheng-weishi-lun"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "eight-consciousnesses-verse",
      "title": "八識規矩頌",
      "shortTitle": "八識規矩頌",
      "enTitle": "Verses on the Structure of the Eight Consciousnesses",
      "aliases": [],
      "categories": [
        "yogacara"
      ],
      "type": "論典",
      "translator": null,
      "author": "玄奘",
      "dynasty": "唐",
      "canonId": null,
      "canonNote": "待查證：未見大正藏編號",
      "volumes": 1,
      "difficulty": "進階",
      "minutes": 60,
      "description": "玄奘法師以偈頌歸納八識的性、量、境、界等規矩，是唯識學的綱要之作。",
      "coreIdea": "八識各有規矩，了知心識運作而轉識成智。",
      "audience": "適合已學百法、想掌握八識要義者。",
      "excerpt": "性唯無覆五遍行，界地隨他業力生。",
      "excerptSource": "《八識規矩頌》",
      "keywords": [
        "八識",
        "玄奘",
        "唯識綱要"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": null,
      "relatedIds": [
        "hundred-dharmas",
        "thirty-verses",
        "cheng-weishi-lun"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "thirty-verses",
      "title": "唯識三十頌",
      "shortTitle": "唯識三十頌",
      "enTitle": "Thirty Verses on Consciousness-Only (Triṃśikā)",
      "aliases": [],
      "categories": [
        "yogacara"
      ],
      "type": "論典",
      "translator": "玄奘",
      "author": "世親",
      "dynasty": "唐",
      "canonId": "T1586",
      "canonNote": null,
      "volumes": 1,
      "difficulty": "深入",
      "minutes": 90,
      "description": "世親菩薩以三十頌濃縮唯識思想，闡述阿賴耶識、末那識與轉識成智的次第。",
      "coreIdea": "由假說我法，有種種相轉；彼依識所變。",
      "audience": "適合深入唯識學、配合成唯識論研讀者。",
      "excerpt": "由假說我法，有種種相轉。",
      "excerptSource": "《唯識三十頌》",
      "keywords": [
        "三十頌",
        "世親",
        "轉識成智"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T1586",
      "relatedIds": [
        "cheng-weishi-lun",
        "hundred-dharmas",
        "samdhinirmocana"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "cheng-weishi-lun",
      "title": "成唯識論",
      "shortTitle": "成唯識論",
      "enTitle": "Cheng Weishi Lun (Vijñaptimātratāsiddhi)",
      "aliases": [],
      "categories": [
        "yogacara"
      ],
      "type": "論典",
      "translator": "玄奘",
      "author": "護法等",
      "dynasty": "唐",
      "canonId": "T1585",
      "canonNote": null,
      "volumes": 10,
      "difficulty": "深入",
      "minutes": 1800,
      "description": "玄奘法師糅譯護法等十大論師註釋三十頌而成，是唯識宗最具代表性的論典。",
      "coreIdea": "萬法唯識，境無識有，轉識成智證真如。",
      "audience": "適合系統研讀唯識哲學者。",
      "excerpt": "稽首唯識性，滿分清淨者。",
      "excerptSource": "《成唯識論》",
      "keywords": [
        "唯識宗",
        "護法",
        "玄奘",
        "轉識成智"
      ],
      "beginner": false,
      "featured": true,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T1585",
      "relatedIds": [
        "thirty-verses",
        "yogacarabhumi",
        "samdhinirmocana"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "yogacarabhumi",
      "title": "瑜伽師地論",
      "shortTitle": "瑜伽師地論",
      "enTitle": "Yogācārabhūmi-śāstra",
      "aliases": [],
      "categories": [
        "yogacara",
        "vinaya"
      ],
      "type": "論典",
      "translator": "玄奘",
      "author": "彌勒（傳）",
      "dynasty": "唐",
      "canonId": "T1579",
      "canonNote": null,
      "volumes": 100,
      "difficulty": "深入",
      "minutes": 18000,
      "description": "百卷巨論，系統闡述瑜伽行者的修行階位、戒律與禪定，是唯識與菩薩戒的重要依據。",
      "coreIdea": "瑜伽師地，次第修習戒定慧而證菩提。",
      "audience": "適合深入唯識、菩薩戒與禪修次第者。",
      "excerpt": "云何瑜伽？謂一切種冥合義。",
      "excerptSource": "《瑜伽師地論》",
      "keywords": [
        "百卷",
        "菩薩戒",
        "瑜伽行"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T1579",
      "relatedIds": [
        "cheng-weishi-lun",
        "samdhinirmocana",
        "brahma-net-sutra"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "mulamadhyamakakarika",
      "title": "中論",
      "shortTitle": "中論",
      "enTitle": "Mūlamadhyamakakārikā (Fundamental Verses on the Middle Way)",
      "aliases": [],
      "categories": [
        "yogacara",
        "prajna"
      ],
      "type": "論典",
      "translator": "鳩摩羅什",
      "author": "龍樹",
      "dynasty": "後秦",
      "canonId": "T1564",
      "canonNote": null,
      "volumes": 4,
      "difficulty": "深入",
      "minutes": 720,
      "description": "龍樹菩薩以八不緣起破除自性執，奠定中觀學派的根本論典，鳩摩羅什譯出。",
      "coreIdea": "緣起性空，八不中道，離有無二邊。",
      "audience": "適合研讀中觀哲學與空性思想者。",
      "excerpt": "不生亦不滅，不常亦不斷。",
      "excerptSource": "《中論》",
      "keywords": [
        "龍樹",
        "八不",
        "緣起性空",
        "中觀"
      ],
      "beginner": false,
      "featured": true,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T1564",
      "relatedIds": [
        "maha-prajna-sastra",
        "heart-sutra",
        "diamond-sutra"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "maha-prajna-sastra",
      "title": "大智度論",
      "shortTitle": "大智度論",
      "enTitle": "Mahāprajñāpāramitā-śāstra",
      "aliases": [],
      "categories": [
        "yogacara",
        "prajna"
      ],
      "type": "論典",
      "translator": "鳩摩羅什",
      "author": "龍樹",
      "dynasty": "後秦",
      "canonId": "T1509",
      "canonNote": null,
      "volumes": 100,
      "difficulty": "深入",
      "minutes": 18000,
      "description": "百卷釋論，龍樹菩薩註解大品般若經，廣引經論闡述般若與菩薩行，被譽為佛教百科全書。",
      "coreIdea": "般若波羅蜜多為諸佛母，菩薩行之根本。",
      "audience": "適合深入般若與大乘教義者。",
      "excerpt": "摩訶般若波羅蜜，是諸佛母。",
      "excerptSource": "《大智度論》",
      "keywords": [
        "龍樹",
        "般若釋論",
        "百卷"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T1509",
      "relatedIds": [
        "mulamadhyamakakarika",
        "maha-prajnaparamita",
        "small-prajnaparamita"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "awakening-of-faith",
      "title": "大乘起信論",
      "shortTitle": "起信論",
      "enTitle": "Awakening of Faith in the Mahāyāna",
      "aliases": [
        "起信論"
      ],
      "categories": [
        "yogacara",
        "chan",
        "mahayana"
      ],
      "type": "論典",
      "translator": "真諦",
      "author": "馬鳴（傳）",
      "dynasty": "陳",
      "canonId": "T1666",
      "canonNote": null,
      "volumes": 1,
      "difficulty": "進階",
      "minutes": 180,
      "description": "以一心開二門闡述真如與生滅，融合如來藏與唯識思想，對中國佛教影響深遠。",
      "coreIdea": "一心二門，真如生滅不二，信入大乘。",
      "audience": "適合研讀中國佛教思想與如來藏者。",
      "excerpt": "是心真如相，即示摩訶衍體故。",
      "excerptSource": "《大乘起信論》",
      "keywords": [
        "一心二門",
        "真如",
        "如來藏"
      ],
      "beginner": false,
      "featured": true,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T1666",
      "relatedIds": [
        "tathagatagarbha-sutra",
        "perfect-enlightenment",
        "lankavatara"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "upasaka-sila-sutra",
      "title": "優婆塞戒經",
      "shortTitle": "優婆塞戒經",
      "enTitle": "Upāsakaśīla Sūtra",
      "aliases": [
        "優婆塞戒經"
      ],
      "categories": [
        "vinaya",
        "beginner"
      ],
      "type": "律典",
      "translator": "曇無讖",
      "author": null,
      "dynasty": "北涼",
      "canonId": "T1488",
      "canonNote": null,
      "volumes": 7,
      "difficulty": "進階",
      "minutes": 1260,
      "description": "佛陀為在家居士說受持五戒、六重二十八輕戒的功德與方法，是在家菩薩戒的依據。",
      "coreIdea": "在家居士受持戒法，亦能成就菩提資糧。",
      "audience": "適合受五戒、菩薩戒的在家居士。",
      "excerpt": "優婆塞戒，雖為在家，而能修行。",
      "excerptSource": "《優婆塞戒經》",
      "keywords": [
        "在家戒",
        "五戒",
        "菩薩戒"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T1488",
      "relatedIds": [
        "ten-wholesome-actions",
        "brahma-net-sutra",
        "singala-sutra"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "brahma-net-sutra",
      "title": "梵網經菩薩戒本",
      "shortTitle": "梵網經",
      "enTitle": "Brahmajāla Sūtra (Bodhisattva Precepts)",
      "aliases": [
        "梵網經"
      ],
      "categories": [
        "vinaya"
      ],
      "type": "律典",
      "translator": "鳩摩羅什",
      "author": null,
      "dynasty": "後秦",
      "canonId": "T1484",
      "canonNote": null,
      "volumes": 2,
      "difficulty": "進階",
      "minutes": 360,
      "description": "盧舍那佛說十重四十八輕菩薩戒，是漢傳佛教菩薩戒傳授的根本依據。",
      "coreIdea": "孝名為戒，亦名制止；一切眾生皆有佛性。",
      "audience": "適合受菩薩戒者與研讀戒律者。",
      "excerpt": "孝名為戒，亦名制止。",
      "excerptSource": "《梵網經菩薩戒本》",
      "keywords": [
        "菩薩戒",
        "十重四十八輕",
        "佛性"
      ],
      "beginner": false,
      "featured": true,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T1484",
      "relatedIds": [
        "upasaka-sila-sutra",
        "four-part-vinaya",
        "yogacarabhumi"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "four-part-vinaya",
      "title": "四分律",
      "shortTitle": "四分律",
      "enTitle": "Dharmaguptaka Vinaya (Four-Part Vinaya)",
      "aliases": [],
      "categories": [
        "vinaya"
      ],
      "type": "律典",
      "translator": "佛陀耶舍、竺佛念",
      "author": null,
      "dynasty": "後秦",
      "canonId": "T1428",
      "canonNote": null,
      "volumes": 60,
      "difficulty": "深入",
      "minutes": 10800,
      "description": "漢傳佛教出家戒律的主要依據，詳述比丘、比丘尼戒條與僧團羯磨制度。",
      "coreIdea": "戒為無上菩提本，應當具足持淨戒。",
      "audience": "適合出家眾與深入研讀律學者。",
      "excerpt": "戒為無上菩提本。",
      "excerptSource": "《四分律》",
      "keywords": [
        "比丘戒",
        "僧團",
        "律學"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T1428",
      "relatedIds": [
        "brahma-net-sutra",
        "buddha-last-teaching",
        "upasaka-sila-sutra"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "small-calming-insight",
      "title": "修習止觀坐禪法要",
      "shortTitle": "小止觀",
      "enTitle": "Essentials of Practicing Śamatha-Vipaśyanā (Small Treatise on Calming and Insight)",
      "aliases": [
        "小止觀",
        "童蒙止觀"
      ],
      "categories": [
        "vinaya",
        "chan"
      ],
      "type": "祖師著作",
      "translator": null,
      "author": "智顗",
      "dynasty": "隋",
      "canonId": "T1915",
      "canonNote": null,
      "volumes": 1,
      "difficulty": "入門",
      "minutes": 120,
      "description": "天台智者大師為初學禪修者所作的止觀入門，詳述調身調息調心與對治昏沉散亂的方法。",
      "coreIdea": "止觀雙運，調和身心，漸入禪定與智慧。",
      "audience": "適合初學打坐禪修者作為實修手冊。",
      "excerpt": "若夫泥洹之法，入乃多途，論其急要，不出止觀二法。",
      "excerptSource": "《修習止觀坐禪法要》",
      "keywords": [
        "止觀",
        "打坐",
        "智顗",
        "天台"
      ],
      "beginner": true,
      "featured": true,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T1915",
      "relatedIds": [
        "six-dharma-gates",
        "mohe-zhiguan",
        "platform-sutra"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "six-dharma-gates",
      "title": "六妙法門",
      "shortTitle": "六妙法門",
      "enTitle": "Six Dharma Gates to the Sublime",
      "aliases": [],
      "categories": [
        "vinaya",
        "chan"
      ],
      "type": "祖師著作",
      "translator": null,
      "author": "智顗",
      "dynasty": "隋",
      "canonId": "T1917",
      "canonNote": null,
      "volumes": 1,
      "difficulty": "進階",
      "minutes": 120,
      "description": "智者大師闡述數息、隨息、止、觀、還、淨六妙門，是天台禪修的重要方法。",
      "coreIdea": "六妙門次第修習，由數息而至還淨，證入實相。",
      "audience": "適合修數息觀與天台止觀者。",
      "excerpt": "六妙門者，一數、二隨、三止、四觀、五還、六淨。",
      "excerptSource": "《六妙法門》",
      "keywords": [
        "數息",
        "六妙門",
        "天台止觀"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T1917",
      "relatedIds": [
        "small-calming-insight",
        "mohe-zhiguan",
        "mahasthamaprapta-chapter"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "mohe-zhiguan",
      "title": "摩訶止觀",
      "shortTitle": "摩訶止觀",
      "enTitle": "Mohe Zhiguan (Great Calming and Insight)",
      "aliases": [],
      "categories": [
        "vinaya",
        "chan"
      ],
      "type": "祖師著作",
      "translator": null,
      "author": "智顗（灌頂記）",
      "dynasty": "隋",
      "canonId": "T1911",
      "canonNote": null,
      "volumes": 20,
      "difficulty": "深入",
      "minutes": 3600,
      "description": "天台宗根本典籍，智者大師講述圓頓止觀與一念三千，是中國佛教禪修理論的巔峰。",
      "coreIdea": "一念三千，圓頓止觀，即心即佛。",
      "audience": "適合深入天台教觀與禪修理論者。",
      "excerpt": "一念心起，具十法界。",
      "excerptSource": "《摩訶止觀》",
      "keywords": [
        "一念三千",
        "圓頓止觀",
        "天台宗"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T1911",
      "relatedIds": [
        "small-calming-insight",
        "six-dharma-gates",
        "lotus-sutra"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "yinguang-writings",
      "title": "印光法師文鈔",
      "shortTitle": "印光法師文鈔",
      "enTitle": "Collected Writings of Master Yinguang",
      "aliases": [],
      "categories": [
        "patriarchs",
        "pureland"
      ],
      "type": "祖師著作",
      "translator": null,
      "author": "印光",
      "dynasty": "近代",
      "canonId": null,
      "canonNote": "近代著作，無大正藏編號",
      "volumes": 3,
      "difficulty": "進階",
      "minutes": 1800,
      "description": "淨土宗十三祖印光大師的書信與文稿，力倡敦倫盡分、念佛求生淨土，影響近代佛教深遠。",
      "coreIdea": "敦倫盡分，閑邪存誠，老實念佛，求生淨土。",
      "audience": "適合念佛修行者與研讀近代佛教者。",
      "excerpt": "敦倫盡分，閑邪存誠。",
      "excerptSource": "《印光法師文鈔》",
      "keywords": [
        "印光大師",
        "念佛",
        "敦倫盡分"
      ],
      "beginner": true,
      "featured": true,
      "sourceUrl": null,
      "relatedIds": [
        "amitabha-sutra",
        "pure-land-ten-essentials",
        "chan-guan-ce-jin"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "amitabha-essential-explanation",
      "title": "阿彌陀經要解",
      "shortTitle": "阿彌陀經要解",
      "enTitle": "Essential Explanation of the Amitābha Sūtra",
      "aliases": [],
      "categories": [
        "patriarchs",
        "pureland"
      ],
      "type": "祖師著作",
      "translator": null,
      "author": "蕅益智旭",
      "dynasty": "明",
      "canonId": "T1762",
      "canonNote": null,
      "volumes": 1,
      "difficulty": "進階",
      "minutes": 180,
      "description": "蕅益大師註解阿彌陀經，以信願行三資糧闡明念佛法門，被印光大師推為古今第一註解。",
      "coreIdea": "信願行三資糧具足，念佛必得往生。",
      "audience": "適合深入研讀阿彌陀經與淨土教理者。",
      "excerpt": "信願持名，一心不亂。",
      "excerptSource": "《阿彌陀經要解》",
      "keywords": [
        "蕅益大師",
        "信願行",
        "念佛"
      ],
      "beginner": false,
      "featured": true,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T1762",
      "relatedIds": [
        "amitabha-sutra",
        "amitabha-commentary-notes",
        "pure-land-ten-essentials"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "amitabha-commentary-notes",
      "title": "阿彌陀經疏鈔",
      "shortTitle": "阿彌陀經疏鈔",
      "enTitle": "Commentary and Subcommentary on the Amitābha Sūtra",
      "aliases": [],
      "categories": [
        "patriarchs",
        "pureland"
      ],
      "type": "祖師著作",
      "translator": null,
      "author": "袾宏",
      "dynasty": "明",
      "canonId": "X0424",
      "canonNote": "卍續藏編號",
      "volumes": 4,
      "difficulty": "深入",
      "minutes": 720,
      "description": "蓮池大師袾宏廣引經論註解阿彌陀經，融通禪淨，是明代淨土註疏的代表作。",
      "coreIdea": "禪淨雙修，念佛即是念心，心淨土淨。",
      "audience": "適合深入研讀淨土註疏與禪淨思想者。",
      "excerpt": "念佛即是念心，求生淨土不離自心。",
      "excerptSource": "《阿彌陀經疏鈔》",
      "keywords": [
        "蓮池大師",
        "禪淨雙修",
        "疏鈔"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/X0424",
      "relatedIds": [
        "amitabha-sutra",
        "amitabha-essential-explanation",
        "chan-guan-ce-jin"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "contemplation-sutra-four-books",
      "title": "觀經四帖疏",
      "shortTitle": "觀經四帖疏",
      "enTitle": "Commentary on the Contemplation Sūtra in Four Books",
      "aliases": [],
      "categories": [
        "patriarchs",
        "pureland"
      ],
      "type": "祖師著作",
      "translator": null,
      "author": "善導",
      "dynasty": "唐",
      "canonId": "T1753",
      "canonNote": null,
      "volumes": 4,
      "difficulty": "深入",
      "minutes": 720,
      "description": "善導大師註解觀無量壽經，确立本願稱名、凡夫入報的淨土教義，影響中日淨土宗。",
      "coreIdea": "本願稱名，凡夫入報，念佛往生是佛本願。",
      "audience": "適合研讀善導淨土思想者。",
      "excerpt": "一心專念彌陀名號，行住坐臥，不問時節久近。",
      "excerptSource": "《觀經四帖疏》",
      "keywords": [
        "善導大師",
        "本願稱名",
        "凡夫入報"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T1753",
      "relatedIds": [
        "contemplation-sutra",
        "infinite-life-sutra",
        "rebirth-treatise-commentary"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "rebirth-treatise-commentary",
      "title": "往生論註",
      "shortTitle": "往生論註",
      "enTitle": "Commentary on the Treatise on Rebirth",
      "aliases": [],
      "categories": [
        "patriarchs",
        "pureland"
      ],
      "type": "祖師著作",
      "translator": null,
      "author": "曇鸞",
      "dynasty": "北魏",
      "canonId": "T1819",
      "canonNote": null,
      "volumes": 2,
      "difficulty": "深入",
      "minutes": 360,
      "description": "曇鸞大師註解世親往生論，闡明他力本願與難行易行二道，是淨土教理的奠基之作。",
      "coreIdea": "他力本願，易行道中念佛往生。",
      "audience": "適合研讀淨土教理源流者。",
      "excerpt": "難行道者，諸佛菩薩自力修行；易行道者，信佛因緣。",
      "excerptSource": "《往生論註》",
      "keywords": [
        "曇鸞大師",
        "他力本願",
        "易行道"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T1819",
      "relatedIds": [
        "rebirth-treatise",
        "contemplation-sutra-four-books",
        "infinite-life-sutra"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "pure-land-ten-essentials",
      "title": "淨土十要",
      "shortTitle": "淨土十要",
      "enTitle": "Ten Essentials of the Pure Land",
      "aliases": [],
      "categories": [
        "patriarchs",
        "pureland"
      ],
      "type": "祖師著作",
      "translator": null,
      "author": "蕅益智旭（編）",
      "dynasty": "明",
      "canonId": null,
      "canonNote": "待查證：未見大正藏編號",
      "volumes": 2,
      "difficulty": "進階",
      "minutes": 720,
      "description": "蕅益大師選編淨土要籍十種，涵蓋經論註疏，是研讀淨土法門的入門叢書。",
      "coreIdea": "選要提綱，信願念佛，導歸極樂。",
      "audience": "適合系統研讀淨土法門者。",
      "excerpt": "信願持名，決定往生。",
      "excerptSource": "《淨土十要》",
      "keywords": [
        "蕅益大師",
        "淨土叢書",
        "信願"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": null,
      "relatedIds": [
        "amitabha-essential-explanation",
        "yinguang-writings",
        "amitabha-sutra"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "faith-mind-inscription",
      "title": "信心銘",
      "shortTitle": "信心銘",
      "enTitle": "Inscription on Faith in Mind (Xinxin Ming)",
      "aliases": [],
      "categories": [
        "patriarchs",
        "chan"
      ],
      "type": "祖師著作",
      "translator": null,
      "author": "僧璨",
      "dynasty": "隋",
      "canonId": "T2010",
      "canonNote": null,
      "volumes": 1,
      "difficulty": "進階",
      "minutes": 30,
      "description": "禪宗三祖僧璨大師的偈頌，闡明至道無難、唯嫌揀擇的不二心法，是禪門綱要。",
      "coreIdea": "至道無難，唯嫌揀擇；但莫憎愛，洞然明白。",
      "audience": "適合禪修者每日參讀、放下分別心。",
      "excerpt": "至道無難，唯嫌揀擇。",
      "excerptSource": "《信心銘》",
      "keywords": [
        "僧璨",
        "不二",
        "禪門綱要"
      ],
      "beginner": true,
      "featured": true,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T2010",
      "relatedIds": [
        "platform-sutra",
        "yongjia-song",
        "transmission-of-mind"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "yongjia-song",
      "title": "永嘉證道歌",
      "shortTitle": "證道歌",
      "enTitle": "Yongjia's Song of Enlightenment",
      "aliases": [],
      "categories": [
        "patriarchs",
        "chan"
      ],
      "type": "祖師著作",
      "translator": null,
      "author": "玄覺",
      "dynasty": "唐",
      "canonId": "T2014",
      "canonNote": null,
      "volumes": 1,
      "difficulty": "進階",
      "minutes": 60,
      "description": "永嘉玄覺大師悟道後所作偈頌，氣勢磅礴地闡述頓悟心法與修行境界。",
      "coreIdea": "君不見，絕學無為閑道人，不除妄想不求真。",
      "audience": "適合禪修者與欣賞禪詩者。",
      "excerpt": "君不見，絕學無為閑道人，不除妄想不求真。",
      "excerptSource": "《永嘉證道歌》",
      "keywords": [
        "玄覺",
        "頓悟",
        "禪詩"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T2014",
      "relatedIds": [
        "faith-mind-inscription",
        "platform-sutra",
        "linji-record"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "transmission-of-mind",
      "title": "傳心法要",
      "shortTitle": "傳心法要",
      "enTitle": "Essential Teachings on Transmission of Mind",
      "aliases": [],
      "categories": [
        "patriarchs",
        "chan"
      ],
      "type": "祖師著作",
      "translator": null,
      "author": "黃檗希運（裴休編）",
      "dynasty": "唐",
      "canonId": "T2012",
      "canonNote": null,
      "volumes": 1,
      "difficulty": "進階",
      "minutes": 120,
      "description": "黃檗希運禪師開示錄，闡明即心即佛、無心是道的禪宗心法，影響臨濟宗深遠。",
      "coreIdea": "即心即佛，無心是道，離一切相即名諸佛。",
      "audience": "適合深入禪宗心法者。",
      "excerpt": "即心即佛，上至諸佛，下至蠢動含靈，皆有佛性。",
      "excerptSource": "《傳心法要》",
      "keywords": [
        "黃檗希運",
        "即心即佛",
        "臨濟宗"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T2012",
      "relatedIds": [
        "linji-record",
        "platform-sutra",
        "faith-mind-inscription"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "linji-record",
      "title": "鎮州臨濟慧照禪師語錄",
      "shortTitle": "臨濟錄",
      "enTitle": "Record of Linji",
      "aliases": [
        "臨濟錄"
      ],
      "categories": [
        "patriarchs",
        "chan"
      ],
      "type": "祖師著作",
      "translator": null,
      "author": "義玄（慧然編）",
      "dynasty": "唐",
      "canonId": "T1985",
      "canonNote": null,
      "volumes": 1,
      "difficulty": "進階",
      "minutes": 180,
      "description": "臨濟義玄禪師語錄，以棒喝機鋒接引學人，建立臨濟宗的禪風，強調無位真人。",
      "coreIdea": "無位真人，隨處作主，立處皆真。",
      "audience": "適合研讀禪宗公案與臨濟禪風者。",
      "excerpt": "赤肉團上有一無位真人，常從汝等諸人面門出入。",
      "excerptSource": "《鎮州臨濟慧照禪師語錄》",
      "keywords": [
        "臨濟義玄",
        "棒喝",
        "無位真人"
      ],
      "beginner": false,
      "featured": true,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T1985",
      "relatedIds": [
        "transmission-of-mind",
        "blue-cliff-record",
        "gateless-gate"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "blue-cliff-record",
      "title": "佛果圜悟禪師碧巖錄",
      "shortTitle": "碧巖錄",
      "enTitle": "Blue Cliff Record",
      "aliases": [
        "碧巖錄"
      ],
      "categories": [
        "patriarchs",
        "chan"
      ],
      "type": "祖師著作",
      "translator": null,
      "author": "圓悟克勤",
      "dynasty": "宋",
      "canonId": "T2003",
      "canonNote": null,
      "volumes": 10,
      "difficulty": "深入",
      "minutes": 1800,
      "description": "雪竇重顯頌古百則，圓悟克勤評唱，是禪宗公案文學的巔峰，被譽為禪門第一書。",
      "coreIdea": "公案頌古，參究話頭，悟入祖師心印。",
      "audience": "適合深入參禪與研讀公案者。",
      "excerpt": "垂示云：乾坤窄，日月星辰一時黑。",
      "excerptSource": "《碧巖錄》",
      "keywords": [
        "公案",
        "頌古",
        "圓悟克勤"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T2003",
      "relatedIds": [
        "gateless-gate",
        "linji-record",
        "jingde-transmission-lamp"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "gateless-gate",
      "title": "無門關",
      "shortTitle": "無門關",
      "enTitle": "The Gateless Gate (Wumenguan)",
      "aliases": [],
      "categories": [
        "patriarchs",
        "chan"
      ],
      "type": "祖師著作",
      "translator": null,
      "author": "無門慧開",
      "dynasty": "宋",
      "canonId": "T2005",
      "canonNote": null,
      "volumes": 1,
      "difficulty": "進階",
      "minutes": 180,
      "description": "無門慧開選編四十八則公案並加評唱，以趙州狗子無佛性話頭最為著名。",
      "coreIdea": "大道無門，千差有路；透得此關，乾坤獨步。",
      "audience": "適合參話頭與研讀禪宗公案者。",
      "excerpt": "大道無門，千差有路。",
      "excerptSource": "《無門關》",
      "keywords": [
        "公案",
        "話頭",
        "無門慧開"
      ],
      "beginner": false,
      "featured": true,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T2005",
      "relatedIds": [
        "blue-cliff-record",
        "linji-record",
        "platform-sutra"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "jingde-transmission-lamp",
      "title": "景德傳燈錄",
      "shortTitle": "傳燈錄",
      "enTitle": "Jingde Record of the Transmission of the Lamp",
      "aliases": [
        "傳燈錄"
      ],
      "categories": [
        "patriarchs",
        "chan"
      ],
      "type": "祖師著作",
      "translator": null,
      "author": "道原",
      "dynasty": "宋",
      "canonId": "T2076",
      "canonNote": null,
      "volumes": 30,
      "difficulty": "深入",
      "minutes": 5400,
      "description": "記載禪宗歷代祖師傳承與機緣語句的燈錄，是研究禪宗歷史與公案的重要史料。",
      "coreIdea": "燈燈相傳，祖祖相授，心印不絕。",
      "audience": "適合研讀禪宗史與祖師公案者。",
      "excerpt": "世尊拈花，迦葉微笑。",
      "excerptSource": "《景德傳燈錄》",
      "keywords": [
        "禪宗史",
        "傳燈",
        "公案"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": "https://cbetaonline.dila.edu.tw/zh/T2076",
      "relatedIds": [
        "blue-cliff-record",
        "gateless-gate",
        "platform-sutra"
      ],
      "relatedSeriesIds": []
    },
    {
      "id": "chan-guan-ce-jin",
      "title": "禪關策進",
      "shortTitle": "禪關策進",
      "enTitle": "Spurring Students through the Chan Barrier",
      "aliases": [],
      "categories": [
        "patriarchs",
        "chan"
      ],
      "type": "祖師著作",
      "translator": null,
      "author": "袾宏（編）",
      "dynasty": "明",
      "canonId": null,
      "canonNote": "待查證：未見大正藏編號",
      "volumes": 1,
      "difficulty": "進階",
      "minutes": 180,
      "description": "蓮池大師選編歷代禪師開示與參禪方法，策勵學人勇猛精進、突破禪關。",
      "coreIdea": "參禪須具大信心、大憤心、大疑情。",
      "audience": "適合參禪修行者作為策進手冊。",
      "excerpt": "參禪一事，須具三要：大信心、大憤心、大疑情。",
      "excerptSource": "《禪關策進》",
      "keywords": [
        "蓮池大師",
        "參禪",
        "三要"
      ],
      "beginner": false,
      "featured": false,
      "sourceUrl": null,
      "relatedIds": [
        "yinguang-writings",
        "gateless-gate",
        "amitabha-commentary-notes"
      ],
      "relatedSeriesIds": []
    }
  ],
  "resources": [
    {
      "name": "CBETA Online",
      "enName": "CBETA Online",
      "feature": "中華電子佛典協會線上閱藏，支援經文搜尋、對照與引用",
      "enFeature": "Online canon reader with full-text search and citation tools",
      "audience": "研讀經文、查證出處者",
      "enAudience": "Readers studying texts and verifying citations",
      "official": true,
      "url": "https://cbetaonline.dila.edu.tw/"
    },
    {
      "name": "CBETA 漢文大藏經",
      "enName": "CBETA Chinese Buddhist Canon",
      "feature": "漢文大藏經電子版全文資料庫，可依部類瀏覽",
      "enFeature": "Full-text database of the Chinese Buddhist canon by category",
      "audience": "系統研讀大藏經者",
      "enAudience": "Those studying the canon systematically",
      "official": true,
      "url": "https://tripitaka.cbeta.org/"
    },
    {
      "name": "DeerPark",
      "enName": "DeerPark",
      "feature": "現代化佛經閱讀平台，介面簡潔，適合日常讀經",
      "enFeature": "Modern, clean scripture-reading platform for daily reading",
      "audience": "一般讀者與初學者",
      "enAudience": "General readers and beginners",
      "official": false,
      "url": "https://deerpark.app/"
    },
    {
      "name": "佛光山電子大藏經",
      "enName": "Fo Guang Shan Electronic Tripitaka",
      "feature": "佛光山編纂電子大藏經，含阿含藏、禪藏、淨土藏等專藏",
      "enFeature": "Fo Guang Shan electronic tripitaka with thematic collections",
      "audience": "研讀專藏與佛光山出版品者",
      "enAudience": "Readers of thematic collections and FGS publications",
      "official": true,
      "url": "https://etext.fgs.org.tw/"
    },
    {
      "name": "SAT 大正新脩大藏經",
      "enName": "SAT Daizōkyō Text Database",
      "feature": "東京大學 SAT 計畫，大正藏全文檢索與頁行對照",
      "enFeature": "University of Tokyo SAT project: Taishō canon full-text search",
      "audience": "學術研究與查證大正藏編號者",
      "enAudience": "Researchers verifying Taishō references",
      "official": true,
      "url": "https://21dzk.l.u-tokyo.ac.jp/SAT/"
    },
    {
      "name": "高麗大藏經",
      "enName": "Goryeo Tripitaka (KABC)",
      "feature": "東國大學高麗大藏經知識庫，含經版影像與校勘資料",
      "enFeature": "Dongguk University Goryeo Tripitaka knowledge base with images",
      "audience": "研究版本學與高麗藏者",
      "enAudience": "Researchers of textual editions and the Goryeo canon",
      "official": true,
      "url": "https://kabc.dongguk.edu/"
    }
  ]
};
