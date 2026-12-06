/* ==========================================================================
   日本百名山マップ（Hyakumeizan Atlas）— 全100座マスターデータ
   --------------------------------------------------------------------------
   ・配列順：深田久弥『日本百名山』（1964年）著書順 #1〜#100
   ・座標値：国土地理院 地理院地図 基準（緯度・経度）
   ========================================================================== */
(function (global) {
  "use strict";

  global.HYAKUMEIZAN_REGIONS = [
  {
    "id": "all",
    "name": "全国",
    "short": "全国",
    "bounds": [
      [
        30.1,
        129.8
      ],
      [
        45.5,
        145.6
      ]
    ]
  },
  {
    "id": "hokkaido",
    "name": "北海道",
    "short": "北海道",
    "bounds": [
      [
        42.3,
        140.2
      ],
      [
        45.4,
        145.5
      ]
    ]
  },
  {
    "id": "tohoku",
    "name": "東北",
    "short": "東北",
    "bounds": [
      [
        36.8,
        139.0
      ],
      [
        40.9,
        141.8
      ]
    ]
  },
  {
    "id": "kanto",
    "name": "関東・尾瀬・奥秩父",
    "short": "関東・奥秩父",
    "bounds": [
      [
        35.3,
        138.3
      ],
      [
        37.3,
        140.3
      ]
    ]
  },
  {
    "id": "joshinetsu",
    "name": "上信越",
    "short": "上信越",
    "bounds": [
      [
        36.4,
        137.8
      ],
      [
        37.3,
        139.3
      ]
    ]
  },
  {
    "id": "north-alps",
    "name": "北アルプス",
    "short": "北アルプス",
    "bounds": [
      [
        36.05,
        137.4
      ],
      [
        36.85,
        137.9
      ]
    ]
  },
  {
    "id": "yatsugatake-fuji",
    "name": "八ヶ岳・富士・御嶽",
    "short": "八ヶ岳・富士",
    "bounds": [
      [
        34.75,
        137.3
      ],
      [
        36.35,
        139.15
      ]
    ]
  },
  {
    "id": "central-south-alps",
    "name": "中央・南アルプス",
    "short": "中央・南アルプス",
    "bounds": [
      [
        35.25,
        137.45
      ],
      [
        35.9,
        138.4
      ]
    ]
  },
  {
    "id": "hokuriku-kinki",
    "name": "北陸・近畿・中国・四国",
    "short": "西日本・北陸",
    "bounds": [
      [
        33.5,
        132.9
      ],
      [
        36.3,
        137.0
      ]
    ]
  },
  {
    "id": "kyushu",
    "name": "九州",
    "short": "九州",
    "bounds": [
      [
        30.15,
        130.2
      ],
      [
        33.3,
        131.6
      ]
    ]
  }
];

  global.HYAKUMEIZAN_CITY_BASES = [
  {
    "id": "tokyo",
    "name": "東京駅",
    "lat": 35.68124,
    "lng": 139.76712
  },
  {
    "id": "osaka",
    "name": "大阪駅",
    "lat": 34.70249,
    "lng": 135.49595
  },
  {
    "id": "nagoya",
    "name": "名古屋駅",
    "lat": 35.17092,
    "lng": 136.88154
  },
  {
    "id": "sapporo",
    "name": "札幌駅",
    "lat": 43.06866,
    "lng": 141.35076
  },
  {
    "id": "sendai",
    "name": "仙台駅",
    "lat": 38.26014,
    "lng": 140.88244
  },
  {
    "id": "fukuoka",
    "name": "博多駅",
    "lat": 33.58973,
    "lng": 130.42073
  }
];

  global.HYAKUMEIZAN_QUIZ = [
  {
    "q": "深田久弥『日本百名山』の中で、最も標高が低い山（877m）はどれでしょう？",
    "options": [
      "開聞岳（鹿児島県）",
      "筑波山（茨城県）",
      "伊吹山（滋賀県・岐阜県）",
      "天城山（静岡県）"
    ],
    "answer": 1,
    "mountainId": 44,
    "explain": "筑波山は標高877mで百名山中もっとも低い山です。原則「標高1,500m以上」という選定基準の例外として、歴史と品格を讃えられ選出されました（2番目に低いのは開聞岳 924m）。"
  },
  {
    "q": "深田久弥の著書『日本百名山』で、第1座（最初）と第100座（最後）に登場する組み合わせは？",
    "options": [
      "富士山 → 利尻岳",
      "利尻岳 → 宮之浦岳",
      "大雪山 → 開聞岳",
      "鳥海山 → 富士山"
    ],
    "answer": 1,
    "mountainId": 1,
    "explain": "単行本『日本百名山』は北から南へ地域順に配列されており、第1座は北海道の利尻岳、第100座は鹿児島県・屋久島の宮之浦岳です（雑誌連載の最終回は筑波山と富士山でした）。"
  },
  {
    "q": "日本百名山の中で、標高3,000mを超える「3,000m峰」は全部で何座あるでしょう？",
    "options": [
      "8座",
      "11座",
      "13座",
      "21座"
    ],
    "answer": 2,
    "mountainId": 80,
    "explain": "富士山・北岳・奥穂高岳・間ノ岳・槍ヶ岳・悪沢岳・赤石岳・御嶽山・塩見岳・仙丈ヶ岳・乗鞍岳・立山・聖岳の計13座が百名山の3,000m峰です（剱岳は惜しくも2,999m！）。"
  },
  {
    "q": "47都道府県のうち、日本百名山が最も多く位置する（県境含む）都道府県はどこでしょう？",
    "options": [
      "長野県（県境含む30座）",
      "北海道（9座）",
      "群馬県（11座）",
      "山梨県（11座）"
    ],
    "answer": 0,
    "mountainId": 55,
    "explain": "長野県には北・中央・南アルプスや八ヶ岳・上信越の名峰が集まり、県境の山を含め実に30座もの日本百名山が位置しています（山頂点基準では29座とする資料もあります）。次いで新潟県・群馬県・山梨県などが続きます。"
  },
  {
    "q": "「日本の3,000m峰の中で最南端」に位置する日本百名山はどれでしょう？",
    "options": [
      "光岳",
      "赤石岳",
      "聖岳",
      "塩見岳"
    ],
    "answer": 2,
    "mountainId": 85,
    "explain": "南アルプス南部の聖岳（標高3,013m）が日本最南端の3,000m峰です。さらに南にある光岳（2,592m）はハイマツとライチョウの生息南限地として知られています。"
  },
  {
    "q": "「西日本最高峰（1,982m）」であり、鎖場と鋭い天狗岳で有名な日本百名山はどれでしょう？",
    "options": [
      "大山（鳥取県）",
      "宮之浦岳（鹿児島県）",
      "剣山（徳島県）",
      "石鎚山（愛媛県）"
    ],
    "answer": 3,
    "mountainId": 94,
    "explain": "愛媛県の石鎚山（天狗岳 1,982m）が西日本最高峰です。次いで徳島県の剣山（1,955m）、屋久島の宮之浦岳（1,936m）、奈良県の八経ヶ岳（1,915m）と続きます。"
  },
  {
    "q": "東北地方最高峰（2,356m）であり、尾瀬ヶ原の北東にそびえる日本百名山はどれでしょう？",
    "options": [
      "鳥海山",
      "岩手山",
      "燧ヶ岳",
      "飯豊山"
    ],
    "answer": 2,
    "mountainId": 28,
    "explain": "福島県・尾瀬国立公園の燧ヶ岳（柴安嵓 2,356m）が東北地方最高峰です。2番目は出羽富士こと鳥海山（2,236m）です。"
  },
  {
    "q": "別名「蝦夷富士（えぞふじ）」と呼ばれ、著書『日本百名山』では古称で記載されている山は？",
    "options": [
      "利尻岳",
      "後方羊蹄山（羊蹄山）",
      "斜里岳",
      "岩木山"
    ],
    "answer": 1,
    "mountainId": 9,
    "explain": "北海道の羊蹄山（1,898m）は、深田久弥の著書では古称である『後方羊蹄山（しりべしやま）』と記されています。"
  },
  {
    "q": "畳平バスターミナル（標高2,702m）から約1時間半で登頂でき「最も身近な3,000m峰」と呼ばれる山は？",
    "options": [
      "立山",
      "木曽駒ヶ岳",
      "乗鞍岳",
      "御嶽山"
    ],
    "answer": 2,
    "mountainId": 59,
    "explain": "北アルプス南端の乗鞍岳（剣ヶ峰 3,026m）は、畳平までシャトルバスでアクセスでき、標高差約320mほどで3,000m峰に立てます（木曽駒ヶ岳は2,956m）。"
  },
  {
    "q": "深田久弥が『日本百名山』の選定基準として掲げた「3つの要素」の正しい組み合わせはどれでしょう？",
    "options": [
      "標高・眺望・アクセス",
      "品格・歴史・個性",
      "火山・湿原・森林",
      "信仰・難易度・花"
    ],
    "answer": 1,
    "mountainId": 72,
    "explain": "深田久弥は『山の品格』『山の歴史』『個性のある山』の3要素に加え、原則標高1,500m以上・自らが登頂した山であることを選定条件としました。"
  }
];

  global.HYAKUMEIZAN_DATA = [
  {
    "id": 1,
    "name": "利尻岳",
    "bookName": "利尻岳",
    "kana": "りしりだけ",
    "romaji": "Mt. Rishiri",
    "alias": "利尻富士",
    "elevation": 1721,
    "elevRank": 84,
    "summitNote": "最高点：南峰 1,721m（登山可能最高点・北峰 1,719m）",
    "region": "hokkaido",
    "range": "利尻島",
    "prefectures": [
      "北海道"
    ],
    "park": "利尻礼文サロベツ国立公園",
    "lat": 45.17861,
    "lng": 141.24194,
    "gsiUrl": "https://maps.gsi.go.jp/#15/45.17861/141.24194",
    "wikiTitle": "利尻山",
    "difficulty": 4,
    "difficultyLabel": "上級・健脚",
    "courseTime": "日帰り 約9〜11時間",
    "bestSeason": "6月下旬〜9月",
    "tags": [
      "独立峰",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "日本最北の海に忽然とそびえ立つ標高1,721mの海上独立峰。深田久弥が著書の第1座に掲げた名峰で、優美な裾野から「利尻富士」と称えられる。固有種リシリヒナゲシなど高山植物も豊か。"
  },
  {
    "id": 2,
    "name": "羅臼岳",
    "bookName": "羅臼岳",
    "kana": "らうすだけ",
    "romaji": "Mt. Rausu",
    "alias": "知床富士",
    "elevation": 1661,
    "elevRank": 89,
    "summitNote": "",
    "region": "hokkaido",
    "range": "知床半島",
    "prefectures": [
      "北海道"
    ],
    "park": "知床国立公園",
    "lat": 44.07583,
    "lng": 145.12222,
    "gsiUrl": "https://maps.gsi.go.jp/#15/44.07583/145.12222",
    "wikiTitle": "羅臼岳",
    "difficulty": 4,
    "difficultyLabel": "上級・健脚",
    "courseTime": "日帰り 約9〜10時間",
    "bestSeason": "7月〜9月",
    "tags": [
      "火山",
      "世界遺産",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "世界自然遺産・知床半島の最高峰であり、オホーツク海と根室海峡を一望する雄大な活火山。溶岩ドームの山頂からは知床連山の稜線と国後島まで見渡せる。ヒグマ生息域のため万全の対策が必須。"
  },
  {
    "id": 3,
    "name": "斜里岳",
    "bookName": "斜里岳",
    "kana": "しゃりだけ",
    "romaji": "Mt. Shari",
    "alias": "斜里富士",
    "elevation": 1547,
    "elevRank": 94,
    "summitNote": "",
    "region": "hokkaido",
    "range": "知床半島",
    "prefectures": [
      "北海道"
    ],
    "park": "斜里岳道立自然公園",
    "lat": 43.76556,
    "lng": 144.71778,
    "gsiUrl": "https://maps.gsi.go.jp/#15/43.76556/144.71778",
    "wikiTitle": "斜里岳",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約7〜8時間",
    "bestSeason": "7月〜9月",
    "tags": [
      "独立峰",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "知床半島の付け根に端正な円錐形を描く秀峰。旧道では大小の滝と清流を何度も渡渉しながら登る沢歩きが名物で、新道（尾根道）と組み合わせた周回ルートが人気を集める。"
  },
  {
    "id": 4,
    "name": "阿寒岳",
    "bookName": "阿寒岳",
    "kana": "あかんだけ",
    "romaji": "Mt. Akan (Meakan)",
    "alias": "雌阿寒岳",
    "elevation": 1499,
    "elevRank": 96,
    "summitNote": "最高峰：雌阿寒岳 1,499m（阿寒富士 1,476m）",
    "region": "hokkaido",
    "range": "阿寒火山群",
    "prefectures": [
      "北海道"
    ],
    "park": "阿寒摩周国立公園",
    "lat": 43.38639,
    "lng": 144.00861,
    "gsiUrl": "https://maps.gsi.go.jp/#15/43.38639/144.00861",
    "wikiTitle": "雌阿寒岳",
    "difficulty": 2,
    "difficultyLabel": "初級",
    "courseTime": "日帰り 約4〜5時間",
    "bestSeason": "6月〜10月",
    "tags": [
      "火山",
      "日帰り可",
      "初心者向け"
    ],
    "volcanoAlert": "活火山のため、最新の噴火警戒レベルと登山口規制情報を気象庁・自治体で確認してください。",
    "summary": "神秘の湖オンネトーや阿寒湖を抱く活火山群で、百名山では噴煙たなびく最高峰・雌阿寒岳が代表峰。荒涼とした赤茶色の火口縁と青い火口沼のコントラストが圧倒的な景観を生む。"
  },
  {
    "id": 5,
    "name": "大雪山",
    "bookName": "大雪山",
    "kana": "たいせつざん",
    "romaji": "Mt. Daisetsuzan (Asahidake)",
    "alias": "カムイミンタラ（神々の遊ぶ庭）",
    "elevation": 2291,
    "elevRank": 43,
    "summitNote": "最高峰：旭岳 2,291m",
    "region": "hokkaido",
    "range": "大雪山系",
    "prefectures": [
      "北海道"
    ],
    "park": "大雪山国立公園",
    "lat": 43.66361,
    "lng": 142.85417,
    "gsiUrl": "https://maps.gsi.go.jp/#15/43.66361/142.85417",
    "wikiTitle": "大雪山",
    "difficulty": 2,
    "difficultyLabel": "初級〜中級",
    "courseTime": "日帰り 約5〜6時間（ロープウェイ利用）",
    "bestSeason": "7月〜9月",
    "tags": [
      "都道府県最高峰",
      "火山",
      "ロープウェイ有",
      "高山植物",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "北海道最高峰・旭岳（2,291m）を主峰とする広大な火山群。本州の3,000m級に匹敵する寒冷環境をもち、日本一早い9月中旬の紅葉と夏の大規模なお花畑は「神々の遊ぶ庭」の名にふさわしい。"
  },
  {
    "id": 6,
    "name": "トムラウシ山",
    "bookName": "トムラウシ",
    "kana": "とむらうしやま",
    "romaji": "Mt. Tomuraushi",
    "alias": "大雪の奥座敷",
    "elevation": 2141,
    "elevRank": 52,
    "summitNote": "",
    "region": "hokkaido",
    "range": "大雪山系",
    "prefectures": [
      "北海道"
    ],
    "park": "大雪山国立公園",
    "lat": 43.52722,
    "lng": 142.84889,
    "gsiUrl": "https://maps.gsi.go.jp/#15/43.52722/142.84889",
    "wikiTitle": "トムラウシ山",
    "difficulty": 5,
    "difficultyLabel": "難関・長丁場",
    "courseTime": "日帰り 約11〜13時間／1泊2日",
    "bestSeason": "7月下旬〜9月",
    "tags": [
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "大雪山系と十勝連峰をつなぐ奥深い秘峰。ロックガーデンや北沼など変化に富む地形とエゾナキウサギの生息地として知られるが、距離が長く気象変化も激しいため高い体力と装備が求められる。"
  },
  {
    "id": 7,
    "name": "十勝岳",
    "bookName": "十勝岳",
    "kana": "とかちだけ",
    "romaji": "Mt. Tokachi",
    "alias": "",
    "elevation": 2077,
    "elevRank": 56,
    "summitNote": "",
    "region": "hokkaido",
    "range": "大雪山系",
    "prefectures": [
      "北海道"
    ],
    "park": "大雪山国立公園",
    "lat": 43.41778,
    "lng": 142.68639,
    "gsiUrl": "https://maps.gsi.go.jp/#15/43.41778/142.68639",
    "wikiTitle": "十勝岳",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約6〜7時間",
    "bestSeason": "7月〜9月",
    "tags": [
      "火山",
      "日帰り可"
    ],
    "volcanoAlert": "活火山（ランクA相当の活動歴あり）。入山前に最新の火山活動状況を確認してください。",
    "summary": "美瑛・富良野の丘陵の彼方に堂々とそびえる十勝岳連峰の主峰。今も白煙を上げるグランド火口や溶岩流跡がダイナミックな火山の鼓動を伝え、夏には高山植物が火山礫を彩る。"
  },
  {
    "id": 8,
    "name": "幌尻岳",
    "bookName": "幌尻岳",
    "kana": "ぽろしりだけ",
    "romaji": "Mt. Poroshiri",
    "alias": "日高の盟主",
    "elevation": 2052,
    "elevRank": 58,
    "summitNote": "",
    "region": "hokkaido",
    "range": "日高山脈",
    "prefectures": [
      "北海道"
    ],
    "park": "日高山脈襟裳十勝国立公園",
    "lat": 42.71944,
    "lng": 142.68278,
    "gsiUrl": "https://maps.gsi.go.jp/#15/42.71944/142.68278",
    "wikiTitle": "幌尻岳",
    "difficulty": 5,
    "difficultyLabel": "難関・渡渉",
    "courseTime": "1泊2日〜2泊3日 約13〜15時間",
    "bestSeason": "7月下旬〜9月",
    "tags": [
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "北海道の背骨・日高山脈の最高峰にして、日本百名山屈指の難関。額平川コースでは10回以上の渡渉を要し、増水時は入山不可となる。山頂部には氷河が削った七つ沼カールが美しく広がる。"
  },
  {
    "id": 9,
    "name": "後方羊蹄山",
    "bookName": "後方羊蹄山",
    "kana": "しりべしやま",
    "romaji": "Mt. Yotei",
    "alias": "羊蹄山・蝦夷富士",
    "elevation": 1898,
    "elevRank": 75,
    "summitNote": "通称：羊蹄山",
    "region": "hokkaido",
    "range": "独立峰",
    "prefectures": [
      "北海道"
    ],
    "park": "支笏洞爺国立公園",
    "lat": 42.82667,
    "lng": 140.81139,
    "gsiUrl": "https://maps.gsi.go.jp/#15/42.82667/140.81139",
    "wikiTitle": "羊蹄山",
    "difficulty": 4,
    "difficultyLabel": "上級・健脚",
    "courseTime": "日帰り 約8〜10時間",
    "bestSeason": "7月〜9月",
    "tags": [
      "独立峰",
      "火山",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "ニセコ山麓に完璧な成層火山の姿を描く「蝦夷富士」。深田久弥は古称の『後方羊蹄山』を採用した。標高差約1,500mのタフな登りの先に、周囲約2kmの雄大な旧火口（お鉢）が待っている。"
  },
  {
    "id": 10,
    "name": "岩木山",
    "bookName": "岩木山",
    "kana": "いわきさん",
    "romaji": "Mt. Iwaki",
    "alias": "津軽富士",
    "elevation": 1625,
    "elevRank": 90,
    "summitNote": "",
    "region": "tohoku",
    "range": "独立峰",
    "prefectures": [
      "青森県"
    ],
    "park": "津軽国定公園",
    "lat": 40.65583,
    "lng": 140.30306,
    "gsiUrl": "https://maps.gsi.go.jp/#15/40.65583/140.30306",
    "wikiTitle": "岩木山",
    "difficulty": 2,
    "difficultyLabel": "初級",
    "courseTime": "日帰り 約3〜4時間（リフト利用）／約6時間",
    "bestSeason": "6月〜10月",
    "tags": [
      "都道府県最高峰",
      "独立峰",
      "火山",
      "ロープウェイ有",
      "初心者向け",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "津軽平野のどこからでも仰ぎ見られる青森県最高峰で「津軽富士」と親しまれる霊峰。八合目まで有料道路とリフトが通じており初心者も山頂を目指しやすい一方、百沢からの修験道コースは登り応え抜群。"
  },
  {
    "id": 11,
    "name": "八甲田山",
    "bookName": "八甲田山",
    "kana": "はっこうださん",
    "romaji": "Mt. Hakkoda",
    "alias": "八甲田大岳",
    "elevation": 1585,
    "elevRank": 93,
    "summitNote": "最高峰：大岳 1,585m",
    "region": "tohoku",
    "range": "奥羽山脈",
    "prefectures": [
      "青森県"
    ],
    "park": "十和田八幡平国立公園",
    "lat": 40.65889,
    "lng": 140.87722,
    "gsiUrl": "https://maps.gsi.go.jp/#15/40.65889/140.87722",
    "wikiTitle": "八甲田山",
    "difficulty": 2,
    "difficultyLabel": "初級",
    "courseTime": "日帰り 約4〜5時間",
    "bestSeason": "6月〜10月",
    "tags": [
      "火山",
      "ロープウェイ有",
      "初心者向け",
      "日帰り可",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "主峰・大岳を中心に18の火山が連なる山群。酸ヶ湯温泉からの周回コースでは、毛無岱の高層湿原に広がる木道と秋の錦秋が息をのむ美しさ。冬は巨大な樹氷群（スノーモンスター）の名所。"
  },
  {
    "id": 12,
    "name": "八幡平",
    "bookName": "八幡平",
    "kana": "はちまんたい",
    "romaji": "Mt. Hachimantai",
    "alias": "",
    "elevation": 1613,
    "elevRank": 91,
    "summitNote": "",
    "region": "tohoku",
    "range": "奥羽山脈",
    "prefectures": [
      "岩手県",
      "秋田県"
    ],
    "park": "十和田八幡平国立公園",
    "lat": 39.95778,
    "lng": 140.85417,
    "gsiUrl": "https://maps.gsi.go.jp/#15/39.95778/140.85417",
    "wikiTitle": "八幡平",
    "difficulty": 1,
    "difficultyLabel": "入門",
    "courseTime": "日帰り 約1〜2時間（見返峠より）",
    "bestSeason": "6月〜10月",
    "tags": [
      "火山",
      "初心者向け",
      "日帰り可",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "岩手・秋田県境に広がる標高1,600m級のなだらかな楯状火山台地。八幡沼やガマ沼などの火口湖と湿原を巡る木道が整備され、春の雪解け期に見られる鏡沼の「ドラゴンアイ」は世界的にも話題。"
  },
  {
    "id": 13,
    "name": "岩手山",
    "bookName": "岩手山",
    "kana": "いわてさん",
    "romaji": "Mt. Iwate",
    "alias": "南部片富士",
    "elevation": 2038,
    "elevRank": 59,
    "summitNote": "最高峰：薬師岳 2,038m",
    "region": "tohoku",
    "range": "奥羽山脈",
    "prefectures": [
      "岩手県"
    ],
    "park": "十和田八幡平国立公園",
    "lat": 39.8525,
    "lng": 141.00111,
    "gsiUrl": "https://maps.gsi.go.jp/#15/39.8525/141.00111",
    "wikiTitle": "岩手山",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約8〜9時間",
    "bestSeason": "7月〜10月",
    "tags": [
      "都道府県最高峰",
      "独立峰",
      "火山",
      "規制注意"
    ],
    "volcanoAlert": "火山活動の活発化（噴火警戒レベル2等）により入山規制が行われる場合があります。最新の規制情報を必ず確認してください。",
    "summary": "盛岡の街から望む雄姿が「南部片富士」と讃えられる岩手県最高峰。石川啄木や宮沢賢治にも愛された霊山で、広大なお鉢巡りと固有の高山植物コマクサの大群落が見どころ。"
  },
  {
    "id": 14,
    "name": "早池峰山",
    "bookName": "早池峰",
    "kana": "はやちねさん",
    "romaji": "Mt. Hayachine",
    "alias": "",
    "elevation": 1917,
    "elevRank": 72,
    "summitNote": "",
    "region": "tohoku",
    "range": "北上山地",
    "prefectures": [
      "岩手県"
    ],
    "park": "早池峰国定公園",
    "lat": 39.55861,
    "lng": 141.48861,
    "gsiUrl": "https://maps.gsi.go.jp/#15/39.55861/141.48861",
    "wikiTitle": "早池峰山",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約5〜6時間",
    "bestSeason": "6月中旬〜10月",
    "tags": [
      "高山植物",
      "岩稜・鎖場",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "古生代の蛇紋岩から成る北上山地の最高峰。ハヤチネウスユキソウをはじめとする希少な固有高山植物の宝庫として知られ、小田越からの登山道には名物のハシゴ場が待ち受ける。"
  },
  {
    "id": 15,
    "name": "鳥海山",
    "bookName": "鳥海山",
    "kana": "ちょうかいさん",
    "romaji": "Mt. Chokai",
    "alias": "出羽富士",
    "elevation": 2236,
    "elevRank": 44,
    "summitNote": "最高峰：新山 2,236m",
    "region": "tohoku",
    "range": "出羽山地",
    "prefectures": [
      "秋田県",
      "山形県"
    ],
    "park": "鳥海国定公園",
    "lat": 39.09917,
    "lng": 140.04889,
    "gsiUrl": "https://maps.gsi.go.jp/#15/39.09917/140.04889",
    "wikiTitle": "鳥海山",
    "difficulty": 4,
    "difficultyLabel": "上級・健脚",
    "courseTime": "日帰り 約8〜10時間／1泊2日",
    "bestSeason": "7月〜10月",
    "tags": [
      "都道府県最高峰",
      "独立峰",
      "火山",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "日本海から一気に標高2,236mまで駆け上がる「出羽富士」。山形県の最高峰であり、鳥海湖や千蛇谷の雪渓、固有種チョウカイフスマなど見どころが尽きない。山頂からは日本海に落ちる夕陽と影鳥海が絶景。"
  },
  {
    "id": 16,
    "name": "月山",
    "bookName": "月山",
    "kana": "がっさん",
    "romaji": "Mt. Gassan",
    "alias": "出羽三山の主峰",
    "elevation": 1984,
    "elevRank": 64,
    "summitNote": "",
    "region": "tohoku",
    "range": "出羽山地",
    "prefectures": [
      "山形県"
    ],
    "park": "磐梯朝日国立公園",
    "lat": 38.54889,
    "lng": 140.02694,
    "gsiUrl": "https://maps.gsi.go.jp/#15/38.54889/140.02694",
    "wikiTitle": "月山",
    "difficulty": 2,
    "difficultyLabel": "初級",
    "courseTime": "日帰り 約5〜6時間（八合目より）",
    "bestSeason": "7月〜9月",
    "tags": [
      "初心者向け",
      "日帰り可",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "羽黒山・湯殿山と並ぶ「出羽三山」の最高峰で、山頂に月山神社本宮が鎮座する修験の霊山。豪雪地帯のため夏でも広大な雪渓が残り、弥陀ヶ原湿原のニッコウキスゲやチングルマが訪れる人を癒やす。"
  },
  {
    "id": 17,
    "name": "朝日岳",
    "bookName": "朝日岳",
    "kana": "あさひだけ",
    "romaji": "Mt. Asahi (Oasahidake)",
    "alias": "大朝日岳",
    "elevation": 1871,
    "elevRank": 76,
    "summitNote": "最高峰：大朝日岳 1,871m",
    "region": "tohoku",
    "range": "朝日山地",
    "prefectures": [
      "山形県",
      "新潟県"
    ],
    "park": "磐梯朝日国立公園",
    "lat": 38.26056,
    "lng": 139.92222,
    "gsiUrl": "https://maps.gsi.go.jp/#15/38.26056/139.92222",
    "wikiTitle": "朝日岳 (山形県・新潟県)",
    "difficulty": 4,
    "difficultyLabel": "上級・健脚",
    "courseTime": "1泊2日 約11〜13時間",
    "bestSeason": "7月〜10月",
    "tags": [
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "東北屈指の広大な山域を誇る朝日連峰の主峰・大朝日岳。深いブナの原生林と優美な稜線がどこまでも続き、ヒメサユリ咲く初夏から草紅葉の秋まで、静かで奥深い東北の山旅を堪能できる。"
  },
  {
    "id": 18,
    "name": "蔵王山",
    "bookName": "蔵王山",
    "kana": "ざおうさん",
    "romaji": "Mt. Zao",
    "alias": "熊野岳",
    "elevation": 1841,
    "elevRank": 77,
    "summitNote": "最高峰：熊野岳 1,841m",
    "region": "tohoku",
    "range": "奥羽山脈",
    "prefectures": [
      "宮城県",
      "山形県"
    ],
    "park": "蔵王国定公園",
    "lat": 38.14361,
    "lng": 140.44,
    "gsiUrl": "https://maps.gsi.go.jp/#15/38.14361/140.44",
    "wikiTitle": "蔵王連峰",
    "difficulty": 1,
    "difficultyLabel": "入門〜初級",
    "courseTime": "日帰り 約2〜4時間（刈田峠より）",
    "bestSeason": "6月〜10月",
    "tags": [
      "都道府県最高峰",
      "火山",
      "初心者向け",
      "日帰り可",
      "ロープウェイ有"
    ],
    "volcanoAlert": null,
    "summary": "エメラルドグリーンの火口湖「御釜」で名高い宮城・山形県境の活火山連峰。宮城県の最高峰（屏風岳 1,825m・熊野岳 1,841m）を擁し、蔵王エコーラインを使えば気軽に壮大な火山稜線歩きを楽しめる。"
  },
  {
    "id": 19,
    "name": "飯豊山",
    "bookName": "飯豊山",
    "kana": "いいでさん",
    "romaji": "Mt. Iide",
    "alias": "東北アルプス",
    "elevation": 2105,
    "elevRank": 55,
    "summitNote": "飯豊本山 2,105m（連峰最高峰：大日岳 2,128m）",
    "region": "tohoku",
    "range": "飯豊山地",
    "prefectures": [
      "山形県",
      "福島県",
      "新潟県"
    ],
    "park": "磐梯朝日国立公園",
    "lat": 37.85472,
    "lng": 139.70722,
    "gsiUrl": "https://maps.gsi.go.jp/#15/37.85472/139.70722",
    "wikiTitle": "飯豊山",
    "difficulty": 5,
    "difficultyLabel": "難関・縦走",
    "courseTime": "2泊3日〜 約18時間以上",
    "bestSeason": "7月下旬〜9月",
    "tags": [
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "東北・越後の3県にまたがる重厚な大山塊で「東北アルプス」とも呼ばれる。登山口から稜線までが遠く健脚向けの縦走ルートとなるが、切合小屋から本山・大日岳へ続くお花畑と巨大な雪渓は圧巻。"
  },
  {
    "id": 20,
    "name": "吾妻山",
    "bookName": "吾妻山",
    "kana": "あづまさん",
    "romaji": "Mt. Azuma (Nishiazuma)",
    "alias": "西吾妻山",
    "elevation": 2035,
    "elevRank": 60,
    "summitNote": "最高峰：西吾妻山 2,035m",
    "region": "tohoku",
    "range": "奥羽山脈",
    "prefectures": [
      "山形県",
      "福島県"
    ],
    "park": "磐梯朝日国立公園",
    "lat": 37.73833,
    "lng": 140.14083,
    "gsiUrl": "https://maps.gsi.go.jp/#15/37.73833/140.14083",
    "wikiTitle": "吾妻山",
    "difficulty": 2,
    "difficultyLabel": "初級",
    "courseTime": "日帰り 約4〜5時間（天元台・グランデコ利用）",
    "bestSeason": "6月〜10月",
    "tags": [
      "火山",
      "ロープウェイ有",
      "初心者向け",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "山形・福島県境に東西約20kmにわたって連なる広大な火山群。最高峰・西吾妻山はロープウェイとリフトでアプローチしやすく、高層湿原の大凹や梵天岩の展望、冬の樹氷群など四季を通じて魅力的。"
  },
  {
    "id": 21,
    "name": "安達太良山",
    "bookName": "安達太良山",
    "kana": "あだたらやま",
    "romaji": "Mt. Adatara",
    "alias": "乳首山",
    "elevation": 1700,
    "elevRank": 85,
    "summitNote": "安達太良山 1,700m（連峰最高峰：箕輪山 1,728m・鉄山 1,709m）",
    "region": "tohoku",
    "range": "奥羽山脈",
    "prefectures": [
      "福島県"
    ],
    "park": "磐梯朝日国立公園",
    "lat": 37.62111,
    "lng": 140.28778,
    "gsiUrl": "https://maps.gsi.go.jp/#15/37.62111/140.28778",
    "wikiTitle": "安達太良山",
    "difficulty": 2,
    "difficultyLabel": "初級",
    "courseTime": "日帰り 約4〜5時間（ロープウェイ利用）",
    "bestSeason": "5月〜10月",
    "tags": [
      "火山",
      "ロープウェイ有",
      "初心者向け",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "高村光太郎『智恵子抄』で「ほんとの空がある」と詠われた名峰。乳首（ちくび）と呼ばれる特徴的な山頂岩峰と、爆裂火口・沼ノ平の荒々しい景観、下山後の岳温泉がハイカーを魅了する。"
  },
  {
    "id": 22,
    "name": "磐梯山",
    "bookName": "磐梯山",
    "kana": "ばんだいさん",
    "romaji": "Mt. Bandai",
    "alias": "会津富士",
    "elevation": 1816,
    "elevRank": 79,
    "summitNote": "",
    "region": "tohoku",
    "range": "奥羽山脈",
    "prefectures": [
      "福島県"
    ],
    "park": "磐梯朝日国立公園",
    "lat": 37.60111,
    "lng": 140.07222,
    "gsiUrl": "https://maps.gsi.go.jp/#15/37.60111/140.07222",
    "wikiTitle": "磐梯山",
    "difficulty": 2,
    "difficultyLabel": "初級",
    "courseTime": "日帰り 約4.5〜5.5時間",
    "bestSeason": "5月〜10月",
    "tags": [
      "独立峰",
      "火山",
      "初心者向け",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "猪苗代湖の北岸に美しい裾野を広げる「会津富士」。1888年の大噴火で形成された北側の荒々しい爆裂火口と裏磐梯・五色沼の湖沼群、南側の端正な山容という二面性が際立つ。"
  },
  {
    "id": 23,
    "name": "会津駒ヶ岳",
    "bookName": "会津駒ヶ岳",
    "kana": "あいづこまがたけ",
    "romaji": "Mt. Aizu-Komagatake",
    "alias": "",
    "elevation": 2133,
    "elevRank": 54,
    "summitNote": "",
    "region": "tohoku",
    "range": "越後山脈",
    "prefectures": [
      "福島県"
    ],
    "park": "尾瀬国立公園",
    "lat": 37.0475,
    "lng": 139.35361,
    "gsiUrl": "https://maps.gsi.go.jp/#15/37.0475/139.35361",
    "wikiTitle": "会津駒ヶ岳",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約7〜8時間",
    "bestSeason": "6月〜10月",
    "tags": [
      "日帰り可",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "奥会津・檜枝岐村にそびえる優美な高層湿原の山。山頂直下の駒の小屋周辺から中門岳にかけて、池塘が点在する天空の湿原とハクサンコザクラの群落が広がり、秋の草紅葉も格別。"
  },
  {
    "id": 24,
    "name": "那須岳",
    "bookName": "那須岳",
    "kana": "なすだけ",
    "romaji": "Mt. Nasu (Chausudake)",
    "alias": "茶臼岳",
    "elevation": 1915,
    "elevRank": 73,
    "summitNote": "茶臼岳 1,915m（連峰最高峰：三本槍岳 1,917m）",
    "region": "kanto",
    "range": "那須連山",
    "prefectures": [
      "栃木県",
      "福島県"
    ],
    "park": "日光国立公園",
    "lat": 37.12472,
    "lng": 139.96306,
    "gsiUrl": "https://maps.gsi.go.jp/#15/37.12472/139.96306",
    "wikiTitle": "那須岳",
    "difficulty": 1,
    "difficultyLabel": "入門〜初級",
    "courseTime": "日帰り 約2〜5時間（ロープウェイ利用）",
    "bestSeason": "5月〜10月",
    "tags": [
      "火山",
      "ロープウェイ有",
      "初心者向け",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "現在も噴気を上げる茶臼岳を中心に、朝日岳・三本槍岳が連なる北関東の名火山。ロープウェイで九合目まで登れる手軽さと、秋の姥ヶ平を真っ赤に染める紅葉の絶景で多くの登山者に愛される。"
  },
  {
    "id": 25,
    "name": "魚沼駒ヶ岳",
    "bookName": "魚沼駒ヶ岳",
    "kana": "うおぬまこまがたけ",
    "romaji": "Mt. Echigo-Komagatake",
    "alias": "越後駒ヶ岳",
    "elevation": 2003,
    "elevRank": 63,
    "summitNote": "通称：越後駒ヶ岳",
    "region": "joshinetsu",
    "range": "越後山脈",
    "prefectures": [
      "新潟県"
    ],
    "park": "越後三山只見国定公園",
    "lat": 37.12361,
    "lng": 139.07528,
    "gsiUrl": "https://maps.gsi.go.jp/#15/37.12361/139.07528",
    "wikiTitle": "越後駒ヶ岳",
    "difficulty": 4,
    "difficultyLabel": "上級・健脚",
    "courseTime": "日帰り 約8〜10時間／1泊2日",
    "bestSeason": "7月〜10月",
    "tags": [
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "八海山・中ノ岳とともに「越後三山」を構成する豪雪の名峰。枝折峠から延々と続く明神尾根は登り応えがあるが、秋には燃えるような全山紅葉と滝雲の絶景が広がる。"
  },
  {
    "id": 26,
    "name": "平ヶ岳",
    "bookName": "平ヶ岳",
    "kana": "ひらがたけ",
    "romaji": "Mt. Hiragatake",
    "alias": "秘境の湿原峰",
    "elevation": 2141,
    "elevRank": 52,
    "summitNote": "",
    "region": "joshinetsu",
    "range": "三国山脈",
    "prefectures": [
      "新潟県",
      "群馬県"
    ],
    "park": "越後三山只見国定公園",
    "lat": 37.00194,
    "lng": 139.17083,
    "gsiUrl": "https://maps.gsi.go.jp/#15/37.00194/139.17083",
    "wikiTitle": "平ヶ岳",
    "difficulty": 5,
    "difficultyLabel": "難関・長丁場",
    "courseTime": "日帰り 約10〜12時間（鷹ノ巣コース）",
    "bestSeason": "7月下旬〜10月",
    "tags": [
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "奥只見の最奥にどっしりと横たわる、その名の通り平らな山頂台地をもつ秘峰。山小屋がなく往復22kmの長丁場となるが、山頂に広がる池塘と玉子石、姫ノ池の楽園は苦労を忘れさせる美しさ。"
  },
  {
    "id": 27,
    "name": "巻機山",
    "bookName": "巻機山",
    "kana": "まきはたやま",
    "romaji": "Mt. Makihata",
    "alias": "",
    "elevation": 1967,
    "elevRank": 67,
    "summitNote": "",
    "region": "joshinetsu",
    "range": "三国山脈",
    "prefectures": [
      "新潟県",
      "群馬県"
    ],
    "park": "魚沼連峰県立自然公園",
    "lat": 36.97861,
    "lng": 138.96417,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.97861/138.96417",
    "wikiTitle": "巻機山",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約7〜8時間",
    "bestSeason": "7月〜10月",
    "tags": [
      "日帰り可",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "機織りの神話が伝わる上越国境の優美な名山。井戸尾根を登り切ると一転して広大なニッコウキスゲの草原と池塘群が広がり、秋の黄金色の草紅葉は越後の山々の中でも屈指の美しさを誇る。"
  },
  {
    "id": 28,
    "name": "燧ヶ岳",
    "bookName": "燧岳",
    "kana": "ひうちがたけ",
    "romaji": "Mt. Hiuchigatake",
    "alias": "東北最高峰",
    "elevation": 2356,
    "elevRank": 40,
    "summitNote": "最高峰：柴安嵓 2,356m（俎嵓 2,346m）",
    "region": "tohoku",
    "range": "越後山脈",
    "prefectures": [
      "福島県"
    ],
    "park": "尾瀬国立公園",
    "lat": 36.955,
    "lng": 139.28528,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.955/139.28528",
    "wikiTitle": "燧ヶ岳",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約7〜8時間",
    "bestSeason": "7月〜10月",
    "tags": [
      "都道府県最高峰",
      "火山",
      "日帰り可",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "尾瀬ヶ原の北東に王者の風格でそびえる東北地方最高峰（2,356m）。5つの峰をもつ火山で、尾瀬の湿原と木道、対岸の至仏山を見下ろす山頂からの大展望はまさに尾瀬の象徴。"
  },
  {
    "id": 29,
    "name": "至仏山",
    "bookName": "至仏山",
    "kana": "しぶつさん",
    "romaji": "Mt. Shibutsu",
    "alias": "",
    "elevation": 2228,
    "elevRank": 46,
    "summitNote": "",
    "region": "kanto",
    "range": "越後山脈",
    "prefectures": [
      "群馬県"
    ],
    "park": "尾瀬国立公園",
    "lat": 36.90361,
    "lng": 139.17333,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.90361/139.17333",
    "wikiTitle": "至仏山",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約6〜7時間",
    "bestSeason": "7月〜10月",
    "tags": [
      "高山植物",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "尾瀬ヶ原の西端に鎮座する蛇紋岩の名山。植生保護のため残雪期後の5月〜6月は入山禁止となり、7月の山開きとともにホソバヒナウスユキソウやオゼソウなど希少な高山植物が咲き誇る。"
  },
  {
    "id": 30,
    "name": "谷川岳",
    "bookName": "谷川岳",
    "kana": "たにがわだけ",
    "romaji": "Mt. Tanigawa",
    "alias": "トマノ耳・オキノ耳",
    "elevation": 1977,
    "elevRank": 66,
    "summitNote": "最高峰：オキノ耳 1,977m（トマノ耳 1,963m）",
    "region": "joshinetsu",
    "range": "三国山脈",
    "prefectures": [
      "群馬県",
      "新潟県"
    ],
    "park": "上信越高原国立公園",
    "lat": 36.83722,
    "lng": 138.93,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.83722/138.93",
    "wikiTitle": "谷川岳",
    "difficulty": 2,
    "difficultyLabel": "初級〜中級",
    "courseTime": "日帰り 約5〜6時間（ロープウェイ利用）",
    "bestSeason": "6月〜10月",
    "tags": [
      "ロープウェイ有",
      "日帰り可",
      "高山植物",
      "岩稜・鎖場"
    ],
    "volcanoAlert": null,
    "summary": "一ノ倉沢の大岩壁で知られるアルピニズムの聖地でありながら、天神尾根はロープウェイ利用で初心者でも登頂できる懐の深い名山。双耳峰（トマノ耳・オキノ耳）からの主脈縦走路は息をのむ雄大さ。"
  },
  {
    "id": 31,
    "name": "雨飾山",
    "bookName": "雨飾山",
    "kana": "あまかざりやま",
    "romaji": "Mt. Amakazari",
    "alias": "女神の横顔",
    "elevation": 1963,
    "elevRank": 68,
    "summitNote": "",
    "region": "joshinetsu",
    "range": "頸城山塊",
    "prefectures": [
      "新潟県",
      "長野県"
    ],
    "park": "妙高戸隠連山国立公園",
    "lat": 36.90194,
    "lng": 137.9625,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.90194/137.9625",
    "wikiTitle": "雨飾山",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約7〜8時間",
    "bestSeason": "6月〜10月",
    "tags": [
      "日帰り可",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "小谷温泉の奥に双耳峰の端正な姿を現す頸城の名峰。山頂直下の「笹平」では登山道が女性の横顔を描くことで知られ、秋のブナ林の紅葉と日本海・北アルプスの展望が素晴らしい。"
  },
  {
    "id": 32,
    "name": "苗場山",
    "bookName": "苗場山",
    "kana": "なえばさん",
    "romaji": "Mt. Naeba",
    "alias": "天空の田んぼ",
    "elevation": 2145,
    "elevRank": 50,
    "summitNote": "",
    "region": "joshinetsu",
    "range": "三国山脈",
    "prefectures": [
      "新潟県",
      "長野県"
    ],
    "park": "上信越高原国立公園",
    "lat": 36.84583,
    "lng": 138.69028,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.84583/138.69028",
    "wikiTitle": "苗場山",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約7〜9時間／1泊2日",
    "bestSeason": "7月〜10月",
    "tags": [
      "日帰り可",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "山頂に東西4kmにも及ぶ広大な高層湿原が広がる奇跡のテーブルマウンテン。無数の池塘に空が映り込む光景が苗代田に見えることが山名の由来で、ワタスゲや紅葉の時期はまさに天空の楽園。"
  },
  {
    "id": 33,
    "name": "妙高山",
    "bookName": "妙高山",
    "kana": "みょうこうさん",
    "romaji": "Mt. Myoko",
    "alias": "越後富士",
    "elevation": 2454,
    "elevRank": 39,
    "summitNote": "",
    "region": "joshinetsu",
    "range": "頸城山塊",
    "prefectures": [
      "新潟県"
    ],
    "park": "妙高戸隠連山国立公園",
    "lat": 36.89139,
    "lng": 138.11333,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.89139/138.11333",
    "wikiTitle": "妙高山",
    "difficulty": 3,
    "difficultyLabel": "中級〜上級",
    "courseTime": "日帰り 約7〜9時間（燕温泉より）",
    "bestSeason": "7月〜10月",
    "tags": [
      "火山",
      "岩稜・鎖場",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "北信五岳の最高峰であり「越後富士」と親しまれる二重式火山。燕温泉からのコースは秘湯・黄金の湯を抜け、大岩壁の鎖場を登り切った山頂から野尻湖・日本海・北アルプスまで見渡せる。"
  },
  {
    "id": 34,
    "name": "火打山",
    "bookName": "火打山",
    "kana": "ひうちやま",
    "romaji": "Mt. Hiuchi",
    "alias": "頸城最高峰",
    "elevation": 2462,
    "elevRank": 37,
    "summitNote": "",
    "region": "joshinetsu",
    "range": "頸城山塊",
    "prefectures": [
      "新潟県"
    ],
    "park": "妙高戸隠連山国立公園",
    "lat": 36.92278,
    "lng": 138.06806,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.92278/138.06806",
    "wikiTitle": "火打山",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約8〜9時間／1泊2日（高谷池ヒュッテ）",
    "bestSeason": "7月〜10月",
    "tags": [
      "高山植物",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "妙高山の北西に並ぶ頸城山塊の最高峰（2,462m）。高谷池と天狗の庭の池塘越しに仰ぎ見る三角錐の山頂は絵画のように美しく、ハクサンコザクラ咲く夏と草紅葉の秋は格別。ライチョウ生息の北限地。"
  },
  {
    "id": 35,
    "name": "高妻山",
    "bookName": "高妻山",
    "kana": "たかつまやま",
    "romaji": "Mt. Takatsuma",
    "alias": "戸隠富士",
    "elevation": 2353,
    "elevRank": 42,
    "summitNote": "",
    "region": "joshinetsu",
    "range": "戸隠連峰",
    "prefectures": [
      "長野県",
      "新潟県"
    ],
    "park": "妙高戸隠連山国立公園",
    "lat": 36.8,
    "lng": 138.05194,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.8/138.05194",
    "wikiTitle": "高妻山",
    "difficulty": 4,
    "difficultyLabel": "上級・健脚",
    "courseTime": "日帰り 約9〜11時間",
    "bestSeason": "7月〜10月",
    "tags": [
      "岩稜・鎖場"
    ],
    "volcanoAlert": null,
    "summary": "戸隠連峰の最高峰にして、修験道の信仰が息づくピラミダルな名峰。一不動から十阿弥陀までの石仏を辿る道は、最後に標高差約400mの急登が待ち受けるタフな健脚コース。"
  },
  {
    "id": 36,
    "name": "男体山",
    "bookName": "男体山",
    "kana": "なんたいさん",
    "romaji": "Mt. Nantai",
    "alias": "二荒山・日光富士",
    "elevation": 2486,
    "elevRank": 35,
    "summitNote": "",
    "region": "kanto",
    "range": "日光連山",
    "prefectures": [
      "栃木県"
    ],
    "park": "日光国立公園",
    "lat": 36.765,
    "lng": 139.49083,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.765/139.49083",
    "wikiTitle": "男体山",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約6〜7時間",
    "bestSeason": "5月〜10月",
    "tags": [
      "独立峰",
      "火山",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "中禅寺湖の北岸に堂々とそびえる日光山岳信仰の象徴。二荒山神社中宮祠の登拝門から標高差約1,200mを一気に直登する厳しいコースだが、山頂の大剣と眼下の中禅寺湖の眺望は感動的。"
  },
  {
    "id": 37,
    "name": "日光白根山",
    "bookName": "奥白根山",
    "kana": "にっこうしらねさん",
    "romaji": "Mt. Nikko-Shirane",
    "alias": "奥白根山・関東最高峰",
    "elevation": 2578,
    "elevRank": 32,
    "summitNote": "最高峰：奥白根山 2,578m",
    "region": "kanto",
    "range": "日光連山",
    "prefectures": [
      "栃木県",
      "群馬県"
    ],
    "park": "日光国立公園",
    "lat": 36.79861,
    "lng": 139.37583,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.79861/139.37583",
    "wikiTitle": "日光白根山",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約5〜6時間（ロープウェイ利用）",
    "bestSeason": "6月〜10月",
    "tags": [
      "都道府県最高峰",
      "火山",
      "ロープウェイ有",
      "日帰り可",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "関東以北の最高峰（2,578m）であり、栃木・群馬両県の最高地点。丸沼高原ロープウェイを使えば標高2,000mからスタートでき、五色沼や弥陀ヶ池など美しい火山湖を抱く稜線歩きが楽しめる。"
  },
  {
    "id": 38,
    "name": "皇海山",
    "bookName": "皇海山",
    "kana": "すかいさん",
    "romaji": "Mt. Sukai",
    "alias": "",
    "elevation": 2144,
    "elevRank": 51,
    "summitNote": "",
    "region": "kanto",
    "range": "足尾山地",
    "prefectures": [
      "栃木県",
      "群馬県"
    ],
    "park": "日光国立公園",
    "lat": 36.69,
    "lng": 139.33694,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.69/139.33694",
    "wikiTitle": "皇海山",
    "difficulty": 5,
    "difficultyLabel": "難関・長丁場",
    "courseTime": "日帰り 約10〜12時間（銀山平クラシックルート）",
    "bestSeason": "6月〜10月",
    "tags": [
      "岩稜・鎖場"
    ],
    "volcanoAlert": "群馬県側の栗原川林道は長期通行止めが続いており、栃木県側・銀山平からのクラシックルート（鎖場・長距離）での登山が基本となります。",
    "summary": "栃木・群馬県境の奥深い山域に静かにたたずむ信仰の山。かつて手軽だった群馬側林道の崩落以降、栃木県・銀山平から鋸山の険しい鎖場を越えるクラシックルートが主となり、一躍難関峰となった。"
  },
  {
    "id": 39,
    "name": "武尊山",
    "bookName": "武尊山",
    "kana": "ほたかやま",
    "romaji": "Mt. Joshu-Hotaka",
    "alias": "上州武尊山",
    "elevation": 2158,
    "elevRank": 49,
    "summitNote": "最高峰：沖武尊 2,158m",
    "region": "kanto",
    "range": "越後山脈",
    "prefectures": [
      "群馬県"
    ],
    "park": "群馬県立自然公園",
    "lat": 36.80528,
    "lng": 139.1325,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.80528/139.1325",
    "wikiTitle": "武尊山",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約6〜8時間",
    "bestSeason": "6月〜10月",
    "tags": [
      "岩稜・鎖場",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "北アルプスの穂高岳と区別して「上州武尊山」と呼ばれる日本武尊ゆかりの信仰峰。剣ヶ峰山の鋭い岩峰や鎖場を越えて主峰・沖武尊に立つと、谷川連峰から尾瀬・浅間山まで360度の大展望が広がる。"
  },
  {
    "id": 40,
    "name": "赤城山",
    "bookName": "赤城山",
    "kana": "あかぎやま",
    "romaji": "Mt. Akagi",
    "alias": "黒檜山",
    "elevation": 1828,
    "elevRank": 78,
    "summitNote": "最高峰：黒檜山 1,828m",
    "region": "kanto",
    "range": "独立峰（複成火山）",
    "prefectures": [
      "群馬県"
    ],
    "park": "県立赤城公園",
    "lat": 36.56028,
    "lng": 139.19333,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.56028/139.19333",
    "wikiTitle": "赤城山",
    "difficulty": 2,
    "difficultyLabel": "初級",
    "courseTime": "日帰り 約3.5〜4.5時間",
    "bestSeason": "4月〜11月",
    "tags": [
      "独立峰",
      "火山",
      "初心者向け",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "上毛三山の筆頭として群馬県中央部に広大な裾野を広げる複成火山。大沼・小沼のカルデラ湖を囲む外輪山の最高峰・黒檜山から駒ヶ岳への縦走コースは、首都圏からの日帰り百名山として抜群の人気。"
  },
  {
    "id": 41,
    "name": "草津白根山",
    "bookName": "草津白根山",
    "kana": "くさつしらねさん",
    "romaji": "Mt. Kusatsu-Shirane",
    "alias": "本白根山・白根山",
    "elevation": 2171,
    "elevRank": 48,
    "summitNote": "最高峰：本白根山 2,171m（白根山 2,160m）",
    "region": "kanto",
    "range": "上信越火山群",
    "prefectures": [
      "群馬県"
    ],
    "park": "上信越高原国立公園",
    "lat": 36.62278,
    "lng": 138.53194,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.62278/138.53194",
    "wikiTitle": "草津白根山",
    "difficulty": 2,
    "difficultyLabel": "初級（規制確認要）",
    "courseTime": "規制状況により変動",
    "bestSeason": "6月〜10月",
    "tags": [
      "火山",
      "高山植物",
      "規制注意"
    ],
    "volcanoAlert": "活火山のため、湯釜火口周辺および本白根山周辺で噴火警戒レベルに応じた立入規制が実施されています。最新の気象庁・草津町情報を必ず確認してください。",
    "summary": "天下の名湯・草津温泉の背後にそびえる活火山。神秘的なエメラルド色の火口湖「湯釜」とコマクサの群生地として知られ、火山活動に配慮しつつ豊かな自然美を体感できる山域。"
  },
  {
    "id": 42,
    "name": "四阿山",
    "bookName": "四阿山",
    "kana": "あずまやさん",
    "romaji": "Mt. Azumaya",
    "alias": "吾妻山",
    "elevation": 2354,
    "elevRank": 41,
    "summitNote": "",
    "region": "joshinetsu",
    "range": "菅平高原",
    "prefectures": [
      "群馬県",
      "長野県"
    ],
    "park": "上信越高原国立公園",
    "lat": 36.54167,
    "lng": 138.41306,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.54167/138.41306",
    "wikiTitle": "四阿山",
    "difficulty": 2,
    "difficultyLabel": "初級〜中級",
    "courseTime": "日帰り 約5〜6時間（菅平牧場より）",
    "bestSeason": "5月〜10月",
    "tags": [
      "初心者向け",
      "日帰り可",
      "火山"
    ],
    "volcanoAlert": null,
    "summary": "菅平高原の東にゆったりとした屋根のような山容を描く古火山。白山信仰の祠が並ぶ山頂からは北アルプス・八ヶ岳・浅間山の大パノラマが広がり、根子岳との縦走コースは花の百名山としても人気。"
  },
  {
    "id": 43,
    "name": "浅間山",
    "bookName": "浅間山",
    "kana": "あさまやま",
    "romaji": "Mt. Asama",
    "alias": "黒斑山・前掛山",
    "elevation": 2568,
    "elevRank": 33,
    "summitNote": "最高峰：釜山 2,568m（登山可能最高点：前掛山 2,524m／規制時は黒斑山 2,404m）",
    "region": "kanto",
    "range": "浅間山系",
    "prefectures": [
      "群馬県",
      "長野県"
    ],
    "park": "上信越高原国立公園",
    "lat": 36.40667,
    "lng": 138.52306,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.40667/138.52306",
    "wikiTitle": "浅間山",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約5〜7時間（黒斑山 約4時間）",
    "bestSeason": "5月〜10月",
    "tags": [
      "火山",
      "日帰り可",
      "規制注意"
    ],
    "volcanoAlert": "日本有数の活火山であり、山頂火口から500m以内は常時立入禁止、噴火警戒レベル2以上では前掛山も入山規制となります。事前に最新情報を確認してください。",
    "summary": "軽井沢・小諸の上空に白煙をたなびかせる日本を代表する活火山。外輪山の黒斑山から望む「ガトーショコラ」のような残雪の浅間山と広大な湯の平の景観は、関東屈指のフォトジェニックな絶景。"
  },
  {
    "id": 44,
    "name": "筑波山",
    "bookName": "筑波山",
    "kana": "つくばさん",
    "romaji": "Mt. Tsukuba",
    "alias": "紫峰",
    "elevation": 877,
    "elevRank": 100,
    "summitNote": "女体山 877m・男体山 871m",
    "region": "kanto",
    "range": "八溝山地",
    "prefectures": [
      "茨城県"
    ],
    "park": "水郷筑波国定公園",
    "lat": 36.22528,
    "lng": 140.10667,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.22528/140.10667",
    "wikiTitle": "筑波山",
    "difficulty": 1,
    "difficultyLabel": "入門",
    "courseTime": "日帰り 約3〜4時間（ケーブルカー・ロープウェイ有）",
    "bestSeason": "通年",
    "tags": [
      "独立峰",
      "初心者向け",
      "日帰り可",
      "ロープウェイ有"
    ],
    "volcanoAlert": null,
    "summary": "日本百名山の中で最も標高が低い（877m）ものの、「西の富士、東の筑波」と万葉集の時代から詠われてきた歴史と品格の名峰。男体山と女体山の双耳峰から関東平野と富士山を一望できる。"
  },
  {
    "id": 45,
    "name": "白馬岳",
    "bookName": "白馬岳",
    "kana": "しろうまだけ",
    "romaji": "Mt. Shirouma",
    "alias": "代馬岳",
    "elevation": 2932,
    "elevRank": 18,
    "summitNote": "",
    "region": "north-alps",
    "range": "飛騨山脈（後立山連峰）",
    "prefectures": [
      "長野県",
      "富山県"
    ],
    "park": "中部山岳国立公園",
    "lat": 36.75861,
    "lng": 137.75861,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.75861/137.75861",
    "wikiTitle": "白馬岳",
    "difficulty": 3,
    "difficultyLabel": "中級〜上級",
    "courseTime": "1泊2日 約11〜13時間",
    "bestSeason": "7月下旬〜10月",
    "tags": [
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "日本三大雪渓のひとつ「白馬大雪渓」と、国内最大級のお花畑を抱く後立山連峰の盟主。春の雪形「代掻き馬」が山名の由来で、白馬山荘や頂上宿舎を拠点に北アルプス屈指の稜線漫歩を楽しめる。"
  },
  {
    "id": 46,
    "name": "五竜岳",
    "bookName": "五竜岳",
    "kana": "ごりゅうだけ",
    "romaji": "Mt. Goryu",
    "alias": "武田菱の雪形",
    "elevation": 2814,
    "elevRank": 28,
    "summitNote": "",
    "region": "north-alps",
    "range": "飛騨山脈（後立山連峰）",
    "prefectures": [
      "長野県",
      "富山県"
    ],
    "park": "中部山岳国立公園",
    "lat": 36.65833,
    "lng": 137.75278,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.65833/137.75278",
    "wikiTitle": "五竜岳",
    "difficulty": 4,
    "difficultyLabel": "上級",
    "courseTime": "1泊2日 約11〜12時間（遠見尾根）",
    "bestSeason": "7月下旬〜10月",
    "tags": [
      "ロープウェイ有",
      "岩稜・鎖場",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "東面に武田家の家紋「武田菱」の雪形が現れる堂々たる岩峰。白馬五竜テレキャビンから遠見尾根を登るルートが一般的で、五竜山荘から岩稜を登り切った山頂では目前に鹿島槍ヶ岳と剱岳が迫る。"
  },
  {
    "id": 47,
    "name": "鹿島槍ヶ岳",
    "bookName": "鹿島槍岳",
    "kana": "かしまやりがたけ",
    "romaji": "Mt. Kashimayari",
    "alias": "双耳峰の貴公子",
    "elevation": 2889,
    "elevRank": 23,
    "summitNote": "南峰 2,889m・北峰 2,842m",
    "region": "north-alps",
    "range": "飛騨山脈（後立山連峰）",
    "prefectures": [
      "長野県",
      "富山県"
    ],
    "park": "中部山岳国立公園",
    "lat": 36.62444,
    "lng": 137.74694,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.62444/137.74694",
    "wikiTitle": "鹿島槍ヶ岳",
    "difficulty": 4,
    "difficultyLabel": "上級",
    "courseTime": "1泊2日 約12〜14時間",
    "bestSeason": "7月下旬〜10月",
    "tags": [
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "南峰と北峰が優美な吊尾根で結ばれた、北アルプス随一の気品ある双耳峰。柏原新道から種池山荘・爺ヶ岳を経て歩く稜線では、正面に立山・剱岳の大絶壁を仰ぎ見ながら天空の縦走を満喫できる。"
  },
  {
    "id": 48,
    "name": "剱岳",
    "bookName": "剱岳",
    "kana": "つるぎだけ",
    "romaji": "Mt. Tsurugi",
    "alias": "岩と雪の殿堂",
    "elevation": 2999,
    "elevRank": 14,
    "summitNote": "",
    "region": "north-alps",
    "range": "飛騨山脈（立山連峰）",
    "prefectures": [
      "富山県"
    ],
    "park": "中部山岳国立公園",
    "lat": 36.62333,
    "lng": 137.61694,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.62333/137.61694",
    "wikiTitle": "剱岳",
    "difficulty": 5,
    "difficultyLabel": "難関・岩稜",
    "courseTime": "1泊2日〜2泊3日（室堂〜剣山荘〜山頂）",
    "bestSeason": "7月下旬〜10月",
    "tags": [
      "岩稜・鎖場"
    ],
    "volcanoAlert": null,
    "summary": "標高2,999m、氷河（三ノ窓雪渓・小窓雪渓）が現存する「岩と雪の殿堂」。一般登山道では国内最難関とされ、カニのタテバイ・ヨコバイをはじめ13か所の鎖場を越えた者だけが立てる憧れの頂。"
  },
  {
    "id": 49,
    "name": "立山",
    "bookName": "立山本峰",
    "kana": "たてやま",
    "romaji": "Mt. Tateyama",
    "alias": "日本三霊山",
    "elevation": 3015,
    "elevRank": 12,
    "summitNote": "最高峰：大汝山 3,015m（雄山 3,003m・富士ノ折立 2,999m）",
    "region": "north-alps",
    "range": "飛騨山脈（立山連峰）",
    "prefectures": [
      "富山県"
    ],
    "park": "中部山岳国立公園",
    "lat": 36.57583,
    "lng": 137.61972,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.57583/137.61972",
    "wikiTitle": "立山",
    "difficulty": 2,
    "difficultyLabel": "初級〜中級",
    "courseTime": "日帰り 約4〜5時間（室堂より）",
    "bestSeason": "7月〜10月",
    "tags": [
      "3000m峰",
      "都道府県最高峰",
      "ロープウェイ有",
      "初心者向け",
      "日帰り可",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "富士山・白山と並ぶ日本三霊山のひとつにして富山県最高峰（大汝山 3,015m）。アルペンルートで標高2,450mの室堂まで到達でき、初心者でも3,000m峰の雄山神社峰本社やライチョウに出会える。"
  },
  {
    "id": 50,
    "name": "薬師岳",
    "bookName": "薬師岳",
    "kana": "やくしだけ",
    "romaji": "Mt. Yakushi",
    "alias": "北アルプスの貴婦人",
    "elevation": 2926,
    "elevRank": 19,
    "summitNote": "",
    "region": "north-alps",
    "range": "飛騨山脈（北アルプス）",
    "prefectures": [
      "富山県"
    ],
    "park": "中部山岳国立公園",
    "lat": 36.46889,
    "lng": 137.54472,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.46889/137.54472",
    "wikiTitle": "薬師岳",
    "difficulty": 4,
    "difficultyLabel": "上級",
    "courseTime": "1泊2日〜2泊3日（折立より）",
    "bestSeason": "7月下旬〜10月",
    "tags": [
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "広大な山容と国の特別天然記念物に指定された壮大なカール（圏谷）群をもつ名峰。折立から太郎平小屋を経て続くゆったりとした稜線には高山植物が咲き誇り、黒部源流の山々を一望できる。"
  },
  {
    "id": 51,
    "name": "黒部五郎岳",
    "bookName": "黒部五郎岳",
    "kana": "くろべごろうだけ",
    "romaji": "Mt. Kurobegoro",
    "alias": "中ノ俣岳",
    "elevation": 2840,
    "elevRank": 27,
    "summitNote": "",
    "region": "north-alps",
    "range": "飛騨山脈（北アルプス）",
    "prefectures": [
      "富山県",
      "岐阜県"
    ],
    "park": "中部山岳国立公園",
    "lat": 36.3925,
    "lng": 137.54,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.3925/137.54",
    "wikiTitle": "黒部五郎岳",
    "difficulty": 4,
    "difficultyLabel": "上級・縦走",
    "courseTime": "2泊3日〜（折立・新穂高より）",
    "bestSeason": "7月下旬〜10月",
    "tags": [
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "北アルプス最深部・黒部源流域にどっしりと鎮座する大峰。山頂東側に広がる巨大な「黒部五郎カール」は清流と花畑、巨石（ゴーロ）が織りなす桃源郷のような別世界で、縦走登山者の憧れの地。"
  },
  {
    "id": 52,
    "name": "水晶岳（黒岳）",
    "bookName": "黒岳",
    "kana": "すいしょうだけ",
    "romaji": "Mt. Suisho (Kurodake)",
    "alias": "黒岳・北アルプス最深部",
    "elevation": 2986,
    "elevRank": 15,
    "summitNote": "著書名：黒岳（通称：水晶岳）",
    "region": "north-alps",
    "range": "飛騨山脈（北アルプス）",
    "prefectures": [
      "富山県"
    ],
    "park": "中部山岳国立公園",
    "lat": 36.42639,
    "lng": 137.60278,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.42639/137.60278",
    "wikiTitle": "水晶岳",
    "difficulty": 5,
    "difficultyLabel": "難関・奥深山",
    "courseTime": "2泊3日〜3泊4日",
    "bestSeason": "7月下旬〜10月",
    "tags": [
      "岩稜・鎖場"
    ],
    "volcanoAlert": null,
    "summary": "北アルプスのまさにへそに位置する孤高の黒き岩峰。深田久弥は『黒岳』の名で掲載した。どの登山口からも遠く最低2泊を要するが、雲ノ平から望む鋭鋒の姿と360度のアルプス大展望は格別。"
  },
  {
    "id": 53,
    "name": "鷲羽岳",
    "bookName": "鷲羽岳",
    "kana": "わしばだけ",
    "romaji": "Mt. Washiba",
    "alias": "鷲の翼",
    "elevation": 2924,
    "elevRank": 20,
    "summitNote": "",
    "region": "north-alps",
    "range": "飛騨山脈（北アルプス）",
    "prefectures": [
      "長野県",
      "富山県"
    ],
    "park": "中部山岳国立公園",
    "lat": 36.40306,
    "lng": 137.60528,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.40306/137.60528",
    "wikiTitle": "鷲羽岳",
    "difficulty": 4,
    "difficultyLabel": "上級・縦走",
    "courseTime": "2泊3日〜",
    "bestSeason": "7月下旬〜10月",
    "tags": [
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "鷲が翼を広げたような優美な稜線と、コバルトブルーに輝く火口湖「鷲羽池」を抱く黒部源流の名峰。三俣山荘からの眺めは北アルプス屈指の美しさで、雲ノ平や槍ヶ岳への縦走のハイライト。"
  },
  {
    "id": 54,
    "name": "槍ヶ岳",
    "bookName": "槍ヶ岳",
    "kana": "やりがたけ",
    "romaji": "Mt. Yari",
    "alias": "日本のマッターホルン",
    "elevation": 3180,
    "elevRank": 5,
    "summitNote": "日本第5位",
    "region": "north-alps",
    "range": "飛騨山脈（北アルプス）",
    "prefectures": [
      "長野県",
      "岐阜県"
    ],
    "park": "中部山岳国立公園",
    "lat": 36.34194,
    "lng": 137.6475,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.34194/137.6475",
    "wikiTitle": "槍ヶ岳",
    "difficulty": 4,
    "difficultyLabel": "上級・岩稜",
    "courseTime": "2泊3日（上高地・新穂高より）",
    "bestSeason": "7月下旬〜10月",
    "tags": [
      "3000m峰",
      "岩稜・鎖場"
    ],
    "volcanoAlert": null,
    "summary": "天を突く鋭い穂先がすべての登山者を魅了する「日本のマッターホルン」（標高第5位 3,180m）。槍ヶ岳山荘から垂直に近いハシゴと鎖を登り切って立つ狭い山頂からは、日本中の名峰を見渡せる。"
  },
  {
    "id": 55,
    "name": "穂高岳",
    "bookName": "穂高岳",
    "kana": "ほたかだけ",
    "romaji": "Mt. Hotaka (Okuhotaka)",
    "alias": "奥穂高岳・日本第3位",
    "elevation": 3190,
    "elevRank": 3,
    "summitNote": "最高峰：奥穂高岳 3,190m（北アルプス最高峰）",
    "region": "north-alps",
    "range": "飛騨山脈（北アルプス）",
    "prefectures": [
      "長野県",
      "岐阜県"
    ],
    "park": "中部山岳国立公園",
    "lat": 36.28917,
    "lng": 137.64806,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.28917/137.64806",
    "wikiTitle": "穂高岳",
    "difficulty": 4,
    "difficultyLabel": "上級・岩稜",
    "courseTime": "2泊3日（上高地〜涸沢〜穂高岳山荘）",
    "bestSeason": "7月下旬〜10月",
    "tags": [
      "3000m峰",
      "都道府県最高峰",
      "岩稜・鎖場"
    ],
    "volcanoAlert": null,
    "summary": "日本第3位・北アルプス最高峰の奥穂高岳（3,190m）を主峰に、涸沢岳・北穂高岳・前穂高岳・西穂高岳が壮絶な岩壁を連ねる日本のアルプスの盟主。秋の涸沢カールの紅葉は日本一の山岳美と称される。"
  },
  {
    "id": 56,
    "name": "常念岳",
    "bookName": "常念岳",
    "kana": "じょうねんだけ",
    "romaji": "Mt. Jonen",
    "alias": "安曇野のシンボル",
    "elevation": 2857,
    "elevRank": 25,
    "summitNote": "",
    "region": "north-alps",
    "range": "飛騨山脈（常念山脈）",
    "prefectures": [
      "長野県"
    ],
    "park": "中部山岳国立公園",
    "lat": 36.32556,
    "lng": 137.7275,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.32556/137.7275",
    "wikiTitle": "常念岳",
    "difficulty": 3,
    "difficultyLabel": "中級〜上級",
    "courseTime": "1泊2日 約10〜11時間",
    "bestSeason": "7月〜10月",
    "tags": [
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "安曇野の田園風景の背後に端正なピラミッド型を描く常念山脈の主峰。山頂は槍・穂高連峰の大パノラマを真正面から望む特等席であり、蝶ヶ岳への稜線縦走は高山植物とライチョウの楽園。"
  },
  {
    "id": 57,
    "name": "笠ヶ岳",
    "bookName": "笠ヶ岳",
    "kana": "かさがたけ",
    "romaji": "Mt. Kasa",
    "alias": "",
    "elevation": 2898,
    "elevRank": 22,
    "summitNote": "",
    "region": "north-alps",
    "range": "飛騨山脈（北アルプス）",
    "prefectures": [
      "岐阜県"
    ],
    "park": "中部山岳国立公園",
    "lat": 36.31556,
    "lng": 137.55028,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.31556/137.55028",
    "wikiTitle": "笠ヶ岳",
    "difficulty": 4,
    "difficultyLabel": "上級・健脚",
    "courseTime": "1泊2日 約12〜13時間（笠新道）",
    "bestSeason": "7月下旬〜10月",
    "tags": [
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "播隆上人が槍ヶ岳開山前に修行した飛騨の名峰。名前の通り菅笠を伏せたような端正な山容を誇り、急登の笠新道を登り切った杓子平のお花畑と、対岸の槍・穂高連峰の夕景は忘れ難い。"
  },
  {
    "id": 58,
    "name": "焼岳",
    "bookName": "焼岳",
    "kana": "やけだけ",
    "romaji": "Mt. Yake",
    "alias": "北アルプス唯一の活火山",
    "elevation": 2455,
    "elevRank": 38,
    "summitNote": "最高点：南峰 2,455m（立入禁止）／登山可能：北峰 2,444m",
    "region": "north-alps",
    "range": "飛騨山脈（北アルプス）",
    "prefectures": [
      "長野県",
      "岐阜県"
    ],
    "park": "中部山岳国立公園",
    "lat": 36.22694,
    "lng": 137.58694,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.22694/137.58694",
    "wikiTitle": "焼岳",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約5〜6時間（新中の湯より）",
    "bestSeason": "6月〜10月",
    "tags": [
      "火山",
      "日帰り可",
      "規制注意"
    ],
    "volcanoAlert": "北アルプス唯一の活火山です。南峰は崩落・火山ガスのため常時立入禁止（登頂は北峰まで）。最新の噴火警戒レベルを必ず確認してください。",
    "summary": "上高地・大正池を生み出した北アルプス唯一の活火山。山頂付近では今も硫黄の噴気が勢いよく吹き出し、地球の息吹を間近に感じながら穂高連峰と梓川を見下ろす絶景を日帰りで楽しめる。"
  },
  {
    "id": 59,
    "name": "乗鞍岳",
    "bookName": "乗鞍岳",
    "kana": "のりくらだけ",
    "romaji": "Mt. Norikura",
    "alias": "剣ヶ峰・最も身近な3000m峰",
    "elevation": 3026,
    "elevRank": 11,
    "summitNote": "最高峰：剣ヶ峰 3,026m",
    "region": "north-alps",
    "range": "飛騨山脈（北アルプス）",
    "prefectures": [
      "長野県",
      "岐阜県"
    ],
    "park": "中部山岳国立公園",
    "lat": 36.10639,
    "lng": 137.55361,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.10639/137.55361",
    "wikiTitle": "乗鞍岳",
    "difficulty": 1,
    "difficultyLabel": "入門〜初級",
    "courseTime": "日帰り 約3時間（畳平バスターミナルより）",
    "bestSeason": "7月〜10月",
    "tags": [
      "3000m峰",
      "火山",
      "初心者向け",
      "日帰り可",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "23の峰と7つの湖を抱く北アルプス南端の巨大火山。標高2,702mの畳平までシャトルバスでアクセスでき、徒歩約1時間半で標高3,026mの剣ヶ峰に立てる「日本一登りやすい3,000m峰」。"
  },
  {
    "id": 60,
    "name": "御嶽山",
    "bookName": "御嶽山",
    "kana": "おんたけさん",
    "romaji": "Mt. Ontake",
    "alias": "木曽御嶽山",
    "elevation": 3067,
    "elevRank": 8,
    "summitNote": "最高峰：剣ヶ峰 3,067m",
    "region": "yatsugatake-fuji",
    "range": "独立峰（火山）",
    "prefectures": [
      "長野県",
      "岐阜県"
    ],
    "park": "御岳県立公園",
    "lat": 35.89278,
    "lng": 137.48028,
    "gsiUrl": "https://maps.gsi.go.jp/#15/35.89278/137.48028",
    "wikiTitle": "御嶽山",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約6〜7時間（田の原・ロープウェイ利用）",
    "bestSeason": "7月〜10月",
    "tags": [
      "3000m峰",
      "独立峰",
      "火山",
      "ロープウェイ有",
      "日帰り可",
      "規制注意"
    ],
    "volcanoAlert": "2014年噴火の教訓を踏まえ、ヘルメット携行が強く推奨されています。剣ヶ峰への立入規制期間・噴火警戒レベルを必ず事前確認してください。",
    "summary": "古来「御嶽講」の霊峰として厚く信仰されてきた標高3,067mの巨大独立火山。二ノ池や三ノ池など日本最高所の高山湖を湛え、信仰の碑が立ち並ぶ稜線からは中央・北アルプスを一望する。"
  },
  {
    "id": 61,
    "name": "美ヶ原",
    "bookName": "美ヶ原",
    "kana": "うつくしがはら",
    "romaji": "Utsukushigahara",
    "alias": "王ヶ頭",
    "elevation": 2034,
    "elevRank": 61,
    "summitNote": "最高峰：王ヶ頭 2,034m",
    "region": "yatsugatake-fuji",
    "range": "筑摩山地",
    "prefectures": [
      "長野県"
    ],
    "park": "八ヶ岳中信高原国定公園",
    "lat": 36.22583,
    "lng": 138.1075,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.22583/138.1075",
    "wikiTitle": "美ヶ原",
    "difficulty": 1,
    "difficultyLabel": "入門",
    "courseTime": "日帰り 約2〜3時間（山本小屋・自然保護センターより）",
    "bestSeason": "5月〜11月",
    "tags": [
      "初心者向け",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "長野県のほぼ中央に広がる標高2,000mの広大な溶岩台地。牧場と美しの塔が広がる草原を気軽に散策でき、最高点・王ヶ頭からは北・中央・南アルプス、八ヶ岳、浅間山、富士山まで見渡す360度の大展望。"
  },
  {
    "id": 62,
    "name": "霧ヶ峰",
    "bookName": "霧ヶ峰",
    "kana": "きりがみね",
    "romaji": "Kirigamine",
    "alias": "車山",
    "elevation": 1925,
    "elevRank": 71,
    "summitNote": "最高峰：車山 1,925m",
    "region": "yatsugatake-fuji",
    "range": "中信高原",
    "prefectures": [
      "長野県"
    ],
    "park": "八ヶ岳中信高原国定公園",
    "lat": 36.10306,
    "lng": 138.19667,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.10306/138.19667",
    "wikiTitle": "霧ヶ峰",
    "difficulty": 1,
    "difficultyLabel": "入門",
    "courseTime": "日帰り 約2〜3時間（車山肩より）",
    "bestSeason": "5月〜10月",
    "tags": [
      "初心者向け",
      "日帰り可",
      "ロープウェイ有",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "穏やかな草原と八島ヶ原湿原が広がる高原の名山。7月には一面を黄金色に染めるニッコウキスゲの大群落が見頃を迎え、最高峰・車山（1,925m）からは八ヶ岳と富士山を一望できる入門百名山。"
  },
  {
    "id": 63,
    "name": "蓼科山",
    "bookName": "蓼科山",
    "kana": "たてしなやま",
    "romaji": "Mt. Tateshina",
    "alias": "諏訪富士",
    "elevation": 2531,
    "elevRank": 34,
    "summitNote": "",
    "region": "yatsugatake-fuji",
    "range": "八ヶ岳連峰",
    "prefectures": [
      "長野県"
    ],
    "park": "八ヶ岳中信高原国定公園",
    "lat": 36.10361,
    "lng": 138.295,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.10361/138.295",
    "wikiTitle": "蓼科山",
    "difficulty": 2,
    "difficultyLabel": "初級〜中級",
    "courseTime": "日帰り 約4〜5時間（七合目より）",
    "bestSeason": "5月〜10月",
    "tags": [
      "独立峰",
      "火山",
      "初心者向け",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "八ヶ岳連峰の最北端に美しい円錐形を描く「諏訪富士」。七合目から日帰りで登れる好峰で、巨大な溶岩ブロックが敷き詰められた直径約100mの広い山頂は360度遮るもののない大展望台。"
  },
  {
    "id": 64,
    "name": "八ヶ岳",
    "bookName": "八ヶ岳",
    "kana": "やつがたけ",
    "romaji": "Mt. Yatsugatake (Akadake)",
    "alias": "赤岳",
    "elevation": 2899,
    "elevRank": 21,
    "summitNote": "最高峰：赤岳 2,899m",
    "region": "yatsugatake-fuji",
    "range": "八ヶ岳連峰",
    "prefectures": [
      "長野県",
      "山梨県"
    ],
    "park": "八ヶ岳中信高原国定公園",
    "lat": 35.97083,
    "lng": 138.37,
    "gsiUrl": "https://maps.gsi.go.jp/#15/35.97083/138.37",
    "wikiTitle": "八ヶ岳",
    "difficulty": 3,
    "difficultyLabel": "中級〜上級",
    "courseTime": "1泊2日 約9〜11時間（日帰り健脚可）",
    "bestSeason": "6月〜10月（冬山も人気）",
    "tags": [
      "岩稜・鎖場",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "最高峰・赤岳（2,899m）を中心に荒々しい岩峰の南八ヶ岳と苔むす森の北八ヶ岳が連なる名峰群。通年営業の山小屋が多くアクセスも良いため、夏の花旅から厳冬期の雪山入門まで一年中登山者で賑わう。"
  },
  {
    "id": 65,
    "name": "両神山",
    "bookName": "両神山",
    "kana": "りょうかみさん",
    "romaji": "Mt. Ryokami",
    "alias": "",
    "elevation": 1723,
    "elevRank": 83,
    "summitNote": "",
    "region": "kanto",
    "range": "奥秩父山塊",
    "prefectures": [
      "埼玉県"
    ],
    "park": "秩父多摩甲斐国立公園",
    "lat": 36.02333,
    "lng": 138.84139,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.02333/138.84139",
    "wikiTitle": "両神山",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約7〜8時間",
    "bestSeason": "4月〜11月",
    "tags": [
      "岩稜・鎖場",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "鋸歯状の鋭い岩尾根が印象的な奥秩父の名峰。古くから山岳信仰の霊山として崇められ、春のアカヤシオの花園と八丁尾根のスリリングな鎖場ルートが登山者の心をつかむ。"
  },
  {
    "id": 66,
    "name": "雲取山",
    "bookName": "雲取山",
    "kana": "くもとりやま",
    "romaji": "Mt. Kumotori",
    "alias": "東京都最高峰",
    "elevation": 2017,
    "elevRank": 62,
    "summitNote": "",
    "region": "kanto",
    "range": "奥秩父山塊",
    "prefectures": [
      "東京都",
      "埼玉県",
      "山梨県"
    ],
    "park": "秩父多摩甲斐国立公園",
    "lat": 35.85556,
    "lng": 138.94389,
    "gsiUrl": "https://maps.gsi.go.jp/#15/35.85556/138.94389",
    "wikiTitle": "雲取山",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "1泊2日 約10〜11時間（健脚日帰り可）",
    "bestSeason": "4月〜11月",
    "tags": [
      "都道府県最高峰",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "東京都・埼玉県・山梨県の3都県境に立つ東京都最高峰（2,017m）。鴨沢からの石尾根は明るく開放的で、晴れた日には堂々たる富士山を正面に仰ぎながら歩く爽快なロングトレイルが楽しめる。"
  },
  {
    "id": 67,
    "name": "甲武信ヶ岳",
    "bookName": "甲武信岳",
    "kana": "こぶしがたけ",
    "romaji": "Mt. Kobushi",
    "alias": "千曲川・荒川・笛吹川の源流",
    "elevation": 2475,
    "elevRank": 36,
    "summitNote": "",
    "region": "kanto",
    "range": "奥秩父山塊",
    "prefectures": [
      "埼玉県",
      "山梨県",
      "長野県"
    ],
    "park": "秩父多摩甲斐国立公園",
    "lat": 35.90889,
    "lng": 138.72889,
    "gsiUrl": "https://maps.gsi.go.jp/#15/35.90889/138.72889",
    "wikiTitle": "甲武信ヶ岳",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約8〜9時間／1泊2日",
    "bestSeason": "5月〜10月",
    "tags": [
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "甲斐（山梨）・武蔵（埼玉）・信濃（長野）の三国境に立ち、千曲川（信濃川）・荒川・笛吹川（富士川）の三大河川の源流を抱く奥秩父の要衝。原生林の苔むす森を抜けた山頂からは富士山と日本アルプスを一望。"
  },
  {
    "id": 68,
    "name": "金峰山",
    "bookName": "金峰山",
    "kana": "きんぷさん",
    "romaji": "Mt. Kinpu",
    "alias": "五丈岩の山",
    "elevation": 2599,
    "elevRank": 30,
    "summitNote": "",
    "region": "kanto",
    "range": "奥秩父山塊",
    "prefectures": [
      "山梨県",
      "長野県"
    ],
    "park": "秩父多摩甲斐国立公園",
    "lat": 35.87139,
    "lng": 138.62528,
    "gsiUrl": "https://maps.gsi.go.jp/#15/35.87139/138.62528",
    "wikiTitle": "金峰山 (山梨県・長野県)",
    "difficulty": 2,
    "difficultyLabel": "初級〜中級",
    "courseTime": "日帰り 約5〜6時間（大弛峠より）",
    "bestSeason": "5月〜10月",
    "tags": [
      "初心者向け",
      "日帰り可",
      "岩稜・鎖場"
    ],
    "volcanoAlert": null,
    "summary": "山頂に高さ15mもの花崗岩の巨岩「五丈岩」が屹立する奥秩父の盟主。車で行ける日本最高所の峠・大弛峠からなら手軽に日帰りでき、瑞牆山荘からのルートは原生林と森林限界の爽快な稜線が味わえる。"
  },
  {
    "id": 69,
    "name": "瑞牆山",
    "bookName": "瑞牆山",
    "kana": "みずがきやま",
    "romaji": "Mt. Mizugaki",
    "alias": "",
    "elevation": 2230,
    "elevRank": 45,
    "summitNote": "",
    "region": "kanto",
    "range": "奥秩父山塊",
    "prefectures": [
      "山梨県"
    ],
    "park": "秩父多摩甲斐国立公園",
    "lat": 35.89333,
    "lng": 138.59194,
    "gsiUrl": "https://maps.gsi.go.jp/#15/35.89333/138.59194",
    "wikiTitle": "瑞牆山",
    "difficulty": 2,
    "difficultyLabel": "初級〜中級",
    "courseTime": "日帰り 約5〜6時間",
    "bestSeason": "5月〜11月",
    "tags": [
      "岩稜・鎖場",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "花崗岩の巨大な岩峰群が針葉樹林から突き出す様はまるで水墨画の世界。大ヤスリ岩を見上げながら登る道は変化に富み、金峰山とセットで1泊2日縦走する登山者も多い。"
  },
  {
    "id": 70,
    "name": "大菩薩嶺",
    "bookName": "大菩薩岳",
    "kana": "だいぼさつれい",
    "romaji": "Mt. Daibosatsu",
    "alias": "雷岩・大菩薩峠",
    "elevation": 2057,
    "elevRank": 57,
    "summitNote": "",
    "region": "kanto",
    "range": "奥秩父山塊",
    "prefectures": [
      "山梨県"
    ],
    "park": "秩父多摩甲斐国立公園",
    "lat": 35.74889,
    "lng": 138.84556,
    "gsiUrl": "https://maps.gsi.go.jp/#15/35.74889/138.84556",
    "wikiTitle": "大菩薩嶺",
    "difficulty": 1,
    "difficultyLabel": "入門〜初級",
    "courseTime": "日帰り 約3.5〜4.5時間（上日川峠より）",
    "bestSeason": "4月〜11月",
    "tags": [
      "初心者向け",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "中里介山の小説『大菩薩峠』で名高い奥秩父南端の名山。上日川峠からなら標高差約470mで森林限界の稜線に出られ、富士山と南アルプスを一望する絶景パノラマは百名山入門に最適。"
  },
  {
    "id": 71,
    "name": "丹沢山",
    "bookName": "丹沢山",
    "kana": "たんざわさん",
    "romaji": "Mt. Tanzawa",
    "alias": "丹沢主脈（最高峰・蛭ヶ岳）",
    "elevation": 1673,
    "elevRank": 88,
    "summitNote": "山塊最高峰：蛭ヶ岳 1,673m（丹沢山山頂 1,567m）",
    "region": "kanto",
    "range": "丹沢山地",
    "prefectures": [
      "神奈川県"
    ],
    "park": "丹沢大山国定公園",
    "lat": 35.48639,
    "lng": 139.13889,
    "gsiUrl": "https://maps.gsi.go.jp/#15/35.48639/139.13889",
    "wikiTitle": "丹沢山",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約7〜8時間（大倉〜塔ノ岳〜丹沢山）",
    "bestSeason": "通年（春・秋が好適）",
    "tags": [
      "都道府県最高峰",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "首都圏に最も近い本格山域・丹沢の主峰群。大倉尾根（通称バカ尾根）を登り塔ノ岳から続く美しいブナと笹の稜線からは、手が届きそうなほど間近に富士山と相模湾の絶景が広がる。"
  },
  {
    "id": 72,
    "name": "富士山",
    "bookName": "富士山",
    "kana": "ふじさん",
    "romaji": "Mt. Fuji",
    "alias": "日本最高峰・不二山",
    "elevation": 3776,
    "elevRank": 1,
    "summitNote": "最高点：剣ヶ峰 3,776m（日本最高峰）",
    "region": "yatsugatake-fuji",
    "range": "独立峰（成層火山）",
    "prefectures": [
      "山梨県",
      "静岡県"
    ],
    "park": "富士箱根伊豆国立公園",
    "lat": 35.36083,
    "lng": 138.7275,
    "gsiUrl": "https://maps.gsi.go.jp/#15/35.36083/138.7275",
    "wikiTitle": "富士山",
    "difficulty": 3,
    "difficultyLabel": "中級（高山病注意）",
    "courseTime": "1泊2日 約10〜12時間（五合目より）",
    "bestSeason": "7月上旬〜9月上旬（開山期）",
    "tags": [
      "3000m峰",
      "都道府県最高峰",
      "独立峰",
      "火山",
      "世界遺産"
    ],
    "volcanoAlert": null,
    "summary": "言わずと知れた日本最高峰（3,776m）であり世界文化遺産。深田久弥も『日本百名山』の最後を富士山に託した。五合目から4つの登山ルートが伸び、お鉢巡りと山頂からの御来光は一生に一度の感動体験。"
  },
  {
    "id": 73,
    "name": "天城山",
    "bookName": "天城山",
    "kana": "あまぎさん",
    "romaji": "Mt. Amagi",
    "alias": "万三郎岳",
    "elevation": 1406,
    "elevRank": 97,
    "summitNote": "最高峰：万三郎岳 1,406m（万二郎岳 1,299m）",
    "region": "yatsugatake-fuji",
    "range": "伊豆半島",
    "prefectures": [
      "静岡県"
    ],
    "park": "富士箱根伊豆国立公園",
    "lat": 34.86278,
    "lng": 139.00167,
    "gsiUrl": "https://maps.gsi.go.jp/#15/34.86278/139.00167",
    "wikiTitle": "天城山",
    "difficulty": 2,
    "difficultyLabel": "初級",
    "courseTime": "日帰り 約4.5〜5.5時間（シャクナゲコース）",
    "bestSeason": "通年（5〜6月が好適）",
    "tags": [
      "火山",
      "初心者向け",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "伊豆半島中央部に連なる火山群の総称で、最高峰は万三郎岳（1,406m）。ブナやヒメシャラの美しい原生林に包まれ、5月下旬〜6月上旬には固有変種アマギシャクナゲが可憐な花を咲かせる。"
  },
  {
    "id": 74,
    "name": "木曽駒ヶ岳",
    "bookName": "木曽駒ヶ岳",
    "kana": "きそこまがたけ",
    "romaji": "Mt. Kiso-Komagatake",
    "alias": "中央アルプス最高峰",
    "elevation": 2956,
    "elevRank": 17,
    "summitNote": "",
    "region": "central-south-alps",
    "range": "木曽山脈（中央アルプス）",
    "prefectures": [
      "長野県"
    ],
    "park": "中央アルプス国定公園",
    "lat": 35.78944,
    "lng": 137.80444,
    "gsiUrl": "https://maps.gsi.go.jp/#15/35.78944/137.80444",
    "wikiTitle": "木曽駒ヶ岳",
    "difficulty": 2,
    "difficultyLabel": "初級",
    "courseTime": "日帰り 約4時間（ロープウェイ利用）",
    "bestSeason": "7月〜10月",
    "tags": [
      "ロープウェイ有",
      "初心者向け",
      "日帰り可",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "中央アルプスの最高峰（2,956m）。駒ヶ岳ロープウェイで標高2,612mの千畳敷カールまで一気に登れるため、初心者でも氷河地形のお花畑と宝剣岳の峻険な景観、3,000m級に迫る絶景を気軽に満喫できる。"
  },
  {
    "id": 75,
    "name": "空木岳",
    "bookName": "空木岳",
    "kana": "うつぎだけ",
    "romaji": "Mt. Utsugi",
    "alias": "",
    "elevation": 2864,
    "elevRank": 24,
    "summitNote": "",
    "region": "central-south-alps",
    "range": "木曽山脈（中央アルプス）",
    "prefectures": [
      "長野県"
    ],
    "park": "中央アルプス国定公園",
    "lat": 35.71889,
    "lng": 137.81722,
    "gsiUrl": "https://maps.gsi.go.jp/#15/35.71889/137.81722",
    "wikiTitle": "空木岳",
    "difficulty": 4,
    "difficultyLabel": "上級・健脚",
    "courseTime": "1泊2日 約11〜13時間（池山尾根）",
    "bestSeason": "7月下旬〜10月",
    "tags": [
      "岩稜・鎖場",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "花崗岩の白い砂礫と奇岩「駒石」が印象的な中央アルプス第2の高峰。池山尾根は標高差約1,600mの健脚コースだが、山頂直下の駒峰ヒュッテと東側の雄大なカール群、木曽駒からの縦走路が魅力。"
  },
  {
    "id": 76,
    "name": "恵那山",
    "bookName": "恵那山",
    "kana": "えなさん",
    "romaji": "Mt. Ena",
    "alias": "",
    "elevation": 2191,
    "elevRank": 47,
    "summitNote": "",
    "region": "central-south-alps",
    "range": "木曽山脈（中央アルプス）",
    "prefectures": [
      "長野県",
      "岐阜県"
    ],
    "park": "中央アルプス国定公園",
    "lat": 35.44361,
    "lng": 137.59722,
    "gsiUrl": "https://maps.gsi.go.jp/#15/35.44361/137.59722",
    "wikiTitle": "恵那山",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約6〜7時間（広河原より）",
    "bestSeason": "5月〜10月",
    "tags": [
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "中央アルプス最南端にどっしりと構える巨峰。天照大神の胞衣（えな）を納めたという神話に由来し、広河原ルートから登る深い針葉樹林と、山頂付近のシラビソに囲まれた避難小屋・展望台が特徴。"
  },
  {
    "id": 77,
    "name": "甲斐駒ヶ岳",
    "bookName": "甲斐駒ヶ岳",
    "kana": "かいこまがたけ",
    "romaji": "Mt. Kai-Komagatake",
    "alias": "南アルプスの貴公子",
    "elevation": 2967,
    "elevRank": 16,
    "summitNote": "",
    "region": "central-south-alps",
    "range": "赤石山脈（南アルプス）",
    "prefectures": [
      "山梨県",
      "長野県"
    ],
    "park": "南アルプス国立公園",
    "lat": 35.75806,
    "lng": 138.23667,
    "gsiUrl": "https://maps.gsi.go.jp/#15/35.75806/138.23667",
    "wikiTitle": "甲斐駒ヶ岳",
    "difficulty": 4,
    "difficultyLabel": "上級・健脚",
    "courseTime": "日帰り 約7〜8時間（北沢峠より）／1泊2日（黒戸尾根）",
    "bestSeason": "7月〜10月",
    "tags": [
      "岩稜・鎖場"
    ],
    "volcanoAlert": null,
    "summary": "真っ白な花崗岩の摩利支天とピラミダルな鋭峰が輝く「南アルプスの貴公子」。北沢峠からの日帰りコースと、日本三大急登に数えられる標高差2,200mの信仰の道「黒戸尾根」という2つの顔をもつ。"
  },
  {
    "id": 78,
    "name": "仙丈ヶ岳",
    "bookName": "仙丈岳",
    "kana": "せんじょうがたけ",
    "romaji": "Mt. Senjo",
    "alias": "南アルプスの女王",
    "elevation": 3033,
    "elevRank": 10,
    "summitNote": "",
    "region": "central-south-alps",
    "range": "赤石山脈（南アルプス）",
    "prefectures": [
      "山梨県",
      "長野県"
    ],
    "park": "南アルプス国立公園",
    "lat": 35.72,
    "lng": 138.18361,
    "gsiUrl": "https://maps.gsi.go.jp/#15/35.72/138.18361",
    "wikiTitle": "仙丈ヶ岳",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約7〜8時間（北沢峠より）／1泊2日",
    "bestSeason": "7月〜10月",
    "tags": [
      "3000m峰",
      "高山植物",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "小仙丈カール・薮沢カール・大仙丈カールの3つの氷河圏谷をまとう優雅な姿から「南アルプスの女王」と称えられる3,000m峰。北沢峠からなら日帰りも可能で、3,000m峰デビューにも絶好の一座。"
  },
  {
    "id": 79,
    "name": "鳳凰山",
    "bookName": "鳳凰山",
    "kana": "ほうおうざん",
    "romaji": "Mt. Hoo (Hoo-Sanzan)",
    "alias": "鳳凰三山（観音岳・地蔵岳・薬師岳）",
    "elevation": 2841,
    "elevRank": 26,
    "summitNote": "最高峰：観音岳 2,841m（薬師岳 2,780m・地蔵岳 2,764m）",
    "region": "central-south-alps",
    "range": "赤石山脈（南アルプス）",
    "prefectures": [
      "山梨県"
    ],
    "park": "南アルプス国立公園",
    "lat": 35.70167,
    "lng": 138.30472,
    "gsiUrl": "https://maps.gsi.go.jp/#15/35.70167/138.30472",
    "wikiTitle": "鳳凰山",
    "difficulty": 3,
    "difficultyLabel": "中級〜上級",
    "courseTime": "1泊2日 約11〜13時間",
    "bestSeason": "7月〜10月",
    "tags": [
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "薬師岳・観音岳・地蔵岳の三峰から成る白砂の稜線美。地蔵岳山頂に突き立つオベリスク（地蔵仏）の奇観と、白砂越しに仰ぎ見る日本第2位・北岳と富士山の共演は南アルプス屈指の絶景。"
  },
  {
    "id": 80,
    "name": "北岳",
    "bookName": "北岳",
    "kana": "きただけ",
    "romaji": "Mt. Kita",
    "alias": "日本第2位",
    "elevation": 3193,
    "elevRank": 2,
    "summitNote": "標高日本第2位（3,193m）",
    "region": "central-south-alps",
    "range": "赤石山脈（南アルプス）",
    "prefectures": [
      "山梨県"
    ],
    "park": "南アルプス国立公園",
    "lat": 35.67444,
    "lng": 138.23889,
    "gsiUrl": "https://maps.gsi.go.jp/#15/35.67444/138.23889",
    "wikiTitle": "北岳",
    "difficulty": 4,
    "difficultyLabel": "上級",
    "courseTime": "1泊2日〜2泊3日（広河原より）",
    "bestSeason": "7月〜10月",
    "tags": [
      "3000m峰",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "富士山に次ぐ日本第2位の高峰（3,193m）。東面に高さ600mの「北岳バットレス」の大岩壁を抱え、固有種キタダケソウが咲く6月下旬の草すべりから、間ノ岳へと続く天空の白峰三山縦走まで魅力満載。"
  },
  {
    "id": 81,
    "name": "間ノ岳",
    "bookName": "間ノ岳",
    "kana": "あいのだけ",
    "romaji": "Mt. Aino",
    "alias": "日本第3位タイ",
    "elevation": 3190,
    "elevRank": 3,
    "summitNote": "標高日本第3位タイ（奥穂高岳と同標高 3,190m）",
    "region": "central-south-alps",
    "range": "赤石山脈（南アルプス）",
    "prefectures": [
      "山梨県",
      "静岡県"
    ],
    "park": "南アルプス国立公園",
    "lat": 35.64611,
    "lng": 138.22833,
    "gsiUrl": "https://maps.gsi.go.jp/#15/35.64611/138.22833",
    "wikiTitle": "間ノ岳",
    "difficulty": 4,
    "difficultyLabel": "上級・縦走",
    "courseTime": "2泊3日（北岳〜間ノ岳 縦走）",
    "bestSeason": "7月下旬〜10月",
    "tags": [
      "3000m峰",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "2014年の改測で奥穂高岳と並ぶ日本第3位（3,190m）となった巨大峰。北岳と農鳥岳の間に堂々と横たわる大きな山容は圧巻で、北岳山荘から続く標高3,000mの天空稜線ではライチョウに出会えることも。"
  },
  {
    "id": 82,
    "name": "塩見岳",
    "bookName": "塩見岳",
    "kana": "しおみだけ",
    "romaji": "Mt. Shiomi",
    "alias": "南アルプスのへそ",
    "elevation": 3052,
    "elevRank": 9,
    "summitNote": "東峰 3,052m・西峰 3,047m",
    "region": "central-south-alps",
    "range": "赤石山脈（南アルプス）",
    "prefectures": [
      "長野県",
      "静岡県"
    ],
    "park": "南アルプス国立公園",
    "lat": 35.57306,
    "lng": 138.18361,
    "gsiUrl": "https://maps.gsi.go.jp/#15/35.57306/138.18361",
    "wikiTitle": "塩見岳",
    "difficulty": 4,
    "difficultyLabel": "上級・健脚",
    "courseTime": "1泊2日〜2泊3日（鳥倉より）",
    "bestSeason": "7月下旬〜10月",
    "tags": [
      "3000m峰",
      "岩稜・鎖場"
    ],
    "volcanoAlert": null,
    "summary": "南アルプスのほぼ中央に鎮座する3,052mの岩峰。兜のような特徴的な山頂からは、北に白峰三山・仙丈・甲斐駒、南に荒川・赤石・聖と南アルプス全山と富士山を360度ぐるりと見渡せる。"
  },
  {
    "id": 83,
    "name": "悪沢岳（荒川岳）",
    "bookName": "悪沢岳",
    "kana": "わるさわだけ",
    "romaji": "Mt. Warusawa (Arakawa-Higashi)",
    "alias": "荒川東岳・日本第6位",
    "elevation": 3141,
    "elevRank": 6,
    "summitNote": "荒川三山最高峰：悪沢岳（東岳）3,141m",
    "region": "central-south-alps",
    "range": "赤石山脈（南アルプス）",
    "prefectures": [
      "静岡県"
    ],
    "park": "南アルプス国立公園",
    "lat": 35.50083,
    "lng": 138.1825,
    "gsiUrl": "https://maps.gsi.go.jp/#15/35.50083/138.1825",
    "wikiTitle": "荒川岳",
    "difficulty": 5,
    "difficultyLabel": "難関・縦走",
    "courseTime": "2泊3日〜3泊4日（椹島より）",
    "bestSeason": "7月下旬〜9月",
    "tags": [
      "3000m峰",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "前岳・中岳・悪沢岳（東岳）から成る荒川三山の最高峰で、標高日本第6位（3,141m）。南アルプス南部の奥深さと、夏に中岳・前岳斜面を埋め尽くす圧倒的な高山植物のお花畑は国内有数。"
  },
  {
    "id": 84,
    "name": "赤石岳",
    "bookName": "赤石岳",
    "kana": "あかいしだけ",
    "romaji": "Mt. Akaishi",
    "alias": "赤石山脈の盟主・日本第7位",
    "elevation": 3121,
    "elevRank": 7,
    "summitNote": "標高日本第7位（3,121m）",
    "region": "central-south-alps",
    "range": "赤石山脈（南アルプス）",
    "prefectures": [
      "長野県",
      "静岡県"
    ],
    "park": "南アルプス国立公園",
    "lat": 35.46111,
    "lng": 138.15722,
    "gsiUrl": "https://maps.gsi.go.jp/#15/35.46111/138.15722",
    "wikiTitle": "赤石岳",
    "difficulty": 5,
    "difficultyLabel": "難関・縦走",
    "courseTime": "2泊3日〜3泊4日（椹島より）",
    "bestSeason": "7月下旬〜9月",
    "tags": [
      "3000m峰",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "南アルプス（赤石山脈）の名前の由来となった、重厚かつ気品あふれる標高第7位（3,121m）の大峰。山頂避難小屋に泊まれば、雲海の彼方から昇る富士山越しの朝日に染まる赤石を堪能できる。"
  },
  {
    "id": 85,
    "name": "聖岳",
    "bookName": "聖岳",
    "kana": "ひじりだけ",
    "romaji": "Mt. Hijiri",
    "alias": "日本最南端の3000m峰",
    "elevation": 3013,
    "elevRank": 13,
    "summitNote": "前聖岳 3,013m（奥聖岳 2,982m）",
    "region": "central-south-alps",
    "range": "赤石山脈（南アルプス）",
    "prefectures": [
      "長野県",
      "静岡県"
    ],
    "park": "南アルプス国立公園",
    "lat": 35.42278,
    "lng": 138.13972,
    "gsiUrl": "https://maps.gsi.go.jp/#15/35.42278/138.13972",
    "wikiTitle": "聖岳",
    "difficulty": 5,
    "difficultyLabel": "難関・縦走",
    "courseTime": "2泊3日（便ヶ島・椹島より）",
    "bestSeason": "7月下旬〜9月",
    "tags": [
      "3000m峰",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "日本の3,000m峰の中で最南端に位置する端正なピラミッド峰（3,013m）。聖平のシラビソ林と広大なイタドリ・お花畑を経て、小聖岳から大きく弧を描く稜線越しに見上げる山頂の姿は神々しい。"
  },
  {
    "id": 86,
    "name": "光岳",
    "bookName": "光岳",
    "kana": "てかりだけ",
    "romaji": "Mt. Tekari",
    "alias": "ハイマツ・ライチョウの南限",
    "elevation": 2592,
    "elevRank": 31,
    "summitNote": "",
    "region": "central-south-alps",
    "range": "赤石山脈（南アルプス）",
    "prefectures": [
      "長野県",
      "静岡県"
    ],
    "park": "南アルプス国立公園",
    "lat": 35.33806,
    "lng": 138.08389,
    "gsiUrl": "https://maps.gsi.go.jp/#15/35.33806/138.08389",
    "wikiTitle": "光岳",
    "difficulty": 5,
    "difficultyLabel": "難関・奥深山",
    "courseTime": "1泊2日〜2泊3日（易老渡より）",
    "bestSeason": "7月下旬〜9月",
    "tags": [
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "南アルプス最南部の秘峰で、石灰岩の白い巨岩「光石」が夕日に輝くことからこの名がついた。日本におけるハイマツ帯とライチョウの南限地として学術的にも貴重で、静謐な原生林の旅が楽しめる。"
  },
  {
    "id": 87,
    "name": "白山",
    "bookName": "白山",
    "kana": "はくさん",
    "romaji": "Mt. Haku",
    "alias": "日本三霊山・花の百名山",
    "elevation": 2702,
    "elevRank": 29,
    "summitNote": "最高峰：御前峰 2,702m",
    "region": "hokuriku-kinki",
    "range": "両白山地",
    "prefectures": [
      "石川県",
      "岐阜県"
    ],
    "park": "白山国立公園",
    "lat": 36.155,
    "lng": 136.77139,
    "gsiUrl": "https://maps.gsi.go.jp/#15/36.155/136.77139",
    "wikiTitle": "白山",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約8〜9時間／1泊2日（別当出合より）",
    "bestSeason": "7月〜10月",
    "tags": [
      "都道府県最高峰",
      "火山",
      "高山植物",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "富士山・立山と並ぶ日本三霊山のひとつにして石川県最高峰。ハクサンコザクラ・ハクサンフウロ・クロユリなど「ハクサン」の名を冠する高山植物が20種以上咲き誇る、日本屈指の花の楽園。"
  },
  {
    "id": 88,
    "name": "荒島岳",
    "bookName": "荒島岳",
    "kana": "あらしまだけ",
    "romaji": "Mt. Arashima",
    "alias": "大野富士",
    "elevation": 1523,
    "elevRank": 95,
    "summitNote": "",
    "region": "hokuriku-kinki",
    "range": "越美山地",
    "prefectures": [
      "福井県"
    ],
    "park": "奥越高原県立自然公園",
    "lat": 35.93417,
    "lng": 136.60139,
    "gsiUrl": "https://maps.gsi.go.jp/#15/35.93417/136.60139",
    "wikiTitle": "荒島岳",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約5.5〜6.5時間（勝原より）",
    "bestSeason": "5月〜11月",
    "tags": [
      "独立峰",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "福井県で唯一の日本百名山であり、深田久弥の故郷・越前大野の象徴「大野富士」。ブナの原生林と「もちがかべ」の急登を越えた山頂からは、真っ白な白山連峰と大野盆地の雲海を一望する。"
  },
  {
    "id": 89,
    "name": "伊吹山",
    "bookName": "伊吹山",
    "kana": "いぶきやま",
    "romaji": "Mt. Ibuki",
    "alias": "滋賀県最高峰",
    "elevation": 1377,
    "elevRank": 98,
    "summitNote": "",
    "region": "hokuriku-kinki",
    "range": "伊吹山地",
    "prefectures": [
      "滋賀県",
      "岐阜県"
    ],
    "park": "琵琶湖国定公園",
    "lat": 35.41778,
    "lng": 136.40639,
    "gsiUrl": "https://maps.gsi.go.jp/#15/35.41778/136.40639",
    "wikiTitle": "伊吹山",
    "difficulty": 1,
    "difficultyLabel": "入門〜中級",
    "courseTime": "日帰り 約1時間（ドライブウェイ利用）／約6時間（上野登山口）",
    "bestSeason": "5月〜10月",
    "tags": [
      "都道府県最高峰",
      "初心者向け",
      "日帰り可",
      "高山植物"
    ],
    "volcanoAlert": "上野登山口からの登山道は豪雨による崩落の影響で通行規制となる場合があります。最新情報を米原市公式サイトでご確認ください。",
    "summary": "滋賀県最高峰であり、関ヶ原と琵琶湖を見下ろす歴史と薬草の名山。日本武尊の伝説が残る山頂部には石灰岩特有の豊かなお花畑が広がり、世界的な豪雪記録（積雪1,182cm）の地としても知られる。"
  },
  {
    "id": 90,
    "name": "大台ヶ原山",
    "bookName": "大台ヶ原山",
    "kana": "おおだいがはらやま",
    "romaji": "Mt. Odaigahara",
    "alias": "日出ヶ岳・日本有数の多雨林",
    "elevation": 1695,
    "elevRank": 87,
    "summitNote": "最高峰：日出ヶ岳 1,695m",
    "region": "hokuriku-kinki",
    "range": "台高山脈",
    "prefectures": [
      "三重県",
      "奈良県"
    ],
    "park": "吉野熊野国立公園",
    "lat": 34.18528,
    "lng": 136.10917,
    "gsiUrl": "https://maps.gsi.go.jp/#15/34.18528/136.10917",
    "wikiTitle": "大台ヶ原山",
    "difficulty": 1,
    "difficultyLabel": "入門",
    "courseTime": "日帰り 約3.5〜4.5時間（東大台周回）",
    "bestSeason": "4月下旬〜11月",
    "tags": [
      "都道府県最高峰",
      "初心者向け",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "三重県最高峰・日出ヶ岳を擁する紀伊半島の隆起準平原。日本有数の多雨地帯が生む苔むしたトウヒ林、正木峠の立ち枯れの森、高さ800mの断崖絶壁「大蛇嵓（だいじゃぐら）」のスリルは唯一無二。"
  },
  {
    "id": 91,
    "name": "大峰山（八経ヶ岳）",
    "bookName": "大峰山",
    "kana": "おおみねさん",
    "romaji": "Mt. Omine (Hakkyogatake)",
    "alias": "八経ヶ岳・近畿最高峰",
    "elevation": 1915,
    "elevRank": 73,
    "summitNote": "最高峰：八経ヶ岳 1,915m（近畿地方最高峰）",
    "region": "hokuriku-kinki",
    "range": "紀伊山地（大峰山脈）",
    "prefectures": [
      "奈良県"
    ],
    "park": "吉野熊野国立公園",
    "lat": 34.17361,
    "lng": 135.9075,
    "gsiUrl": "https://maps.gsi.go.jp/#15/34.17361/135.9075",
    "wikiTitle": "八経ヶ岳",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約6〜7時間（行者還トンネル西口より）",
    "bestSeason": "5月〜11月",
    "tags": [
      "都道府県最高峰",
      "世界遺産",
      "日帰り可",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "修験道の聖地・大峯奥駈道が縦走する紀伊山地の主峰群で、最高峰・八経ヶ岳（1,915m）は近畿地方最高峰。7月には天然記念物のオオヤマレンゲが純白の花を咲かせ、世界遺産の森に気品を添える。"
  },
  {
    "id": 92,
    "name": "大山",
    "bookName": "大山",
    "kana": "だいせん",
    "romaji": "Mt. Daisen",
    "alias": "伯耆富士・中国地方最高峰",
    "elevation": 1729,
    "elevRank": 82,
    "summitNote": "最高峰：剣ヶ峰 1,729m（立入禁止）／登山可能最高点：弥山 1,709m",
    "region": "hokuriku-kinki",
    "range": "中国山地",
    "prefectures": [
      "鳥取県"
    ],
    "park": "大山隠岐国立公園",
    "lat": 35.37111,
    "lng": 133.54611,
    "gsiUrl": "https://maps.gsi.go.jp/#15/35.37111/133.54611",
    "wikiTitle": "大山 (鳥取県)",
    "difficulty": 2,
    "difficultyLabel": "初級〜中級",
    "courseTime": "日帰り 約5〜6時間（夏山登山道）",
    "bestSeason": "5月〜11月",
    "tags": [
      "都道府県最高峰",
      "独立峰",
      "火山",
      "初心者向け",
      "日帰り可",
      "規制注意"
    ],
    "volcanoAlert": "弥山から最高峰・剣ヶ峰への縦走路は崩壊が激しく危険なため通行禁止です。一般登山は弥山（1,709m）までとなります。",
    "summary": "中国地方唯一の日本百名山にして最高峰。西から見れば優雅な「伯耆富士」、北壁はアルプスさながらの大崩壊壁という劇的な山容をもち、西日本最大級のブナ林と弓ヶ浜・日本海の展望が素晴らしい。"
  },
  {
    "id": 93,
    "name": "剣山",
    "bookName": "剣山",
    "kana": "つるぎさん",
    "romaji": "Mt. Tsurugi",
    "alias": "太郎笈",
    "elevation": 1955,
    "elevRank": 69,
    "summitNote": "",
    "region": "hokuriku-kinki",
    "range": "四国山地",
    "prefectures": [
      "徳島県"
    ],
    "park": "剣山国定公園",
    "lat": 33.85361,
    "lng": 134.09417,
    "gsiUrl": "https://maps.gsi.go.jp/#15/33.85361/134.09417",
    "wikiTitle": "剣山",
    "difficulty": 1,
    "difficultyLabel": "入門〜初級",
    "courseTime": "日帰り 約2〜3時間（リフト利用）",
    "bestSeason": "5月〜11月",
    "tags": [
      "都道府県最高峰",
      "ロープウェイ有",
      "初心者向け",
      "日帰り可",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "徳島県最高峰・西日本第2位（1,955m）の霊峰。登山リフトで標高1,750mの西島駅まで上がれるため初心者にも親しみやすく、広大なミヤマクマザサの平頂部と次郎笈へ伸びる天空の笹稜線は四国随一の絶景。"
  },
  {
    "id": 94,
    "name": "石鎚山",
    "bookName": "石鎚山",
    "kana": "いしづちさん",
    "romaji": "Mt. Ishizuchi",
    "alias": "西日本最高峰・天狗岳",
    "elevation": 1982,
    "elevRank": 65,
    "summitNote": "最高峰：天狗岳 1,982m（弥山 1,974m）",
    "region": "hokuriku-kinki",
    "range": "四国山地",
    "prefectures": [
      "愛媛県"
    ],
    "park": "石鎚国定公園",
    "lat": 33.76778,
    "lng": 133.115,
    "gsiUrl": "https://maps.gsi.go.jp/#15/33.76778/133.115",
    "wikiTitle": "石鎚山",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約4〜6時間（ロープウェイ・土小屋利用）",
    "bestSeason": "5月〜11月",
    "tags": [
      "都道府県最高峰",
      "ロープウェイ有",
      "岩稜・鎖場",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "西日本最高峰（1,982m）にして日本七霊山のひとつ。試しの鎖から三の鎖まで続く豪快な垂直の鎖場（迂回路あり）と、弥山からナイフエッジのように突き出す天狗岳の鋭峰は圧巻の迫力。"
  },
  {
    "id": 95,
    "name": "九重山",
    "bookName": "九重山",
    "kana": "くじゅうさん",
    "romaji": "Mt. Kuju",
    "alias": "九州本土最高峰・中岳",
    "elevation": 1791,
    "elevRank": 80,
    "summitNote": "最高峰：中岳 1,791m（久住山 1,787m）",
    "region": "kyushu",
    "range": "九重火山群",
    "prefectures": [
      "大分県"
    ],
    "park": "阿蘇くじゅう国立公園",
    "lat": 33.08583,
    "lng": 131.24889,
    "gsiUrl": "https://maps.gsi.go.jp/#15/33.08583/131.24889",
    "wikiTitle": "九重山",
    "difficulty": 2,
    "difficultyLabel": "初級",
    "courseTime": "日帰り 約5〜6時間（牧ノ戸峠より）",
    "bestSeason": "通年（5〜6月・10〜11月が好適）",
    "tags": [
      "都道府県最高峰",
      "火山",
      "初心者向け",
      "日帰り可",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "九州本土最高峰・中岳（1,791m）や久住山・大船山が連なる雄大な火山群。坊ガツル湿原と法華院温泉を抱き、初夏のミヤマキリシマのピンク絨毯と秋の紅葉は九州登山の醍醐味。"
  },
  {
    "id": 96,
    "name": "祖母山",
    "bookName": "祖母山",
    "kana": "そぼさん",
    "romaji": "Mt. Sobo",
    "alias": "宮崎県最高峰",
    "elevation": 1756,
    "elevRank": 81,
    "summitNote": "",
    "region": "kyushu",
    "range": "九州山地",
    "prefectures": [
      "大分県",
      "宮崎県"
    ],
    "park": "祖母傾国定公園",
    "lat": 32.82806,
    "lng": 131.34694,
    "gsiUrl": "https://maps.gsi.go.jp/#15/32.82806/131.34694",
    "wikiTitle": "祖母山",
    "difficulty": 3,
    "difficultyLabel": "中級",
    "courseTime": "日帰り 約6〜7時間（北谷登山口より）",
    "bestSeason": "4月〜11月",
    "tags": [
      "都道府県最高峰",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "神話の里・高千穂の北にそびえる宮崎県最高峰（1,756m）。ユネスコエコパークに認定された豊かな原生林とアケボノツツジ・シャクナゲが彩る奥深い名峰で、傾山へと続く縦走路も名高い。"
  },
  {
    "id": 97,
    "name": "阿蘇山",
    "bookName": "阿蘇山",
    "kana": "あそさん",
    "romaji": "Mt. Aso",
    "alias": "阿蘇五岳・高岳",
    "elevation": 1592,
    "elevRank": 92,
    "summitNote": "最高峰：高岳 1,592m（中岳 1,506m）",
    "region": "kyushu",
    "range": "阿蘇カルデラ",
    "prefectures": [
      "熊本県"
    ],
    "park": "阿蘇くじゅう国立公園",
    "lat": 32.88444,
    "lng": 131.10389,
    "gsiUrl": "https://maps.gsi.go.jp/#15/32.88444/131.10389",
    "wikiTitle": "阿蘇山",
    "difficulty": 2,
    "difficultyLabel": "初級〜中級",
    "courseTime": "日帰り 約4〜5時間（仙酔峡・砂千里より）",
    "bestSeason": "4月〜11月",
    "tags": [
      "火山",
      "日帰り可",
      "規制注意"
    ],
    "volcanoAlert": "中岳第一火口は活発な火山活動により噴火警戒レベルに応じた立入規制が頻繁に変動します。必ず阿蘇火山火口規制情報を確認してください。",
    "summary": "世界有数の巨大カルデラの中央にそびえる阿蘇五岳（根子岳・高岳・中岳・烏帽子岳・杵島岳）。最高峰・高岳の荒々しい火山地形と、広大な草原・外輪山を見渡すスケール感は九州ならではの雄大さ。"
  },
  {
    "id": 98,
    "name": "霧島山",
    "bookName": "霧島山",
    "kana": "きりしまやま",
    "romaji": "Mt. Kirishima",
    "alias": "韓国岳・高千穂峰",
    "elevation": 1700,
    "elevRank": 85,
    "summitNote": "最高峰：韓国岳 1,700m（高千穂峰 1,574m）",
    "region": "kyushu",
    "range": "霧島連山",
    "prefectures": [
      "宮崎県",
      "鹿児島県"
    ],
    "park": "霧島錦江湾国立公園",
    "lat": 31.93417,
    "lng": 130.86167,
    "gsiUrl": "https://maps.gsi.go.jp/#15/31.93417/130.86167",
    "wikiTitle": "霧島山",
    "difficulty": 2,
    "difficultyLabel": "初級",
    "courseTime": "日帰り 約3.5〜4.5時間（えびの高原〜韓国岳）",
    "bestSeason": "通年（5〜6月・10〜11月が好適）",
    "tags": [
      "火山",
      "初心者向け",
      "日帰り可",
      "規制注意"
    ],
    "volcanoAlert": "新燃岳・えびの高原（硫黄山）周辺は噴火警戒レベルにより登山道が一部規制される場合があります。最新の規制情報を必ず確認してください。",
    "summary": "天孫降臨の神話が息づく火山群で、最高峰・韓国岳（1,700m）の直径900mの大火口と、神秘的な火口湖・大浪池や不動池のコントラストが見事。えびの高原から気軽に絶景の火山トレッキングを楽しめる。"
  },
  {
    "id": 99,
    "name": "開聞岳",
    "bookName": "開聞岳",
    "kana": "かいもんだけ",
    "romaji": "Mt. Kaimon",
    "alias": "薩摩富士",
    "elevation": 924,
    "elevRank": 99,
    "summitNote": "",
    "region": "kyushu",
    "range": "南薩火山群",
    "prefectures": [
      "鹿児島県"
    ],
    "park": "霧島錦江湾国立公園",
    "lat": 31.18,
    "lng": 130.52833,
    "gsiUrl": "https://maps.gsi.go.jp/#15/31.18/130.52833",
    "wikiTitle": "開聞岳",
    "difficulty": 2,
    "difficultyLabel": "初級",
    "courseTime": "日帰り 約4.5〜5.5時間",
    "bestSeason": "通年（春・秋・冬が好適）",
    "tags": [
      "独立峰",
      "火山",
      "初心者向け",
      "日帰り可"
    ],
    "volcanoAlert": null,
    "summary": "薩摩半島の最南端に完璧な円錐形を描く「薩摩富士」。標高924mながら海抜ほぼ0mから螺旋状に登るため登り応えがあり、山頂からは池田湖・桜島・東シナ海・遠く屋久島まで望む絶景が広がる。"
  },
  {
    "id": 100,
    "name": "宮之浦岳",
    "bookName": "宮ノ浦岳",
    "kana": "みやのうらだけ",
    "romaji": "Mt. Miyanoura",
    "alias": "九州最高峰・洋上アルプス",
    "elevation": 1936,
    "elevRank": 70,
    "summitNote": "九州地方最高峰（1,936m）",
    "region": "kyushu",
    "range": "屋久島",
    "prefectures": [
      "鹿児島県"
    ],
    "park": "屋久島国立公園",
    "lat": 30.33611,
    "lng": 130.50417,
    "gsiUrl": "https://maps.gsi.go.jp/#15/30.33611/130.50417",
    "wikiTitle": "宮之浦岳",
    "difficulty": 4,
    "difficultyLabel": "上級・健脚",
    "courseTime": "日帰り 約9〜11時間（淀川登山口）／1泊2日（縦走）",
    "bestSeason": "4月〜11月",
    "tags": [
      "都道府県最高峰",
      "世界遺産",
      "高山植物"
    ],
    "volcanoAlert": null,
    "summary": "日本百名山の最南端（第100座）にして九州最高峰（1,936m）。世界自然遺産・屋久島の中央にそびえ、縄文杉の巨木群や花之江河の高層湿原、花崗岩の奇岩が連なる「洋上アルプス」の絶頂を極める。"
  }
];
})(window);
