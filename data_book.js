// 《傅山医学全集》原书补充知识库
// 与 data.js（老师文稿）并存，通过网页合并展示。
// 剂量口径：古制原文照录 + 按 1两=10钱=30g、1钱=3g、1分=0.3g 统一换算成克。
// 重要：原方剂量偏大（傅山善用大方，如人参一两=30g、熟地二两=60g），与老师文稿里的
//       临床用量（如各9g）是两套体系，不可混用；含毒性药材须遵医嘱。
// OCR 来源：PDF 逐页识别，药名/剂量已按上下文校对（积壳→枳壳、苑丝子→菟丝子、山黄→山萸等）。
window.FUSHAN_BOOK_DATA = {
  meta: {
    version: "0.3.0-book",
    sourceBook: "《傅山医学全集》第2版，（清）傅山著、李树德校考，北京科学技术出版社",
    conversion: "古制换算：1两=10钱=30克，1钱=3克，1分=0.3克；'半钱'按1.5克，'钱半'按4.5克。原书剂量多为汤剂一次煎服量，傅山善用大方，换算值偏大属原方本貌。",
    conversionWarning: "⚠ 原方换算克数仅作文献参考，不等于现代临床推荐剂量。含附子、细辛、硼砂、白矾、半夏等有毒或需炮制药材，以及孕妇、儿童、体弱者，务必经中医师面诊后使用。",
    labelRule: "来源标签：'文稿'＝贾鑫亮老师讲解；'原书'＝《傅山医学全集》原文（标注分部与页码）。两者口径不同，分别呈现。"
  },

  categories: [
    { id: "book_waigan", name: "原书 · 外感与时气", desc: "伤风、伤寒、伤食、伤暑、伤湿、燥症、火症", origin: "book" },
    { id: "book_chuan", name: "原书 · 喘咳", desc: "短气、实喘、虚喘、抬肩大喘、喘嗽、久嗽、肺嗽兼补肾", origin: "book" },
    { id: "book_tan", name: "原书 · 痰证细分", desc: "初病之痰、已病之痰、久病之痰、寒痰、热痰、老痰、顽痰", origin: "book" }
  ],

  conditions: [
    /* ================= 外感与时气（大小诸证方论 PDF 47-49） ================= */
    {
      id: "book-shangfeng", name: "伤风（原书）", category: "book_waigan", origin: "book",
      source: { book: "《大小诸证方论》· 初病治法", pdfPage: 48, bookPage: 28 },
      oneLine: "头痛身疼、咳嗽痰多、鼻流清水，脉浮。原文一剂即止。",
      keyPoints: ["原文：'伤风之症，必然头痛身疼，咳嗽痰多，鼻流清水，切其脉必浮，此伤风也。'", "鼻流清水是与伤寒（鼻塞黏稠）的关键鉴别。", "老师说一剂无效需重新辨证；原书亦强调'一剂即止，不必再剂'。"],
      matchRule: { minTotal: 2, minPrimary: 1, tip: "与主症伤风条对应，原书剂量更轻（各3克），可与老师版对照。" },
      symptoms: [
        { id: "s1", text: "鼻流清水（清水样鼻涕）", primary: true },
        { id: "s2", text: "头痛、身疼", primary: true },
        { id: "s3", text: "咳嗽、痰多", primary: true },
        { id: "s4", text: "脉浮：轻按即得、重按反无", primary: false }
      ],
      redFlagsSpecific: "病程超过三五天、出现纳差消化不良，属伤风日久变证，本方不再对证。",
      formulas: [{
        name: "伤风方（防风荆芥柴胡黄芩半夏甘草）", label: "原书正方",
        composition: [
          { herb: "防风", classical: "一钱", gram: "3克" },
          { herb: "柴胡", classical: "一钱", gram: "3克" },
          { herb: "黄芩", classical: "一钱", gram: "3克" },
          { herb: "半夏", classical: "一钱", gram: "3克" },
          { herb: "荆芥", classical: "一钱", gram: "3克" },
          { herb: "甘草", classical: "一钱", gram: "3克" }
        ],
        dosageNote: "原书六味各一钱（各3克）。老师文稿另换算为成人各9克、十二三岁各6克、三五岁各3克——两套体系，勿混用。",
        preparation: "水煎服。", course: "一剂即止，不必再剂。",
        usage: ["认准初起、脉浮、鼻流清水后用药。"],
        precautions: ["一剂无效需重新辨证。", "半夏需炮制，生半夏有毒，抓药时确认法半夏/姜半夏。"],
        modifications: [],
        pharmacyNotes: "半夏用炮制品；黄芩、甘草炮制依原方标注。",
        mechanism: "防风、荆芥疏风固表；柴胡、黄芩调和升降；半夏化痰降逆；甘草和中。"
      }]
    },
    {
      id: "book-shanghan", name: "伤寒（原书）", category: "book_waigan", origin: "book",
      source: { book: "《大小诸证方论》· 伤寒", pdfPage: 49, bookPage: 29 },
      oneLine: "鼻塞目痛、项强头痛、脉浮紧，初起。原方各一钱，一剂而愈。",
      keyPoints: ["原文：'伤寒初起，鼻塞目痛，项强头痛，切其脉必浮紧，此伤寒也。'", "与老师文稿同一方：桂枝、干葛、陈皮、甘草。原书各一钱（3克），老师临床用各9克。", "鼻塞（黏稠、堵）而非清水鼻涕，是与伤风的鉴别点。"],
      matchRule: { minTotal: 2, minPrimary: 1, tip: "与老师'伤寒'条同方，此处给出原书剂量，可对照。" },
      symptoms: [
        { id: "s1", text: "鼻塞（堵、黏稠，非清水鼻涕）", primary: true },
        { id: "s2", text: "目痛", primary: true },
        { id: "s3", text: "项强（脖子僵硬）、头痛", primary: true },
        { id: "s4", text: "脉浮紧", primary: false }
      ],
      redFlagsSpecific: "病程已久、慢性鼻炎者非本条；寒邪入里变证不可照用。",
      formulas: [{
        name: "桂枝干葛陈皮甘草汤", label: "原书正方",
        composition: [
          { herb: "桂枝", classical: "一钱", gram: "3克" },
          { herb: "甘草", classical: "一钱", gram: "3克" },
          { herb: "陈皮", classical: "一钱", gram: "3克" },
          { herb: "干葛（葛根）", classical: "一钱", gram: "3克" }
        ],
        dosageNote: "原书各一钱（各3克）。老师文稿换算为成人各9克、半大不小各6克、小孩各3克——两套体系，勿混用。",
        preparation: "水煎服。", course: "一剂而愈。",
        usage: ["认准初起症状，第一时间用药。", "服后微汗为佳。"],
        precautions: ["病程久、症状多年者不适用。", "服后无好转即停，重新辨证。"],
        modifications: [],
        pharmacyNotes: "干葛即葛根；陈皮须陈化。",
        mechanism: "桂枝发散风寒，葛根解肌（项背僵尤其对证），陈皮理气，甘草调和。"
      }]
    },
    {
      id: "book-shangshi", name: "伤食", category: "book_waigan", origin: "book",
      source: { book: "《大小诸证方论》· 伤食", pdfPage: 49, bookPage: 29 },
      oneLine: "心中饱闷、见食则恶、食之转痛。原文一剂快、二剂愈。",
      keyPoints: ["原文：'伤食必心中饱闷，见食则恶，食之转痛也。'", "本条为食积初起，与老师讲的'胃气痛'有交叉，但原书侧重消食导滞。"],
      matchRule: { minTotal: 2, minPrimary: 1, tip: "饭后饱闷、厌食、进食加重，勾两项即可。" },
      symptoms: [
        { id: "s1", text: "心中饱闷（饭后胀满堵闷）", primary: true },
        { id: "s2", text: "见食则恶（厌食、不想吃）", primary: true },
        { id: "s3", text: "食之转痛（吃了更痛）", primary: true },
        { id: "s4", text: "嗳气、酸腐味", primary: false }
      ],
      redFlagsSpecific: "剧烈腹痛、呕血、黑便、持续呕吐不能进食者，立即就医，不属本条。",
      formulas: [{
        name: "伤食方（茯苓枳壳谷芽白术山楂麦芽神曲半夏砂仁甘草）", label: "原书正方",
        composition: [
          { herb: "茯苓", classical: "一钱", gram: "3克" },
          { herb: "枳壳", classical: "一钱", gram: "3克" },
          { herb: "谷芽", classical: "二钱", gram: "6克" },
          { herb: "白术", classical: "一钱", gram: "3克" },
          { herb: "山楂", classical: "二十粒", gram: "约6克" },
          { herb: "麦芽", classical: "二钱", gram: "6克" },
          { herb: "神曲", classical: "五钱", gram: "15克" },
          { herb: "半夏", classical: "一钱", gram: "3克" },
          { herb: "砂仁", classical: "三粒", gram: "约1克" },
          { herb: "甘草", classical: "五分", gram: "1.5克" }
        ],
        dosageNote: "原书剂量照录并换算。山楂'二十粒'、砂仁'三粒'为计数单位，克数为估算。",
        preparation: "水煎服。", course: "一剂快，二剂愈。",
        usage: ["食积初起、症状明确时用。"],
        precautions: ["半夏用炮制品。", "孕妇慎用枳壳、半夏，需医师指导。"],
        modifications: [],
        pharmacyNotes: "山楂、麦芽、谷芽、神曲为消食药；半夏需法半夏/姜半夏。",
        mechanism: "山楂、麦芽、谷芽、神曲消食导滞；茯苓、白术健脾去湿；枳壳、砂仁行气；半夏和胃降逆；甘草调中。"
      }]
    },
    {
      id: "book-shangshu", name: "伤暑", category: "book_waigan", origin: "book",
      source: { book: "《大小诸证方论》· 伤暑", pdfPage: 49, bookPage: 29 },
      oneLine: "头晕口渴恶热，甚则痰多身热气喘。原文一剂愈。",
      keyPoints: ["原文：'伤暑必然头晕口渴恶热，甚则痰多身热气喘是也。'", "原方有人参一钱，'无亦可'——即去人参亦可用。"],
      matchRule: { minTotal: 2, minPrimary: 1, tip: "暑天头晕、口渴、怕热，勾两项即可。" },
      symptoms: [
        { id: "s1", text: "头晕", primary: true },
        { id: "s2", text: "口渴、恶热（怕热）", primary: true },
        { id: "s3", text: "痰多、身热、气喘（甚者）", primary: false },
        { id: "s4", text: "暑天或高温环境发病", primary: false }
      ],
      redFlagsSpecific: "高热不退、意识模糊、抽搐（疑似中暑/热射病）立即就医，禁用本方。",
      formulas: [{
        name: "伤暑方（陈皮白术茯苓甘草青蒿香薷）", label: "原书正方",
        composition: [
          { herb: "陈皮", classical: "一钱", gram: "3克" },
          { herb: "白术", classical: "五钱", gram: "15克" },
          { herb: "茯苓", classical: "三钱", gram: "9克" },
          { herb: "甘草", classical: "一钱", gram: "3克" },
          { herb: "青蒿", classical: "一两", gram: "30克" },
          { herb: "香薷", classical: "三钱", gram: "9克" },
          { herb: "人参（无亦可）", classical: "一钱", gram: "3克" }
        ],
        dosageNote: "青蒿用量一两（30克）为原方本貌。人参原书注明'无亦可'，可去。",
        preparation: "水煎服。", course: "一剂愈。",
        usage: ["伤暑初起、头晕口渴恶热时服用。"],
        precautions: ["高热不退、意识改变者禁用，立即就医。", "孕妇用香薷需医师指导。"],
        modifications: [{ condition: "气虚明显", add: "加人参一钱（3克）；原书'无亦可'指无人参亦可用" }],
        pharmacyNotes: "香薷为暑天解表要药；青蒿退虚热、解暑。",
        mechanism: "香薷、青蒿解暑；茯苓、白术健脾去湿；陈皮理气；甘草和中；人参扶正（可去）。"
      }]
    },
    {
      id: "book-shangshi-wet", name: "伤湿", category: "book_waigan", origin: "book",
      source: { book: "《大小诸证方论》· 伤湿", pdfPage: 49, bookPage: 29 },
      oneLine: "身重足肿、小便短赤、恶湿。原文一剂可愈。",
      keyPoints: ["原文：'伤湿必然恶湿，身重足肿，小便短赤。'"],
      matchRule: { minTotal: 2, minPrimary: 1, tip: "身体沉重、脚肿、尿少色黄，勾两项即可。" },
      symptoms: [
        { id: "s1", text: "身重（身体沉重困倦）", primary: true },
        { id: "s2", text: "足肿（脚踝水肿）", primary: true },
        { id: "s3", text: "小便短赤（尿少色黄）", primary: true },
        { id: "s4", text: "恶湿（潮湿环境加重）", primary: false }
      ],
      redFlagsSpecific: "水肿蔓延全身、胸闷气促、尿量显著减少者，需排查心肾功能，立即就医。",
      formulas: [{
        name: "伤湿方（茯苓肉桂白术泽泻猪苓车前子柴胡半夏）", label: "原书正方",
        composition: [
          { herb: "茯苓", classical: "五钱", gram: "15克" },
          { herb: "肉桂", classical: "五分", gram: "1.5克" },
          { herb: "白术", classical: "五钱", gram: "15克" },
          { herb: "泽泻", classical: "三钱", gram: "9克" },
          { herb: "猪苓", classical: "三钱", gram: "9克" },
          { herb: "车前子", classical: "一钱", gram: "3克" },
          { herb: "柴胡", classical: "一钱半", gram: "4.5克" },
          { herb: "半夏", classical: "一钱", gram: "3克" }
        ],
        dosageNote: "原书剂量照录并换算。",
        preparation: "水煎服。", course: "一剂可愈。",
        usage: ["湿邪初起、身重足肿时用。"],
        precautions: ["孕妇慎用（含肉桂、半夏、猪苓），需医师指导。", "持久水肿需查心肾。"],
        modifications: [],
        pharmacyNotes: "半夏用炮制品；车前子包煎。",
        mechanism: "茯苓、猪苓、泽泻、车前子利水渗湿；白术健脾；肉桂温阳化气行水；柴胡升提气机；半夏燥湿。"
      }]
    },
    {
      id: "book-zao", name: "燥症", category: "book_waigan", origin: "book",
      source: { book: "《大小诸证方论》· 燥症", pdfPage: 49, bookPage: 29 },
      oneLine: "咽干口燥、干咳无痰、面目红、不畏风吹。",
      keyPoints: ["原文：'燥病初起，咽干口燥，不吐痰，干咳嗽不已，面目红，不畏风吹是也。'", "与伤风鉴别：燥症干咳无痰、不畏风；伤风痰多、鼻流清水。"],
      matchRule: { minTotal: 2, minPrimary: 1, tip: "咽干、干咳无痰、面红，勾两项即可。" },
      symptoms: [
        { id: "s1", text: "咽干口燥", primary: true },
        { id: "s2", text: "干咳嗽不已、不吐痰", primary: true },
        { id: "s3", text: "面目红、不畏风吹", primary: false }
      ],
      redFlagsSpecific: "长期干咳超过一个月、咯血、消瘦者需排查结核等，就医。",
      formulas: [{
        name: "燥症方（麦冬元参甘草百部桔梗花粉陈皮）", label: "原书正方",
        composition: [
          { herb: "麦冬", classical: "五钱", gram: "15克" },
          { herb: "元参（玄参）", classical: "五钱", gram: "15克" },
          { herb: "甘草", classical: "一钱", gram: "3克" },
          { herb: "百部", classical: "八分", gram: "2.4克" },
          { herb: "桔梗", classical: "三钱", gram: "9克" },
          { herb: "天花粉", classical: "一钱", gram: "3克" },
          { herb: "陈皮", classical: "三分", gram: "0.9克" }
        ],
        dosageNote: "原书剂量照录并换算。",
        preparation: "水煎服。", course: "原文未标明疗程。",
        usage: ["燥症初起、干咳无痰时服用。"],
        precautions: ["长期干咳、咯血者需进一步检查。"],
        modifications: [],
        pharmacyNotes: "元参即玄参；天花粉即瓜蒌根。",
        mechanism: "麦冬、玄参、天花粉养阴润燥；百部、桔梗润肺止咳利咽；陈皮理气；甘草调和。"
      }]
    },
    {
      id: "book-huo", name: "火症", category: "book_waigan", origin: "book",
      source: { book: "《大小诸证方论》· 火症", pdfPage: 49, bookPage: 29 },
      oneLine: "大渴引饮、身有斑点、身热如焚或发狂乱语。原文三剂愈。",
      keyPoints: ["原文：'火症初起，必大渴引饮，身有斑点，或身热如焚，或发狂乱语。'"],
      matchRule: { minTotal: 2, minPrimary: 1, tip: "大渴、身热如焚、出斑，勾两项即可。" },
      symptoms: [
        { id: "s1", text: "大渴引饮（口渴大量喝水）", primary: true },
        { id: "s2", text: "身热如焚（高热烫手）", primary: true },
        { id: "s3", text: "身有斑点", primary: true },
        { id: "s4", text: "发狂乱语", primary: false }
      ],
      redFlagsSpecific: "高热不退、神志不清、发狂乱语属急症，应立即就医，不可仅靠本方。",
      formulas: [{
        name: "火症方（麦冬石膏元参甘草升麻知母半夏竹叶）", label: "原书正方",
        composition: [
          { herb: "麦冬", classical: "一两", gram: "30克" },
          { herb: "石膏", classical: "三钱", gram: "9克" },
          { herb: "元参（玄参）", classical: "一两", gram: "30克" },
          { herb: "甘草", classical: "三钱", gram: "9克" },
          { herb: "升麻", classical: "三钱", gram: "9克" },
          { herb: "知母", classical: "三钱", gram: "9克" },
          { herb: "半夏", classical: "三钱", gram: "9克" },
          { herb: "竹叶", classical: "百片", gram: "约3克" }
        ],
        dosageNote: "麦冬、元参各一两（30克）为原方本貌，剂量偏大。",
        preparation: "水煎服。", course: "一二剂可止可安，三剂愈，不必四剂。",
        usage: ["火症初起、大渴身热时服用。"],
        precautions: ["⚠ 发狂乱语、高热不退属急症，先就医。", "脾胃虚寒、腹泻者慎用。", "半夏用炮制品。"],
        modifications: [],
        pharmacyNotes: "石膏宜先煎；半夏用炮制品。",
        mechanism: "石膏、知母清阳明大热；玄参、麦冬养阴降火；升麻散火郁；半夏降逆；竹叶清心；甘草调和。"
      }]
    }
  ]
};
