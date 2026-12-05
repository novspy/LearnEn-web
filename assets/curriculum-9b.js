(() => {
  "use strict";

  const { makeUnit, register } = window.primaryPractice;
  const units = [
    makeUnit({
      id: "g9b-u1", title: "Let's Celebrate!", zh: "一起庆祝",
      topic: "比较节日习俗和文化意义，练习简单句、并列句和复合句。", color: "orange",
      words: [
        ["lantern", "灯笼；提灯（单数）", "We carried a red lantern through the park.", "我们提着一只红灯笼穿过公园。"],
        ["eve", "前夜；前夕", "My cousins arrived on the eve of the festival.", "节日前夕，我的表兄弟姐妹到了。"],
        ["parade", "游行；庆典队列", "The parade passed the museum at noon.", "庆典游行在中午经过博物馆。"],
        ["ancestor", "祖先；先人（单数）", "My grandfather told us about an ancestor who made bowls.", "爷爷给我们讲了一位制碗先人的故事。"],
        ["costume", "戏服；节庆服装", "Lina made a bright costume for the spring show.", "莉娜为春季演出做了一套鲜亮的演出服。"],
        ["lunar", "阴历的；月亮的", "The date moves because it follows the lunar calendar.", "日期会变，因为它按农历计算。"],
        ["mooncake", "月饼（单数）", "We shared a mooncake after dinner.", "晚饭后，我们分吃了一个月饼。"],
        ["couplet", "对联；双行诗（单数）", "My aunt wrote a couplet for the front door.", "姨妈为大门写了一副对联。"],
        ["firework", "烟花（单数）", "One firework lit up the whole sky.", "一发烟花照亮了整片天空。"],
        ["gather", "聚集；集合（动词）", "Families gather in the square before the parade.", "游行开始前，各家各户聚集在广场上。"],
        ["midnight", "午夜；半夜十二点", "The clock struck midnight as the crowd cheered.", "人群欢呼时，钟敲响了午夜十二点。"],
        ["count down", "倒数；倒计时（动词短语）", "We counted down from ten before the show began.", "节目开始前，我们从十往下倒数。"],
      ],
      patterns: [
        ["We hung lanterns and our neighbours brought snacks.", "我们挂起灯笼，邻居们带来了点心。", "and 连接两个各含主语和谓语的分句，构成并列句。"],
        ["We went inside because it started to rain.", "因为开始下雨，我们进了屋。", "because 引导原因状语从句，说明进屋的原因。"],
        ["Although the streets were crowded, everyone walked slowly.", "尽管街上很拥挤，大家都慢慢走。", "although 引导让步从句，主句前不用 but。"],
      ],
      tasks: {
        forms: [
          ["写出 lantern 的复数：They hung four ___.", "lanterns", "four 后接名词复数 lanterns。"],
          ["用 gather 的正确形式填空：Everyone ___ in the square yesterday.", "gathered", "yesterday 表示过去，gather 加 -ed。"],
          ["用 celebrate 的名词形式填空：The whole town joined the ___.", "celebration", "the 后接表示活动的名词 celebration。"],
        ],
        grammar: [
          ["The road was wet, ___ the parade continued.", ["but", "when", "because", "if"], "but", "道路湿滑与游行继续形成转折，两个分句用 but 连接。"],
          ["We were quiet ___ the children were performing on stage.", ["while", "unless", "whether", "what"], "while", "安静与演出同时发生，while 引导时间状语从句。"],
          ["Which is a simple sentence?", ["We watched the parade.", "We walked home because it was late.", "The lights went out, but the crowd stayed.", "I hope we can go again."], "We watched the parade.", "该句只有一个独立分句；第 2、4 项含从句，第 3 项由 but 连接两个独立分句。"],
        ],
        listening: [
          "Tao: Are we watching the night parade first? Sara: Mum wants us to help Grandma hang the lanterns. After that we'll walk to the square. There is still an hour before the parade starts.",
          "What will Tao and Sara do before walking to the square?",
          ["Hang lanterns with Grandma.", "Watch the parade.", "Buy snacks at the market.", "Write new couplets."],
          "Hang lanterns with Grandma.", "Sara 说先帮奶奶挂灯笼，after that 再步行去广场。",
        ],
        reading: [
          "At the festival dinner, four families brought a dish and a picture of a place they remembered. The youngest children asked questions about the pictures. The older people told stories about homes they had left years before. The event took only an hour, but neighbours who had barely spoken started planning their next meal together.",
          "How did the pictures help at the dinner?",
          ["They encouraged people to share stories.", "They showed which dishes were on sale.", "They helped people choose who could join.", "They told people when to leave."],
          "They encouraged people to share stories.", "孩子根据照片提问，长辈讲以前住过的地方，照片成了交流故事的起点。",
        ],
      },
    }),
    makeUnit({
      id: "g9b-u2", title: "A Look into the Past", zh: "回望过去",
      topic: "阅读文物说明和考古故事，依据证据用 must、might 和 can't 表示推测。", color: "mint",
      words: [
        ["site", "地点；遗址（以 s 开头）", "The site contains the remains of two old houses.", "这处遗址有两座旧房子的遗迹。"],
        ["artefact", "人工制品；文物（英式拼写）", "This small artefact was found near a river.", "这件小文物是在河边发现的。", "考古出土的人工制品；文物（以 a 开头）", ["artifact"]],
        ["archaeologist", "考古学家（单数）", "An archaeologist carefully brushed the soil away.", "一位考古学家小心地刷掉土。", "考古学家（单数；英式拼写）", ["archeologist"]],
        ["jade", "玉；翡翠（名词）", "The museum displays a bird carved from jade.", "博物馆展出一只玉雕鸟。"],
        ["wealthy", "富裕的；富有的（以 w 开头）", "The large house probably belonged to a wealthy family.", "这座大房子可能属于一个富裕的家庭。"],
        ["cotton", "棉花；棉布", "A piece of old cotton lay beside the wooden box.", "木盒旁有一块旧棉布。"],
        ["matchbox", "火柴盒（一个词）", "The coin was smaller than a matchbox.", "那枚硬币比火柴盒还小。"],
        ["trade", "贸易；交换（以 t 开头）", "The road made trade between the two towns easier.", "这条路让两镇之间的贸易更方便。"],
        ["underground", "地下的；在地下（一个词）", "The tunnel runs underground for nearly a kilometre.", "这条通道在地下延伸近一公里。"],
        ["pit", "坑；洞（单数）", "The team found a broken pot at the bottom of the pit.", "团队在坑底发现了一个破陶罐。"],
        ["dig", "挖；掘（动词）", "Workers dug slowly to avoid damaging the wall.", "工人慢慢挖，以免损坏墙体。"],
        ["remains", "遗迹；遗存（复数形式）", "Only the stone remains of the tower are visible.", "现在只能看见那座塔的石质遗迹。"],
      ],
      patterns: [
        ["This bowl might be several hundred years old.", "这只碗可能已有几百年历史。", "might + 动词原形表示有可能但还不确定。"],
        ["This can't be the original bowl.", "这一定不是那只原碗。", "can't be 在此表示依据证据作出的否定推测。"],
        ["The mark must come from a later repair.", "这处痕迹一定来自后来的一次修补。", "must 表示把握较大的推测，后接原形 come。"],
      ],
      tasks: {
        forms: [
          ["写出 dig 的过去式：They ___ a shallow hole yesterday.", "dug", "dig 是不规则动词，过去式是 dug。"],
          ["用 repair 的过去分词填空：The gate was ___ in the 1990s.", "repaired", "gate 是被修理的对象，用 was repaired。"],
          ["用 wealth 的形容词填空：A ___ merchant once lived here.", "wealthy", "wealth 是名词，wealthy 是形容词，修饰 merchant。"],
        ],
        grammar: [
          ["The note says 'Replica, made in 2025'. This cup ___ be the ancient original.", ["can't", "must", "ought to", "would"], "can't", "标签说这是 2025 年制作的仿品，据此可断定它不可能是原件。"],
          ["We have little evidence about the mark. It ___ be a worker's name, but we aren't sure.", ["might", "must", "can't", "needn't"], "might", "little evidence 和 aren't sure 都指向不确定的可能性。"],
          ["There is fresh soil on his hands and he is holding a spade. He ___ be the person digging the test hole.", ["must", "mustn't", "needn't", "shouldn't"], "must", "手上有新鲜泥土并且拿着铲子，must be 表示有充分依据的推测。"],
        ],
        listening: [
          "Guide: The original pot is back in storage. This one was made last year from a model of it. Ming: So visitors can see its shape, even though they cannot touch the real pot. Guide: Exactly.",
          "What is the pot the visitors can see?",
          ["A model made last year.", "An ancient original.", "A piece of the storage room.", "A broken pot from this morning."],
          "A model made last year.", "导游说原件已入库，现场这个根据模型在去年制作。",
        ],
        reading: [
          "The team uncovered a row of small holes beside an ancient path. Jin guessed that a fence once stood there. Her supervisor noted that a row of fruit trees could leave similar marks. They looked for signs of wood or roots and recorded both ideas, instead of choosing one before the tests.",
          "Why did the researchers keep both ideas?",
          ["The holes alone did not show what had been there.", "They had already found the original fence.", "The trees were still growing in the holes.", "They did not want to carry out any tests."],
          "The holes alone did not show what had been there.", "木栅栏和果树都可能留下类似的洞，所以单靠洞的形状不能确定原因。",
        ],
      },
    }),
    makeUnit({
      id: "g9b-u3", title: "A Taste of Art", zh: "品味艺术",
      topic: "描述艺术作品、技法与观展体验，在作品介绍中运用定语从句和不定式。", color: "pink",
      words: [
        ["shrimp", "小虾；虾（以 sh 开头）", "The artist painted a shrimp in four quick strokes.", "画家用快速的四笔画出了一只小虾。"],
        ["brushstroke", "笔触；一笔（一个词）", "A single brushstroke can show the movement of a fish.", "一个笔触就能表现鱼的动作。"],
        ["lifelike", "逼真的；栩栩如生的", "The model bird looked so lifelike that I stopped to look.", "那只模型鸟太逼真了，我停下来看了看。"],
        ["combine", "结合；组合（动词）", "The work combines simple lines with bright colours.", "这件作品把简单线条和鲜亮的颜色结合起来。"],
        ["opposite", "相反的；对面的", "The two paintings create opposite moods.", "这两幅画营造了截然相反的情绪。"],
        ["sculptor", "雕塑家（单数）", "The sculptor used a piece of dark stone.", "这位雕塑家用了一块深色石头。"],
        ["porcelain", "瓷器；瓷（以 p 开头）", "The bowl is made of thin white porcelain.", "这个碗是用薄白瓷做的。"],
        ["rare", "稀有的；罕见的", "A rare painting is on display this week.", "本周展出一幅罕见画作。"],
        ["artistic", "艺术的；有艺术性的", "The frame has artistic value in its own right.", "画框本身就有艺术价值。"],
        ["on show", "在展出中（两词短语）", "The clay figures are on show until Sunday.", "泥塑展出到星期日。"],
        ["original", "原作；原版；原来的", "I saw the original in a small museum.", "我在一间小博物馆里见到了原作。"],
        ["version", "版本（单数）", "The second version has fewer lines and more colour.", "第二版的线条更少，颜色更多。"],
      ],
      patterns: [
        ["I like the bowl whose colours change in the light.", "我喜欢那只在光线下会变色的碗。", "whose 表示所属，colours 是碗的颜色。"],
        ["We came early to see the porcelain show.", "我们早到是为了看瓷器展。", "to see 作目的状语，说明为什么早到。"],
        ["He is the sculptor who made this figure.", "他就是做这座雕像的雕塑家。", "sculptor 指人，who 在定语从句中作主语。"],
      ],
      tasks: {
        forms: [
          ["用 art 的形容词形式填空：The bowl has ___ value.", "artistic", "art 是名词；形容词 artistic 修饰 value。"],
          ["用 combine 的过去式填空：She ___ three colours in her first design.", "combined", "在她的第一个设计中，指已完成的动作，用 combined。"],
          ["用 beauty 的形容词形式填空：The garden looks ___.", "beautiful", "look 在此作系动词，后接形容词 beautiful 表示外观漂亮。"],
        ],
        grammar: [
          ["The girl ___ painting is on show is my cousin.", ["whose", "who", "which", "where"], "whose", "painting 是这位女孩的作品，whose 作定语表达所属。"],
          ["The pot ___ stands near the window is not for sale.", ["which", "who", "where", "whose"], "which", "pot 指物，从句缺主语，此处选 which。"],
          ["We use this brush ___ finer lines.", ["to draw", "draw", "to drawing", "drew"], "to draw", "use sth to do sth 表示用某物做某事，to draw 说明用途。"],
        ],
        listening: [
          "Mei: I thought those birds were made of stone. Ray: Look at the sign. They are made of paper. The artist folded several small pieces and joined them together. Mei: Now I can see the folds under the wings.",
          "What are the birds made of?",
          ["Paper.", "Stone.", "Clay.", "Metal."],
          "Paper.", "Ray 读了标牌，明确指出材料是纸，并说艺术家折过几块纸。",
        ],
        reading: [
          "Yun put an old porcelain bowl in the centre of her picture. At first she drew every mark on it. When she tried again, she left out most marks and used one long line to show the bright window reflected in the bowl. Her teacher said she noticed the shape sooner in the second picture.",
          "What changed in Yun's second picture?",
          ["She used fewer details to make the shape clearer.", "She moved the bowl away from the centre.", "She painted the marks in darker colours.", "She added a second bowl beside the first one."],
          "She used fewer details to make the shape clearer.", "她删去大部分小斑点，只留一条线表现倒影，老师说第二幅更容易看出碗的形状。",
        ],
      },
    }),
    makeUnit({
      id: "g9b-u4", title: "Reduce, Reuse, Recycle", zh: "减量、再用与回收",
      topic: "从生活情境辨别减量、再利用与回收，用现在完成时说明采取的行动和结果。", color: "teal",
      words: [
        // reduce 是单元题名中的拓展练习词，下列词汇参考公开词表。
        ["reduce", "减少；降低（以 red 开头）", "We reduced plastic waste by bringing our own cups.", "我们自带杯子，减少了塑料废弃物。"],
        ["reuse", "再次使用；重复利用（动词）", "We can reuse the jars for storing pencils.", "我们可以用这些罐子收纳铅笔。"],
        ["recycle", "回收利用（动词，强调材料再加工）", "The town recycles paper and glass separately.", "这个镇分别回收纸张和玻璃。"],
        ["pollution", "污染；污染物（名词）", "The new bus service has reduced air pollution.", "新的公交服务减少了空气污染。"],
        ["chemical", "化学品；化学的", "The factory must store this chemical safely.", "工厂必须安全储存这种化学品。"],
        ["package", "包装；包裹（单数名词）", "I returned the empty package to the shop.", "我把空包装退回了商店。"],
        ["environmental", "环境的；有关环境的", "The school started an environmental club.", "学校创建了环境保护社团。"],
        ["landfill", "垃圾填埋场（一个词）", "Less rubbish went to the landfill this month.", "本月送到垃圾填埋场的垃圾少了。"],
        ["riverbank", "河岸（一个词）", "Please leave the trees on the riverbank alone.", "请不要损伤河岸上的树。"],
        ["guardian", "守护者（单数名词）", "These volunteers act as guardians of the local river.", "这些志愿者守护着当地的河流。"],
        ["protection", "保护；防护（名词）", "Clean water needs better protection.", "清洁的水资源需要更好的保护。"],
        ["leave behind", "留下；遗留（两词短语）", "We left no litter behind after the picnic.", "野餐后我们没有留下任何垃圾。"],
      ],
      patterns: [
        ["We have reused these boxes for three months.", "这些箱子我们已重复使用了三个月。", "for + 一段时间，表示再利用一直持续到现在。"],
        ["The club has already collected the empty bottles.", "社团已经把空瓶收起来了。", "has already collected 表示动作已完成并与现在相关。"],
        ["We have used fewer paper cups since September.", "自九月以来，我们用的纸杯更少了。", "since 引出开始时间，主句用现在完成时。"],
      ],
      tasks: {
        forms: [
          ["用 pollute 的名词形式填空：The river suffers from serious ___.", "pollution", "形容词 serious 后需要名词 pollution。"],
          ["用 throw 的过去分词填空：We have ___ away fewer cups this week.", "thrown", "have 后接过去分词 thrown；throw away 意为扔掉。"],
          ["用 reuse 的过去分词填空：Many boxes have been ___ this term.", "reused", "现在完成时的被动语态为 have been + 过去分词。"],
        ],
        grammar: [
          ["Our school has used reusable cups ___ three months.", ["for", "since", "ago", "at"], "for", "three months 是一段持续时间，和 for 连用。"],
          ["I ___ my first river clean-up last Saturday.", ["joined", "have joined", "join", "will join"], "joined", "last Saturday 指明确的过去时间，用一般过去时。"],
          ["The station has not been cleaned ___.", ["yet", "last week", "yesterday", "in 2020"], "yet", "在否定的现在完成时句尾，用 yet 表示尚未。"],
        ],
        listening: [
          "Ann: There are fewer paper cups in the bin this week. Jin: That started when we let students bring cups from home. The bottles have not changed, though. We still need to find a place to refill them.",
          "Which kind of waste has already decreased?",
          ["Paper cups.", "Plastic bottles.", "Glass jars.", "Food packages."],
          "Paper cups.", "开头说纸杯数量少了，后面明确瓶子的数量还没有变化。",
        ],
        reading: [
          "The library started lending cloth bags instead of giving readers a new plastic bag. At first, most of the cloth bags stayed in people's homes. The next month, the librarians set a box by the entrance with a sign asking for returns. More bags came back, and the library needed fewer new ones.",
          "What made the bag reuse plan work better?",
          ["An easy way to return the bags.", "A charge for borrowing each book.", "A move to selling more plastic bags.", "A rule against using cloth bags at home."],
          "An easy way to return the bags.", "门口有回收盒和归还提示，袋子更常回到图书馆，因此能再次出借。",
        ],
      },
    }),
    makeUnit({
      id: "g9b-u5", title: "Open to New Beginnings", zh: "迎接新的开始",
      topic: "回顾校园生活，表达感谢和未来计划，综合运用过去、现在与将来时态。", color: "blue",
      words: [
        ["graduation", "毕业；毕业典礼（名词）", "We will take a class photo on graduation day.", "毕业那天我们将拍班级合照。"],
        ["vote", "投票；选举（动词或名词）", "We voted to hold the ceremony on Friday.", "我们投票决定周五举行仪式。"],
        ["leader", "领导者；带头人（单数）", "Our group leader asked every member to share an idea.", "组长请每个成员分享一个想法。"],
        ["presentation", "展示；报告（单数名词）", "He gave a short presentation about his future plans.", "他简短介绍了自己未来的计划。"],
        ["lifelong", "终身的；一生的（一个词）", "They developed a lifelong interest in science.", "他们培养出了持续一生的科学兴趣。"],
        ["vocational", "职业教育的；职业技能的", "Li is interested in a vocational course in design.", "李对一门设计类职业课程感兴趣。"],
        ["path", "道路；发展途径（以 p 开头的名词）", "A new path can begin with one small decision.", "一个小决定就能开启一条新的道路。"],
        ["abroad", "到国外；在国外（副词）", "My cousin hopes to study abroad one day.", "我的表姐希望有一天能出国学习。"],
        ["graduate", "毕业（动词，也可指毕业生）", "I will graduate from this school in June.", "我将在六月从这所学校毕业。"],
        ["grateful", "感激的；感谢的（以 g 开头）", "I am grateful for all the time you spent with us.", "我很感激你花时间陪伴我们。"],
        ["encouragement", "鼓励；鼓舞（名词）", "The coach's encouragement helped us keep trying.", "教练的鼓励让我们继续努力。"],
        ["cherish", "珍惜；珍爱（以 ch 开头）", "We will cherish the time we spent together.", "我们会珍惜共同度过的时光。"],
      ],
      patterns: [
        ["I have learned a lot from my classmates.", "我从同学们身上学到了很多。", "现在完成时强调这段学习对现在的影响。"],
        ["We were preparing our speech when the lights went out.", "灯熄灭时，我们正在准备演讲。", "过去进行时表示当时正进行的动作，when 后的一般过去时说明插入事件。"],
        ["I will remember what you taught me.", "我会记住你教给我的东西。", "will remember 表示未来，what you taught me 表示过去教过的内容。"],
      ],
      tasks: {
        forms: [
          ["用 graduate 的名词形式填空：We are planning a ___ ceremony.", "graduation", "graduation ceremony 表示毕业典礼。"],
          ["用 encourage 的名词填空：Her ___ helped me finish the project.", "encouragement", "Her 后接名词 encouragement，作主语。"],
          ["用 write 的过去分词填空：I've ___ a letter of thanks.", "written", "I've 后需过去分词；write—wrote—written。"],
        ],
        grammar: [
          ["Look! The students ___ their graduation song right now.", ["are practising", "practised", "practise", "will practise"], "are practising", "Look 和 right now 表示动作正在发生，用现在进行时。"],
          ["At this time yesterday, Mei ___ her speech in the empty hall.", ["was rehearsing", "was rehearsed", "has rehearsed", "will rehearse"], "was rehearsing", "过去某一时刻正在排练，且 Mei 是执行者，用过去进行时。"],
          ["When the ceremony ends tomorrow, we ___ a photo in front of the hall.", ["will take", "took", "have taken", "were taking"], "will take", "when 时间状语从句用一般现在时表将来，主句用 will take。"],
        ],
        listening: [
          "Dan: Will you speak at graduation, Meilin? Meilin: Yes. I won't list my marks. I'll tell a story about our science project and thank the classmates who taught me to listen to other ideas.",
          "What will Meilin talk about in her graduation speech?",
          ["What she learned from a science project.", "Her marks in every subject.", "Which school won a sports race.", "How to find the school hall."],
          "What she learned from a science project.", "梅琳说会讲科学项目的故事，感谢教她倾听他人想法的同学。",
        ],
        reading: [
          "When the term began, Alex wanted to do every part of the class project alone. After he missed two deadlines, his classmates offered to plan the work with him. At graduation, he thanked them for teaching him to ask for help early. He still wants to do his best, but next year he will make a plan with his group first.",
          "What has Alex learned about working with others?",
          ["He should ask for help and plan with the team early.", "He should finish all parts on his own.", "He should avoid planning until the deadline.", "He should let others do every task."],
          "He should ask for help and plan with the team early.", "文末写到他感谢同学教自己早点求助，而且以后会先和团队一起做计划。",
        ],
      },
    }),
  ];

  register("9B", units, [
    { label: "人教社新教材介绍（九年级下册正式单元与选学戏剧）", url: "https://www.pep.com.cn/xw/zt/hd/12/xjcjs/cz/202510/t20251024_2004130.html" },
    { label: "九下公开教学资料目录（五个主题及词汇）", url: "https://www.51jiaoxi.com/album-156441.html" },
    { label: "九下公开教材教研资料（章节信息参考）", url: "https://zy.21cnjy.com/26989366" },
    { label: "公开九下黑体词汇整理（抽选词汇参考，例句自编）", url: "https://1901151458-prog.github.io/english-materials/assets/pdf/vocab-6books-2026.pdf#page=75" },
  ]);
})();
