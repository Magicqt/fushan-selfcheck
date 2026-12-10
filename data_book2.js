// 《傅山医学全集》原书补充（二）—— 喘咳、痰证细分
// 来源：《大小诸证方论》PDF 第44-48页，OCR 后逐条校对。
// 剂量换算：1两=30g，1钱=3g，1分=0.3g。药名校正：山黄→山萸、积壳→枳壳、元参→玄参、瓜萎仁→瓜蒌仁。
(function(){
  var B = window.FUSHAN_BOOK_DATA;
  if (!B) return;

  B.categories.push(
    { id: "book_chuan", name: "原书 · 喘咳", desc: "短气、实喘、虚喘、抬肩大喘、肺嗽兼补肾、久嗽" },
    { id: "book_tan", name: "原书 · 痰证细分", desc: "治滞痰、治湿痰、寒痰、热痰、初病/已病/久病之痰、老痰、顽痰" }
  );

  B.conditions.push(
    /* ================= 喘咳（PDF 44-46） ================= */
    {
      id: "book-duanqi", name: "短气（似喘非喘）", category: "book_chuan", origin: "book",
      source: { book: "《大小诸证方论》·短气方", pdfPage: 44, bookPage: 24 },
      oneLine: "看着像喘其实不是喘，气冲上焦、壅塞于肺，本虚标实，误当实喘治会危险。",
      keyPoints: [
        "原文：'此症似乎喘而实非喘，作实喘治之立死矣。盖短气乃肾气虚耗，气冲于上焦，壅塞于肺经，症似有余而实为不足也。'",
        "与实喘鉴别：实喘气粗、喉中有声、抬肩；短气是气不够用、似喘非喘，属肾气虚。",
        "方中重用人参二两（60克）是关键，原书强调'妙在用人参之多，能下达气原'。"
      ],
      matchRule: { minTotal: 2, minPrimary: 1, tip: "似喘非喘、气短不足以息，勾两项即可；务必先与实喘鉴别。" },
      symptoms: [
        { id: "s1", text: "似喘非喘，气短不足以息、气往上冲", primary: true },
        { id: "s2", text: "胸中壅塞、呼吸费力但喉中无声", primary: true },
        { id: "s3", text: "不抬肩（与实喘不同）", primary: false },
        { id: "s4", text: "腰膝酸软、肾虚表现", primary: false }
      ],
      redFlagsSpecific: "真正喘促、喉中痰鸣、抬肩、不能平卧属实喘或急症，本条不适用；呼吸困难、口唇发绀立即就医。",
      formulas: [{
        name: "短气方", label: "原书正方",
        composition: [
          { herb: "山萸", classical: "三钱", gram: "9克" },
          { herb: "牛膝", classical: "三钱", gram: "9克" },
          { herb: "熟地", classical: "一两", gram: "30克" },
          { herb: "麦冬", classical: "五钱", gram: "15克" },
          { herb: "破故纸（补骨脂）", classical: "三钱", gram: "9克" },
          { herb: "人参", classical: "二两", gram: "60克" },
          { herb: "枸杞", classical: "三钱", gram: "9克" },
          { herb: "胡桃肉", classical: "三个", gram: "约15克" },
          { herb: "北五味", classical: "二钱", gram: "6克" }
        ],
        dosageNote: "人参二两（60克）为原方本貌，剂量很大，必须在医师指导下使用；不可自行照搬。",
        preparation: "水煎服。", course: "不过三剂而气平喘定。",
        usage: ["认准'似喘非喘'的短气，勿当实喘用苏叶、桔梗类宣散药。"],
        precautions: ["⚠ 人参剂量大，高血压、实证、热证及孕妇慎用，须医师面诊。", "破故纸即补骨脂。"],
        modifications: [],
        pharmacyNotes: "破故纸即补骨脂，盐炒用；胡桃肉即核桃仁。",
        mechanism: "重用人参下达气原、补气；熟地、山萸、枸杞、胡桃肉、破故纸补肾纳气；麦冬、五味子敛肺；牛膝引气下行。子母相生，水旺则火安，不上冲于咽门。"
      }]
    },
    {
      id: "book-shichuan", name: "实喘", category: "book_chuan", origin: "book",
      source: { book: "《大小诸证方论》·实喘方", pdfPage: 44, bookPage: 24 },
      oneLine: "气急、喉中有声、抬肩，看着重其实轻，一剂喘定。",
      keyPoints: [
        "原文：'实喘之症，气大急，喉中必作声，肩必抬起。'",
        "'看其症若重而实轻'——症状看着吓人，实为外感实邪，容易治。",
        "与虚喘鉴别：虚喘气少息、喉无声、肩不抬。"
      ],
      matchRule: { minTotal: 2, minPrimary: 1, tip: "气急、喉中有声、抬肩，勾两项即可；一剂喘定不必再剂。" },
      symptoms: [
        { id: "s1", text: "气大急、呼吸急促", primary: true },
        { id: "s2", text: "喉中作声（痰鸣/喘鸣）", primary: true },
        { id: "s3", text: "抬肩（耸肩呼吸）", primary: true },
        { id: "s4", text: "发病急、病程短", primary: false }
      ],
      redFlagsSpecific: "喘促伴口唇发绀、不能平卧、意识改变，或有心脏病史者，立即就医，不可仅靠本方。",
      formulas: [{
        name: "实喘方", label: "原书正方",
        composition: [
          { herb: "黄芩", classical: "二钱", gram: "6克" },
          { herb: "麦冬", classical: "三钱", gram: "9克" },
          { herb: "柴胡", classical: "一钱", gram: "3克" },
          { herb: "苏叶", classical: "一钱", gram: "3克" },
          { herb: "山豆根", classical: "一钱", gram: "3克" },
          { herb: "半夏", classical: "一钱", gram: "3克" },
          { herb: "乌药", classical: "一钱", gram: "3克" },
          { herb: "甘草", classical: "五分", gram: "1.5克" }
        ],
        dosageNote: "原书剂量照录并换算。",
        preparation: "水煎服。", course: "一剂喘定，不必再剂。",
        usage: ["认准实喘（气急、有声、抬肩）后服用。"],
        precautions: ["喘促严重、有心脏病史、孕妇立即就医。", "半夏用炮制品。"],
        modifications: [],
        pharmacyNotes: "半夏用姜半夏/法半夏；山豆根用量不宜过大。",
        mechanism: "柴胡、苏叶疏解外感；黄芩清肺热；半夏、乌药降气化痰；山豆根利咽；麦冬润肺；甘草调和。外感寒邪入里化热，故清热与宣散并用。"
      }]
    },
    {
      id: "book-xuchuan", name: "虚喘（救绝止喘汤）", category: "book_chuan", origin: "book",
      source: { book: "《大小诸证方论》·虚喘方", pdfPage: 44, bookPage: 24 },
      oneLine: "气少息、喉无声、肩不抬，肾气大虚、脾气将绝，属危重虚喘。",
      keyPoints: [
        "原文：'气少息而喉无声，肩不抬起也。此乃肾气大虚，脾气又复将绝，故奔冲而上，欲绝未绝也。'",
        "这是虚喘重症，原文方名'救绝止喘汤'，与实喘完全不同。",
        "凡久病之喘多气虚、初起之喘多实邪——久病喘更偏本条思路。"
      ],
      matchRule: { minTotal: 2, minPrimary: 1, tip: "气弱无声、不抬肩、久病体虚，勾两项即可；属虚喘重症。" },
      symptoms: [
        { id: "s1", text: "气息微弱、气少息", primary: true },
        { id: "s2", text: "喉中无声（无痰鸣）", primary: true },
        { id: "s3", text: "不抬肩", primary: true },
        { id: "s4", text: "久病、体虚、腰膝酸软", primary: false }
      ],
      redFlagsSpecific: "呼吸微弱、欲绝、四肢厥冷、大汗淋漓属危急重症，立即拨打急救电话，本方不可自行使用。",
      formulas: [{
        name: "救绝止喘汤", label: "原书正方",
        composition: [
          { herb: "人参", classical: "一两", gram: "30克" },
          { herb: "山萸", classical: "三钱", gram: "9克" },
          { herb: "熟地", classical: "一两", gram: "30克" },
          { herb: "牛膝", classical: "一钱", gram: "3克" },
          { herb: "北五味", classical: "一钱", gram: "3克" },
          { herb: "麦冬", classical: "五钱", gram: "15克" },
          { herb: "白芥子", classical: "三钱", gram: "9克" }
        ],
        dosageNote: "人参、熟地各一两（30克）为原方剂量，属重剂，必须在医师指导下使用。",
        preparation: "水煎服。", course: "原文未标明疗程。",
        usage: ["虚喘（气弱无声、不抬肩）方，与实喘严格区分。"],
        precautions: ["⚠ 本条属危重虚喘，务必先就医、在医师监护下用药，切勿自行抓药。", "人参、熟地剂量大，实证、热证忌用。"],
        modifications: [],
        pharmacyNotes: "白芥子化痰；牛膝引火下行。",
        mechanism: "人参大补元气、熟地山萸补肾纳气；麦冬、五味子敛肺纳气；牛膝引气归肾；白芥子化摄肾间之痰。重在补肾纳气以固本。"
      }]
    },
    {
      id: "book-taijian-chuan", name: "抬肩大喘（感风寒入肺）", category: "book_chuan", origin: "book",
      source: { book: "《大小诸证方论》·抬肩大喘方", pdfPage: 44, bookPage: 24 },
      oneLine: "外感风寒入肺，喘急抬肩、痰吐不出、不能躺卧。",
      keyPoints: [
        "原文：'人忽感风邪，寒入于肺，以致喘急肩抬气逆，痰吐不出，身不能卧。'",
        "此属外感寒邪，与虚喘、实喘均不同，重在发散肺气、化痰清热。"
      ],
      matchRule: { minTotal: 2, minPrimary: 1, tip: "突然受风后喘、抬肩、痰吐不出、不能平卧，勾两项即可。" },
      symptoms: [
        { id: "s1", text: "忽然受风后喘急、抬肩", primary: true },
        { id: "s2", text: "痰吐不出", primary: true },
        { id: "s3", text: "不能平卧", primary: true },
        { id: "s4", text: "气逆、胸闷", primary: false }
      ],
      redFlagsSpecific: "不能平卧、喘促严重需排查心肺急症；口唇发绀、胸痛者立即就医。",
      formulas: [{
        name: "抬肩大喘方", label: "原书正方",
        composition: [
          { herb: "射干", classical: "一钱", gram: "3克" },
          { herb: "柴胡", classical: "二钱", gram: "6克" },
          { herb: "茯苓", classical: "二钱", gram: "6克" },
          { herb: "麦冬", classical: "二钱", gram: "6克" },
          { herb: "桔梗", classical: "二钱", gram: "6克" },
          { herb: "当归", classical: "一钱", gram: "3克" },
          { herb: "黄芩", classical: "一钱", gram: "3克" },
          { herb: "半夏", classical: "一钱", gram: "3克" },
          { herb: "甘草", classical: "一钱", gram: "3克" }
        ],
        dosageNote: "原书剂量照录并换算。",
        preparation: "水煎服。", course: "原文未标明疗程。",
        usage: ["受风后突发喘急抬肩、痰不出者。"],
        precautions: ["喘促严重、不能平卧、心脏病史者先就医。", "半夏用炮制品。"],
        modifications: [],
        pharmacyNotes: "半夏用炮制品；射干利咽化痰。",
        mechanism: "柴胡、射干、桔梗辛散以发舒肺金之气；半夏去痰；黄芩清外感入里之热；茯苓、当归、麦冬、甘草安中和润，散中有养。"
      }]
    },
    {
      id: "book-feisou-bushen", name: "肺嗽兼补肾", category: "book_chuan", origin: "book",
      source: { book: "《大小诸证方论》·肺嗽兼补肾方", pdfPage: 46, bookPage: 26 },
      oneLine: "肺虚咳嗽，夜卧气归于肾、肺被心火所伤，故补肾以救肺。",
      keyPoints: [
        "原文：'肺嗽之症，本是肺虚，其补肺也明矣，奈何兼补肾也？不知肺经之气，夜卧必归于肾中。若肺经为心火所伤，必求救于子。'",
        "这是老师文稿里讲过的病种（肺嗽兼补肾），文稿未标全剂量，此处原方可补齐。",
        "熟地、麦冬各一两（30克）为原方剂量。"
      ],
      matchRule: { minTotal: 2, minPrimary: 1, tip: "久咳、夜间加重、肺虚表现，勾两项即可。" },
      symptoms: [
        { id: "s1", text: "咳嗽、肺虚（久咳不愈）", primary: true },
        { id: "s2", text: "夜间卧后咳嗽加重", primary: true },
        { id: "s3", text: "咽干、心烦（心火伤肺）", primary: false },
        { id: "s4", text: "腰膝酸软、肾虚表现", primary: false }
      ],
      redFlagsSpecific: "咯血、潮热盗汗、明显消瘦者需排查结核等，及时就医。",
      formulas: [{
        name: "肺嗽兼补肾方", label: "原书正方",
        composition: [
          { herb: "熟地", classical: "一两", gram: "30克" },
          { herb: "山萸", classical: "四钱", gram: "12克" },
          { herb: "麦冬", classical: "一两", gram: "30克" },
          { herb: "苏子", classical: "一钱", gram: "3克" },
          { herb: "玄参（元参）", classical: "五钱", gram: "15克" },
          { herb: "甘草", classical: "一钱", gram: "3克" },
          { herb: "牛膝", classical: "一钱", gram: "3克" },
          { herb: "沙参", classical: "三钱", gram: "9克" },
          { herb: "紫菀", classical: "五分", gram: "1.5克" },
          { herb: "天冬", classical: "一钱", gram: "3克" }
        ],
        dosageNote: "熟地、麦冬各一两（30克）为原方剂量。老师文稿讲到本方但未标全剂量，此处据原书补齐。",
        preparation: "水煎服。", course: "原文未标明疗程。",
        usage: ["肺虚久咳、夜间加重者。"],
        precautions: ["脾虚便溏者熟地、麦冬用量宜慎，需医师指导。", "咯血、消瘦者先排查器质性病变。"],
        modifications: [],
        pharmacyNotes: "元参即玄参；苏子、紫菀降气化痰止咳。",
        mechanism: "熟地、山萸补肾；麦冬、天冬、玄参、沙参养阴清肺、降心火；苏子、紫菀降气止咳；牛膝引气归肾；甘草调和。补肾以救肺（子能救母）。"
      }]
    },
    {
      id: "book-jiu-sou", name: "久嗽（诸般久咳）", category: "book_chuan", origin: "book",
      source: { book: "《大小诸证方论》·久嗽方/又治久嗽方", pdfPage: 45, bookPage: 25 },
      oneLine: "久咳不愈，原文有汤剂与蜜丸两法，'不论老少，神效'。",
      keyPoints: [
        "汤剂：人参、白芍、枣仁、五味子等，'二剂后服六味地黄丸'善后。",
        "蜜丸方：含硼砂、寒水石等，原文'不过十粒即见效，二十粒愈'，口中含化。",
        "又方极简：人参、当归、细茶各一钱，'一二服立效'。"
      ],
      matchRule: { minTotal: 2, minPrimary: 1, tip: "长期咳嗽、诸药不效，勾两项即可。" },
      symptoms: [
        { id: "s1", text: "久咳不愈、反复发作", primary: true },
        { id: "s2", text: "咳嗽日轻夜重或劳累加重", primary: false },
        { id: "s3", text: "体虚、气短", primary: false }
      ],
      redFlagsSpecific: "久咳超过一个月、咯血、发热、消瘦必须就医排查，不可只靠本方拖延。",
      formulas: [
        {
          name: "久嗽汤方", label: "汤剂",
          composition: [
            { herb: "人参", classical: "一钱", gram: "3克" },
            { herb: "白芍", classical: "三钱", gram: "9克" },
            { herb: "枣仁", classical: "三钱", gram: "9克" },
            { herb: "北五味", classical: "一钱", gram: "3克" },
            { herb: "益智仁", classical: "五分", gram: "1.5克" },
            { herb: "苏子", classical: "一钱", gram: "3克" },
            { herb: "白芥子", classical: "一钱", gram: "3克" }
          ],
          dosageNote: "原书剂量照录并换算。末味原OCR为'白芥子一'，据文义补为'一钱'。",
          preparation: "水煎服。", course: "二剂后，服六味地黄丸善后。",
          usage: ["久咳体虚者。"],
          precautions: ["久咳须排查器质性病变。"],
          modifications: [],
          pharmacyNotes: "枣仁即酸枣仁；益智仁即益智。",
          mechanism: "人参补气；白芍、枣仁敛阴安神；五味子、益智仁收敛；苏子、白芥子降气化痰。久咳后以六味地黄丸补肾固本。"
        },
        {
          name: "久嗽蜜丸方", label: "蜜丸",
          composition: [
            { herb: "乌梅", classical: "五钱", gram: "15克" },
            { herb: "薄荷", classical: "五分", gram: "1.5克" },
            { herb: "杏仁", classical: "一钱", gram: "3克" },
            { herb: "硼砂", classical: "一钱", gram: "3克" },
            { herb: "人参（童便浸）", classical: "一钱", gram: "3克" },
            { herb: "五味子（酒浸蒸）", classical: "五钱", gram: "15克" },
            { herb: "寒水石（火煅）", classical: "一钱", gram: "3克" },
            { herb: "贝母", classical: "三两", gram: "90克" },
            { herb: "瓜蒌仁（去油）", classical: "五钱", gram: "15克" },
            { herb: "胡桃仁（去皮）", classical: "三钱", gram: "9克" },
            { herb: "甘草", classical: "五分", gram: "1.5克" }
          ],
          dosageNote: "共为末，蜜丸如樱桃大。含硼砂（有毒）、寒水石，不可久服、不可自行大量服用。",
          preparation: "共研末蜜丸，樱桃大，净绵包之，口中含化。", course: "不过十粒即见效，二十粒愈。",
          usage: ["虚劳嗽未曾失血、脉未数者可用。"],
          precautions: ["⚠ 含硼砂，孕妇、儿童禁用；不可长期含服。", "已咯血、脉数者不可用本方。", "须炮制规范（人参童便浸、五味酒蒸、寒水石火煅）。"],
          modifications: [],
          pharmacyNotes: "瓜蒌仁即瓜萎仁（OCR校正）；寒水石火煅用；硼砂须药师把关。",
          mechanism: "乌梅、五味子敛肺止咳；贝母、瓜蒌仁、杏仁化痰润肺；硼砂、寒水石清热；人参、胡桃仁补虚；薄荷利咽；甘草调和。"
        }
      ]
    },

    /* ================= 痰证细分（PDF 46-48） ================= */
    {
      id: "book-zhi-tan", name: "治滞痰（气滞生痰）", category: "book_tan", origin: "book",
      source: { book: "《大小诸证方论》·治滞痰方", pdfPage: 46, bookPage: 26 },
      oneLine: "痰滞由气滞而来，重在补气行气、不在猛攻化痰。",
      keyPoints: ["原文：'痰之滞，乃气之滞也，苟不补气而惟去痰，未见痰去而病消也。'", "治法先补气，气行则痰消。"],
      matchRule: { minTotal: 2, minPrimary: 1, tip: "痰多伴胸闷、气滞，勾两项即可。" },
      symptoms: [
        { id: "s1", text: "痰多、咯痰不爽", primary: true },
        { id: "s2", text: "胸闷、气滞不畅", primary: true },
        { id: "s3", text: "气短乏力", primary: false }
      ],
      redFlagsSpecific: "痰中带血、呼吸困难、胸痛者立即就医。",
      formulas: [{
        name: "治滞痰方", label: "原书正方",
        composition: [
          { herb: "人参", classical: "一钱", gram: "3克" },
          { herb: "白术", classical: "二钱", gram: "6克" },
          { herb: "茯苓", classical: "三钱", gram: "9克" },
          { herb: "陈皮", classical: "一钱", gram: "3克" },
          { herb: "白芥子", classical: "一钱", gram: "3克" },
          { herb: "天花粉", classical: "一钱", gram: "3克" },
          { herb: "苏子", classical: "八分", gram: "2.4克" },
          { herb: "豆蔻", classical: "二粒", gram: "约1克" }
        ],
        dosageNote: "原书剂量照录并换算。豆蔻二粒约1克为估算。",
        preparation: "水煎服。", course: "原文未标明疗程。",
        usage: ["气滞生痰、痰多胸闷者。"],
        precautions: ["痰中带血、呼吸困难者就医。"],
        modifications: [],
        pharmacyNotes: "天花粉即花粉；豆蔻行气。",
        mechanism: "人参、白术、茯苓补气健脾（治痰之本）；陈皮、白芥子、苏子、豆蔻理气化痰；天花粉润燥化痰。补气为主，化痰为辅。"
      }]
    },
    {
      id: "book-shi-tan", name: "治湿痰", category: "book_tan", origin: "book",
      source: { book: "《大小诸证方论》·治湿痰方", pdfPage: 46, bookPage: 26 },
      oneLine: "湿痰，不可徒去湿，必以补气为先、佐以化痰。",
      keyPoints: [
        "原文：'治痰之法，不可徒去其湿，必以补为先，而佐以化痰之品，乃克有效。'",
        "方中用神曲的用意：'痰之积聚稠黏，甚不易化，惟用神曲以发之，则积聚稠黏开矣。'",
        "寒痰即本方加肉桂三钱、干姜五分。"
      ],
      matchRule: { minTotal: 2, minPrimary: 1, tip: "痰多质稀、体胖、苔腻，勾两项即可。" },
      symptoms: [
        { id: "s1", text: "痰多、质稀或黏稠", primary: true },
        { id: "s2", text: "身重、困倦、苔腻（湿象）", primary: true },
        { id: "s3", text: "食欲不振、腹胀", primary: false }
      ],
      redFlagsSpecific: "痰多气促、不能平卧、发热者就医。",
      formulas: [{
        name: "治湿痰方", label: "原书正方",
        composition: [
          { herb: "人参", classical: "二钱", gram: "6克" },
          { herb: "茯苓", classical: "三钱", gram: "9克" },
          { herb: "薏米仁", classical: "五钱", gram: "15克" },
          { herb: "半夏", classical: "三钱", gram: "9克" },
          { herb: "陈皮", classical: "一钱", gram: "3克" },
          { herb: "神曲", classical: "一钱", gram: "3克" },
          { herb: "甘草", classical: "一钱", gram: "3克" }
        ],
        dosageNote: "原书剂量照录并换算。",
        preparation: "煎服。", course: "原文未标明疗程。",
        usage: ["湿痰、痰多体倦者。"],
        precautions: ["半夏用炮制品。", "孕妇用半夏、薏米仁需医师指导。"],
        modifications: [
          { condition: "寒痰（气虚痰寒）", add: "本方加肉桂三钱（9克）、干姜五分（1.5克）" }
        ],
        pharmacyNotes: "半夏用姜半夏/法半夏；神曲为化痰要药（发开稠黏）；薏米仁即薏苡仁。",
        mechanism: "人参补气；薏仁、茯苓健脾去湿（治本）；半夏、陈皮燥湿化痰；神曲发开稠黏之痰；甘草和中。湿去则痰亦去。"
      }]
    },
    {
      id: "book-re-tan", name: "热痰（气虚痰热）", category: "book_tan", origin: "book",
      source: { book: "《大小诸证方论》·热痰", pdfPage: 47, bookPage: 27 },
      oneLine: "气虚而痰热者，不可用治湿痰方，另用清润化痰之法。",
      keyPoints: ["原文：'气虚痰热者，不可用此方（指治湿痰方），当用：'", "与寒痰（前方加肉桂干姜）相对，热痰须清凉。"],
      matchRule: { minTotal: 2, minPrimary: 1, tip: "痰黄稠、口干、有热象，勾两项即可。" },
      symptoms: [
        { id: "s1", text: "痰黄、黏稠", primary: true },
        { id: "s2", text: "口干、烦热", primary: true },
        { id: "s3", text: "咳嗽气促", primary: false }
      ],
      redFlagsSpecific: "高热、痰中带血、呼吸困难者立即就医。",
      formulas: [{
        name: "热痰方", label: "原书正方",
        composition: [
          { herb: "白芍", classical: "二钱", gram: "6克" },
          { herb: "白芥子", classical: "一钱", gram: "3克" },
          { herb: "当归", classical: "三钱", gram: "9克" },
          { herb: "麦冬", classical: "二钱", gram: "6克" },
          { herb: "天花粉", classical: "一钱", gram: "3克" },
          { herb: "陈皮", classical: "一钱", gram: "3克" },
          { herb: "茯苓", classical: "二钱", gram: "6克" },
          { herb: "神曲", classical: "三分", gram: "0.9克" },
          { herb: "甘草", classical: "一钱", gram: "3克" }
        ],
        dosageNote: "原书剂量照录并换算。",
        preparation: "水煎服。", course: "原文未标明疗程。",
        usage: ["气虚痰热、痰黄稠者。"],
        precautions: ["痰黄稠伴高热须排查肺部感染，及时就医。"],
        modifications: [],
        pharmacyNotes: "天花粉即花粉；神曲少量发痰。",
        mechanism: "白芍、当归养血敛阴；麦冬、天花粉清热润燥化痰；白芥子、陈皮、茯苓化痰理气；神曲开稠痰；甘草调和。清润为主，不用温燥。"
      }]
    },
    {
      id: "book-chubing-tan", name: "初病之痰（伤风咳嗽吐痰）", category: "book_tan", origin: "book",
      source: { book: "《大小诸证方论》·初病之痰", pdfPage: 47, bookPage: 27 },
      oneLine: "伤风咳嗽吐痰，痰在上焦、源在胃中，二剂痰消。",
      keyPoints: [
        "原文：'初病之痰，伤风咳嗽吐痰是也。'",
        "'此方去上焦之痰，上焦之痰，源在胃中，而不在肺；去其胃中之痰，而肺金自然清肃。'",
        "这正是老师文稿里讲的'初病之痰'，文稿只给药味未给剂量，此处原方补齐（各一钱/3克）。"
      ],
      matchRule: { minTotal: 2, minPrimary: 1, tip: "新近伤风、咳嗽吐痰，勾两项即可；病程久者属已病/久病之痰。" },
      symptoms: [
        { id: "s1", text: "新近伤风后咳嗽、吐痰", primary: true },
        { id: "s2", text: "痰多、上焦（咽喉胸膈）痰盛", primary: true },
        { id: "s3", text: "病程短（初起）", primary: true },
        { id: "s4", text: "鼻塞、流涕等表证", primary: false }
      ],
      redFlagsSpecific: "痰中带血、高热、喘促者就医；久病痰多不属本条。",
      formulas: [{
        name: "初病之痰方", label: "原书正方",
        composition: [
          { herb: "茯苓", classical: "一钱", gram: "3克" },
          { herb: "苏子", classical: "一钱", gram: "3克" },
          { herb: "甘草", classical: "一钱", gram: "3克" },
          { herb: "半夏", classical: "一钱", gram: "3克" },
          { herb: "陈皮", classical: "一钱", gram: "3克" },
          { herb: "天花粉", classical: "一钱", gram: "3克" }
        ],
        dosageNote: "原书各一钱（各3克）——老师文稿讲到本方但未标剂量，此处据原书补齐。",
        preparation: "水煎服。", course: "二剂而痰可消。",
        usage: ["伤风初起、咳嗽吐痰者。"],
        precautions: ["病程久、痰色黄稠或带血者不属本条。", "半夏用炮制品。"],
        modifications: [],
        pharmacyNotes: "半夏用姜半夏/法半夏；天花粉即花粉。",
        mechanism: "茯苓、陈皮、半夏健脾燥湿化痰；苏子降气化痰；天花粉润燥；甘草和中。去胃中之痰使肺金清肃，治上焦痰于中焦。"
      }]
    },
    {
      id: "book-yibing-tan", name: "已病之痰（痰在中焦）", category: "book_tan", origin: "book",
      source: { book: "《大小诸证方论》·已病之痰", pdfPage: 47, bookPage: 27 },
      oneLine: "痰病已入中焦，须辨痰色白黄：黄者火退、白者火炽。",
      keyPoints: [
        "原文：'必观其色之白与黄而辨之；黄者火已退也，白者火正炽也。正炽者用寒凉之品，将退者用祛逐之味。'",
        "正方健脾去湿，治中焦之痰；另有第二方'健脾去湿而不耗气'。",
        "老师文稿讲过本条，原方剂量在此补齐。"
      ],
      matchRule: { minTotal: 2, minPrimary: 1, tip: "痰病已有一段时日、痰色分白黄，勾两项即可。" },
      symptoms: [
        { id: "s1", text: "痰病已起、非初起", primary: true },
        { id: "s2", text: "痰白或痰黄（需辨色）", primary: true },
        { id: "s3", text: "腹胀、脾虚、食欲差", primary: false }
      ],
      redFlagsSpecific: "痰中带血、喘促、发热者就医。",
      formulas: [
        {
          name: "已病之痰正方", label: "正方",
          composition: [
            { herb: "甘草", classical: "一钱", gram: "3克" },
            { herb: "枳壳", classical: "五分", gram: "1.5克" },
            { herb: "白术", classical: "三钱", gram: "9克" },
            { herb: "陈皮", classical: "一钱", gram: "3克" },
            { herb: "白芥子", classical: "三钱", gram: "9克" },
            { herb: "茯苓", classical: "五钱", gram: "15克" }
          ],
          dosageNote: "原书剂量照录并换算（OCR 积壳校正为枳壳）。老师文稿未标剂量，此处补齐。",
          preparation: "水煎服。", course: "原文未标明疗程。",
          usage: ["痰在中焦、已病阶段；观痰色辨火之退炽。"],
          precautions: ["有火（痰黄）加栀子；无火不必加。", "痰中带血者就医。"],
          modifications: [{ condition: "有火（痰黄、火炽）", add: "加栀子（原文'加子'，据文义为栀子）；无火不必加" }],
          pharmacyNotes: "枳壳理气宽中；白芥子化痰。",
          mechanism: "白术、茯苓健脾去湿；陈皮、枳壳理气；白芥子化痰；甘草和中。治中焦之痰，健脾去湿为本。"
        },
        {
          name: "已病之痰第二方", label: "又方",
          composition: [
            { herb: "薏仁", classical: "五钱", gram: "15克" },
            { herb: "白术", classical: "五钱", gram: "15克" },
            { herb: "茯苓", classical: "五钱", gram: "15克" },
            { herb: "陈皮", classical: "一钱", gram: "3克" },
            { herb: "天花粉", classical: "二钱", gram: "6克" },
            { herb: "益智仁", classical: "三分", gram: "0.9克" },
            { herb: "人参", classical: "三分", gram: "0.9克" }
          ],
          dosageNote: "原书剂量照录并换算。此方'健脾去湿而不耗气'。",
          preparation: "水煎服。", course: "二剂而痰自消。",
          usage: ["已病之痰、脾虚气弱者。"],
          precautions: ["有火加黄芩一钱（3克）；无火加干姜一钱（3克）、甘草二分（0.6克）。"],
          modifications: [
            { condition: "有火", add: "加黄芩一钱（3克）" },
            { condition: "无火（寒）", add: "加干姜一钱（3克）、甘草二分（0.6克）" }
          ],
          pharmacyNotes: "人参、益智仁量小（各三分），温而不燥。",
          mechanism: "薏仁、白术、茯苓健脾去湿；陈皮理气；天花粉润燥化痰；少量人参、益智仁温补而不耗气。健脾去湿而不伤正。"
        }
      ]
    },
    {
      id: "book-jiubing-tan", name: "久病之痰（补肾祛痰）", category: "book_tan", origin: "book",
      source: { book: "《大小诸证方论》·久病之痰", pdfPage: 48, bookPage: 28 },
      oneLine: "久病之痰不可按脾湿论，多因肾水亏损、水泛或火沸为痰，须补肾。",
      keyPoints: [
        "原文：'久病之痰，切不可作脾湿生痰论之。盖久病不愈，未有不因肾水亏损者也；非肾水泛上为痰，即肾火沸腾为痰。'",
        "'此治水泛为痰之圣药也。若火沸为痰，加肉桂一钱。'",
        "老师文稿讲过本条，原方剂量在此补齐。"
      ],
      matchRule: { minTotal: 2, minPrimary: 1, tip: "久病咳痰、反复不愈、肾虚表现，勾两项即可。" },
      symptoms: [
        { id: "s1", text: "久病咳痰、反复不愈", primary: true },
        { id: "s2", text: "腰膝酸软、肾虚表现", primary: true },
        { id: "s3", text: "痰清稀（水泛）或痰稠（火沸）", primary: false },
        { id: "s4", text: "畏寒或潮热", primary: false }
      ],
      redFlagsSpecific: "久病痰多伴喘促、水肿、咯血者须就医排查心肺疾病。",
      formulas: [{
        name: "久病之痰方", label: "原书正方",
        composition: [
          { herb: "熟地", classical: "五钱", gram: "15克" },
          { herb: "薏仁", classical: "五钱", gram: "15克" },
          { herb: "芡实", classical: "五钱", gram: "15克" },
          { herb: "山药", classical: "三钱", gram: "9克" },
          { herb: "山萸", classical: "三钱", gram: "9克" },
          { herb: "北五味", classical: "一钱", gram: "3克" },
          { herb: "麦冬", classical: "三钱", gram: "9克" },
          { herb: "茯苓", classical: "三钱", gram: "9克" },
          { herb: "车前子", classical: "一钱", gram: "3克" },
          { herb: "益智仁", classical: "三分", gram: "0.9克" }
        ],
        dosageNote: "原书剂量照录并换算（OCR 山黄校正为山萸）。老师文稿未标剂量，此处补齐。",
        preparation: "水煎服。", course: "原文未标明疗程。",
        usage: ["久病之痰、肾水亏损者。"],
        precautions: ["火沸为痰者加肉桂一钱（3克）。", "脾虚便溏者熟地用量宜慎。"],
        modifications: [
          { condition: "火沸为痰", add: "加肉桂一钱（3克），补肾去湿而化痰" },
          { condition: "无火（善后）", add: "另方：六味地黄丸加麦冬、五味子；无火加附子、肉桂" }
        ],
        pharmacyNotes: "车前子包煎；芡实、山药健脾固肾。",
        mechanism: "熟地、山萸、山药、芡实补肾固本；北五味、益智仁温肾纳气；麦冬润肺；茯苓、薏仁、车前子去湿化饮。补肾以治生痰之源，水入肾宫化真精而不为痰。"
      }]
    },
    {
      id: "book-lao-tan", name: "老痰（胸膈不化）", category: "book_tan", origin: "book",
      source: { book: "《大小诸证方论》·老痰", pdfPage: 48, bookPage: 28 },
      oneLine: "痰在胸膈久积不化，用八九剂可化。",
      keyPoints: ["原文：'痰在胸隔而不化者，为老痰也。'", "'此方妙在白芥子为君，薏仁、白芍为臣，柴胡、花粉为佐，使老痰无处可藏，用八九剂而老痰可化也。'"],
      matchRule: { minTotal: 2, minPrimary: 1, tip: "胸膈痰久不化、咯吐不爽，勾两项即可。" },
      symptoms: [
        { id: "s1", text: "胸膈痰积、久不化", primary: true },
        { id: "s2", text: "咯痰不爽、胸闷", primary: true },
        { id: "s3", text: "病程较长", primary: false }
      ],
      redFlagsSpecific: "胸痛、痰中带血、呼吸困难者立即就医。",
      formulas: [{
        name: "老痰方", label: "原书正方",
        composition: [
          { herb: "白芍", classical: "三钱", gram: "9克" },
          { herb: "柴胡", classical: "一钱", gram: "3克" },
          { herb: "甘草", classical: "一钱", gram: "3克" },
          { herb: "茯苓", classical: "三钱", gram: "9克" },
          { herb: "陈皮", classical: "三分", gram: "0.9克" },
          { herb: "白芥子", classical: "五钱", gram: "15克" },
          { herb: "丹皮", classical: "二钱", gram: "6克" },
          { herb: "天花粉", classical: "八分", gram: "2.4克" },
          { herb: "薏仁", classical: "五钱", gram: "15克" }
        ],
        dosageNote: "原书剂量照录并换算（OCR'粉八分'据文义补为天花粉八分）。",
        preparation: "水煎服。", course: "八九剂而老痰可化。",
        usage: ["胸膈老痰、久积不化者。"],
        precautions: ["胸痛、咯血者就医；白芥子量大，胃弱者注意。"],
        modifications: [],
        pharmacyNotes: "白芥子为君（五钱/15克），化痰散结力峻；天花粉即花粉。",
        mechanism: "白芥子为君，化痰散结；薏仁、白芍为臣，健脾柔肝；柴胡、天花粉为佐，疏肝润燥；茯苓、陈皮理气健脾；丹皮清热；甘草调和。久积之痰缓攻。"
      }]
    },
    {
      id: "book-wan-tan", name: "顽痰（塞咽喉）", category: "book_tan", origin: "book",
      source: { book: "《大小诸证方论》·顽痰", pdfPage: 48, bookPage: 28 },
      oneLine: "痰结塞咽喉，半夏贝母同用，一燥一湿使痰无处逃避。",
      keyPoints: ["原文：'痰成而塞咽喉者，为顽痰也。'", "'妙在半夏、贝母同用，一燥一湿，使痰无处逃避。又有白矾消块，桔梗、紫菀去邪。'"],
      matchRule: { minTotal: 2, minPrimary: 1, tip: "痰堵咽喉、咯吐不出，勾两项即可。" },
      symptoms: [
        { id: "s1", text: "痰塞咽喉、咯吐不利", primary: true },
        { id: "s2", text: "咽中痰堵感、有痰块", primary: true },
        { id: "s3", text: "咳嗽痰多", primary: false }
      ],
      redFlagsSpecific: "痰堵咽喉致呼吸困难、窒息感者立即就医——本条非急救方。",
      formulas: [{
        name: "顽痰方", label: "原书正方",
        composition: [
          { herb: "白术", classical: "三钱", gram: "9克" },
          { herb: "神曲", classical: "三钱", gram: "9克" },
          { herb: "贝母", classical: "三钱", gram: "9克" },
          { herb: "半夏", classical: "三钱", gram: "9克" },
          { herb: "茯苓", classical: "三钱", gram: "9克" },
          { herb: "紫菀", classical: "二钱", gram: "6克" },
          { herb: "桔梗", classical: "三钱", gram: "9克" },
          { herb: "白矾", classical: "一钱", gram: "3克" },
          { herb: "甘草", classical: "一钱", gram: "3克" }
        ],
        dosageNote: "原书剂量照录并换算。含白矾，不可久服。",
        preparation: "水煎服。", course: "原文未标明疗程。",
        usage: ["顽痰塞咽喉者。"],
        precautions: ["⚠ 白矾含铝，不宜久服；孕妇慎用。", "半夏用炮制品。", "咽喉堵塞致呼吸困难立即就医。"],
        modifications: [],
        pharmacyNotes: "半夏用姜半夏/法半夏；白矾须药师把关，中病即止。",
        mechanism: "半夏（燥）与贝母（润）同用化痰散结；白矾消痰块；桔梗、紫菀宣肺去邪；白术、茯苓健脾去湿；神曲开稠痰；甘草调和。"
      }]
    }
  );

  B.meta.version = "0.3.1-book(+喘咳痰证)";
})();
