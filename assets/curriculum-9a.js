(() => {
  "use strict";

  const { makeUnit, register } = window.primaryPractice;
  const units = [
    makeUnit({
      id: "g9a-u1", title: "The Changing World", zh: "变化的世界",
      topic: "描述家乡、生活和环境的变化，分辨一般过去时与现在完成时。", color: "mint",
      words: [
        ["shortage", "短缺；不足（名词）", "The town faced a water shortage last summer.", "去年夏天，这个镇面临缺水。"],
        ["soil", "土壤", "The soil still feels wet after yesterday's rain.", "昨天的雨过后，土壤摸起来还是湿的。"],
        ["sandy", "沙质的；含沙的", "These plants grow well in sandy soil.", "这些植物在沙质土壤里长得很好。"],
        ["government", "政府", "The local government built a new footbridge.", "当地政府修建了一座新的人行桥。"],
        ["support", "支持；供养", "The neighbours support the plan to build a park.", "邻居们支持修建公园的计划。", "支持；赞同（以 s 开头的动词）"],
        ["railway", "铁路（单数）", "The railway has linked the two towns for fifty years.", "五十年来，这条铁路一直连接着两镇。"],
        ["housing", "住房；住宅供给（不可数名词）", "New jobs have increased the need for housing.", "新的就业岗位增加了住房需求。"],
        // 同主题拓展词与实用短语。
        ["progress", "进展；进步（不可数名词）", "The team has made steady progress this month.", "这个团队本月稳步推进了工作。"],
        ["improve", "改善；提高（动词）", "The new bus route has improved access to the market.", "这条新公交线路让大家去市场更方便了。"],
        ["development", "发展；开发（名词）", "The museum records the development of the city.", "这座博物馆记录了这座城市的发展。"],
        ["used to", "过去常常（后接动词原形）", "We used to get water from a well.", "我们过去常从一口井里打水。"],
        ["take place", "发生；举行（短语）", "The market takes place every Friday.", "这个集市每周五开市。"],
      ],
      patterns: [
        ["Our town has changed a lot since 2015.", "自 2015 年以来，我们镇变化很大。", "has changed 表示变化延续到现在，since 引出起点。"],
        ["They opened the bridge last summer.", "他们去年夏天开放了那座桥。", "last summer 指明过去时间，用一般过去时 opened。"],
        ["People used to walk across the fields.", "人们过去常步行穿过田野。", "used to 后接原形 walk，描述过去的习惯。"],
      ],
      tasks: {
        forms: [
          ["写出 grow 的过去分词：The village has ___ quickly.", "grown", "has 后用过去分词，grow—grew—grown。"],
          ["用 build 的适当形式填空：They ___ the bridge in 2019.", "built", "in 2019 指过去的时间，build 的过去式是 built。"],
          ["用 become 的适当形式填空：The roads have ___ safer.", "become", "have 后接过去分词，become 的过去分词仍是 become。"],
        ],
        grammar: [
          ["I ___ in this town since I was six.", ["have lived", "lived", "am living", "will live"], "have lived", "since I was six 表示从六岁持续到现在，用现在完成时。"],
          ["The local bus ___ its first trip yesterday.", ["made", "has made", "will make", "is making"], "made", "yesterday 是明确的过去时间，make 的过去式是 made。"],
          ["Before the library opened, we used to ___ books by post.", ["borrow", "borrowing", "borrowed", "borrows"], "borrow", "used to do 表示过去常做某事；used to 后用动词原形。"],
        ],
        listening: [
          "Ben: The old bus took forty minutes to get to the market. Liu: The new route takes only fifteen. Ben: Great! Now I can help my dad at the market before school.",
          "How long does the new bus route take to get to the market?",
          ["Fifteen minutes.", "Twenty minutes.", "Thirty minutes.", "Forty minutes."],
          "Fifteen minutes.", "Liu 说新路线只需 fifteen minutes，forty minutes 是旧路线的用时。",
        ],
        reading: [
          "For years, Heping Village lost water through its old pipes. Last March, volunteers drew a map of the places where the ground stayed wet. The repair team used the map to find two breaks in the pipes. The team has fixed both breaks, and the village now uses less water.",
          "How did the volunteers help the repair team?",
          ["They mapped the wet places.", "They fixed both pipes by themselves.", "They built a water tank.", "They told people to stop using water."],
          "They mapped the wet places.", "第二句说明志愿者把地面一直湿润的位置画在地图上，维修队用这张图找到了漏点。",
        ],
      },
    }),
    makeUnit({
      id: "g9a-u2", title: "Inspiring People", zh: "鼓舞人心的人",
      topic: "用事例介绍榜样，练习 it 作形式主语和评价他人行为。", color: "blue",
      words: [
        ["admire", "钦佩；欣赏", "I admire her for keeping her promise.", "我钦佩她信守承诺。"],
        ["admirable", "令人钦佩的；值得赞赏的", "Her patience with the children is admirable.", "她对孩子们的耐心值得钦佩。"],
        ["courage", "勇气（名词）", "It took courage to admit the mistake.", "承认这个错误需要勇气。"],
        ["wisdom", "智慧（以 w 开头的名词）", "The speech showed the wisdom of working together.", "这次演讲体现了协作的智慧。"],
        ["pioneer", "先锋；先驱（单数）", "She was a pioneer in teaching science through play.", "她是通过游戏教授科学的先驱。"],
        ["scientific", "科学的（形容词）", "He conducted a scientific study of the river.", "他对这条河开展了科学研究。"],
        ["necessary", "必要的；必需的", "She brought only the necessary tools for the trip.", "她只带上了这趟行程必需的工具。"],
        ["brave", "勇敢的（以 b 开头）", "It was brave of him to speak up for his classmate.", "他勇敢地为同学发声。"],
        // 同主题拓展词与实用短语。
        ["inspire", "鼓舞；激励（动词）", "Her kindness inspired me to help my new classmates.", "她的善意激励我去帮助新同学。"],
        ["volunteer", "志愿者；自愿做", "As a volunteer, Max reads to children every Friday.", "作为一名志愿者，马克斯每周五为孩子们读书。"],
        ["role model", "榜样；楷模（两词）", "My older cousin is a role model for me.", "我的表姐是我的榜样。"],
        ["make a difference", "产生积极影响；发挥作用（短语）", "A small act of kindness can make a difference.", "小小的善举也能带来改变。"],
      ],
      patterns: [
        ["It is kind of you to offer help.", "你主动帮忙真好。", "kind 描述人的品质，用 It is kind of sb to do。"],
        ["It is important for us to keep our promises.", "对我们来说，信守承诺很重要。", "important 评价事情本身，用 for us；真正主语是后面的不定式。"],
        ["She inspires others to try again.", "她激励别人再试一次。", "inspire sb to do sth 表示激励某人做某事。"],
      ],
      tasks: {
        forms: [
          ["用 admire 的形容词形式填空：Her effort was truly ___.", "admirable", "admire 是动词，admirable 是形容词，意为值得钦佩的。"],
          ["用 necessary 的副词形式填空：A good leader is not ___ the loudest person.", "necessarily", "not necessarily 表示不一定，necessarily 是 necessary 的副词形式。"],
          ["用 inspire 的过去式填空：Her story ___ me last year.", "inspired", "last year 表示过去；以不发音的 e 结尾的 inspire 加 d。"],
        ],
        grammar: [
          ["It was brave ___ Mia to ask for help.", ["of", "for", "in", "with"], "of", "brave 描述 Mia 的品质，此处用 It was brave of Mia to do。"],
          ["It is necessary ___ new players to practise the basic skills.", ["for", "of", "with", "from"], "for", "necessary 评价练基本功这件事，所以是 for new players to practise。"],
          ["The coach encouraged us ___ calm before the match.", ["to stay", "stay", "stayed", "to staying"], "to stay", "encourage sb to do sth，us 后用 to stay。"],
        ],
        listening: [
          "Tina: Who taught you to fix bikes, Han? Han: My uncle did. He repairs bikes for people who cannot afford new ones. Tina: Is that why you help him on Sundays? Han: Yes. He showed me how a small skill can help our neighbours.",
          "Why does Han help his uncle on Sundays?",
          ["He wants to help his neighbours.", "He wants to sell new bikes.", "He is training to win a race.", "He has to finish a school test."],
          "He wants to help his neighbours.", "Han 说叔叔教会他用修车的技能帮助邻居，回答了自己为什么去帮忙。",
        ],
        reading: [
          "Jun wanted friends at his new school, so he watched how Mei welcomed new students. Mei never made a long speech. She invited them to eat with her and waited while they looked for the right words. Jun copied that simple habit. Within a month, three students were doing the same thing.",
          "What made Mei an inspiring example to Jun?",
          ["She made newcomers feel welcome through small actions.", "She taught him how to give a speech.", "She told him not to talk to new students.", "She won a prize for learning new words."],
          "She made newcomers feel welcome through small actions.", "她邀请新同学一起吃饭，并耐心等他们表达。这些小事让 Jun 学会怎样欢迎别人。",
        ],
      },
    }),
    makeUnit({
      id: "g9a-u3", title: "Smart Learning", zh: "智慧学习",
      topic: "选择合适工具，制定具体学习策略，用 that、if 和 whether 引出宾语从句。", color: "orange",
      words: [
        ["dictionary", "词典；字典", "Check how the word is used in a learner's dictionary.", "在学习词典里看看这个词怎么用。"],
        ["learner", "学习者（单数名词）", "Every learner needs time to think.", "每位学习者都需要思考的时间。"],
        ["project", "项目；课题（单数）", "Our project is about how birds find their way home.", "我们的课题是鸟类如何找到回家的路。"],
        ["aloud", "出声地；大声读出（副词）", "Read your answer aloud before you hand it in.", "交卷前把答案朗读出来。"],
        ["dialogue", "对话（英式拼写）", "We practised the dialogue with a partner.", "我们和搭档练习了对话。", "对话（名词）", ["dialog"]],
        ["method", "方法（以 m 开头的名词）", "Draw a picture to explain your method.", "画一幅图解释你的方法。"],
        ["efficiently", "高效地（副词）", "The group worked efficiently by sharing the tasks.", "小组通过分担任务高效地工作。"],
        ["pronunciation", "发音（名词，以 p 开头）", "Listen closely to the pronunciation of the last word.", "仔细听最后一个单词的发音。"],
        // 同主题拓展词与实用短语。
        ["strategy", "策略；方法（以 s 开头的名词）", "Reading aloud is one strategy for checking your writing.", "朗读是检查自己写作的一种方法。"],
        ["review", "复习；回顾（以 rev 开头的动词）", "I review new phrases a week after I learn them.", "我在学会新短语一周后复习它们。"],
        ["feedback", "反馈意见（不可数名词）", "My partner gave me useful feedback on my first draft.", "我的搭档针对初稿给了我有用的反馈。"],
        ["look up", "（在资料中）查找（短语）", "I looked up the phrase after I finished the story.", "我读完故事后查了这个短语。"],
      ],
      patterns: [
        ["I think that a dictionary can help.", "我认为词典能帮上忙。", "that 引导陈述内容，用作 think 的宾语。"],
        ["I wonder if this method will work.", "我想知道这个方法是否有效。", "if 在 wonder 后表示是否，从句仍用陈述语序。"],
        ["I cannot decide whether to try it today.", "我还没决定今天是否试一试。", "whether 可接 to do 表示是否做某事。"],
      ],
      tasks: {
        forms: [
          ["写出 dictionary 的复数形式：We checked two ___.", "dictionaries", "辅音字母加 y 结尾的名词，变复数时 y 改 i 加 es。"],
          ["用 effective 的副词形式填空：She uses her notes ___.", "effectively", "修饰 uses 要用副词 effectively。"],
          ["用 learn 的表示人的名词填空：Every ___ needs a plan.", "learner", "learn 加 -er 构成 learner，表示学习者。"],
        ],
        grammar: [
          ["She asked me ___ or not I needed more time.", ["whether", "if", "what", "that"], "whether", "whether or not 可以连用；if 不放在 or not 前面。"],
          ["I believe ___ we can finish the task on time.", ["that", "where", "what", "how many"], "that", "后面表示完整陈述内容，用 that 引导宾语从句。"],
          ["The teacher asked me whether ___.", ["I had checked my work", "had I checked my work", "I check had my work", "did I check my work"], "I had checked my work", "whether 引导的宾语从句用陈述语序，I 放在 had checked 前。"],
        ],
        listening: [
          "Ivy: I look up every new word before I read the passage. Chen: Try reading it once first. You can guess some meanings from the rest of the sentence. Ivy: I'll do that and look up the words I still don't understand.",
          "What will Ivy do first next time?",
          ["Read the whole passage once.", "Copy every new word.", "Ask Chen for a translation.", "Use the dictionary before reading."],
          "Read the whole passage once.", "Chen 建议先通读一遍，Ivy 同意读后再查仍不懂的词。",
        ],
        reading: [
          "Wen wanted to remember twenty new phrases. On Monday she wrote them on cards, but copying them did not tell her which phrases she could use. She covered the English on each card and said a sentence before checking. By Friday, she knew which five cards needed more time.",
          "Why did Wen cover the English on each card?",
          ["To test whether she could use the phrase herself.", "To keep her new cards clean.", "To copy the phrases more neatly.", "To make all twenty phrases easier to read."],
          "To test whether she could use the phrase herself.", "遮住英文后先说句子再核对，能检验自己是否能独立用出该短语。",
        ],
      },
    }),
    makeUnit({
      id: "g9a-u4", title: "Our Memory", zh: "我们的记忆",
      topic: "用位置、图像和间隔帮助记忆，用疑问词引导宾语从句。", color: "teal",
      words: [
        ["memory", "记忆力；记忆（名词）", "A photo can bring back a happy memory.", "一张照片可以唤起一段美好的回忆。"],
        ["brain", "大脑", "Sleep gives your brain time to rest.", "睡眠让大脑有时间休息。"],
        ["position", "位置；所在处（以 p 开头）", "I noted the position of every item on the desk.", "我记下了桌上每件东西的位置。"],
        ["sadness", "悲伤；难过（名词）", "Writing in her diary helped her deal with her sadness.", "写日记帮助她排解悲伤。"],
        ["react", "作出反应；回应（动词）", "We react differently to the same piece of news.", "我们对同一条消息的反应不同。"],
        ["retell", "复述（动词）", "Can you retell the story without opening the book?", "你能不打开书就复述这个故事吗？"],
        ["memorize", "记住；熟记（动词）", "Try to understand the story before you memorize it.", "试着先理解故事，再把它记下来。", "记住；熟记（以 mem 开头）", ["memorise"]],
        ["recognize", "认出；辨认（动词）", "I recognized her voice before I turned round.", "我还没转身就认出了她的声音。", "认出；辨认（以 rec 开头）", ["recognise"]],
        ["passage", "短文；文章的一段", "Reread the passage to check the order of events.", "重读短文，核对事件的顺序。"],
        ["recall", "回想起；记起（以 re 开头）", "I can recall the place, but not the date.", "我能想起地点，却想不起日期。"],
        // 同主题拓展词与实用短语。
        ["remind", "提醒；使想起", "That song reminds me of our trip.", "那首歌让我想起了我们的旅行。"],
        ["repeat", "重复；再说一次", "Please repeat the second sentence slowly.", "请慢慢重复第二句。"],
        ["connect", "联系；连接（动词）", "Connect the new word to an image you know.", "把新单词和一幅你熟悉的图像联系起来。"],
      ],
      patterns: [
        ["I remember where I put the keys.", "我记得把钥匙放在哪里了。", "where 引导的宾语从句用陈述语序 I put the keys。"],
        ["Can you tell me how this method works?", "你能告诉我这个方法如何起作用吗？", "how 后是 this method works，不倒装。"],
        ["The smell reminds me of my first school.", "这个气味让我想起了我的第一所学校。", "remind sb of sth 表示让某人想起某事。"],
      ],
      tasks: {
        forms: [
          ["用 retell 的过去式填空：She ___ the story yesterday.", "retold", "retell 按 tell—told 的方式变化，过去式是 retold。"],
          ["用 forget 的过去分词填空：I have ___ the name.", "forgotten", "have 后接过去分词，forget—forgot—forgotten。"],
          ["用 memory 的复数填空：The photos brought back many ___.", "memories", "many 后接可数名词复数，memory 变 memories。"],
        ],
        grammar: [
          ["Could you tell me where ___?", ["I left my notebook", "did I leave my notebook", "I did left my notebook", "left I my notebook"], "I left my notebook", "where 引导宾语从句，主语 I 放在谓语 left 之前。"],
          ["I don't remember ___ put the order cards away.", ["who", "whether", "where", "why"], "who", "从句缺少执行 put 的主语；who 指做这件事的人。"],
          ["What did you connect the word ___ to remember it?", ["with", "at", "by", "from"], "with", "connect A with B 表示把 A 与 B 联系起来。问句中的 what 指 B。"],
        ],
        listening: [
          "Ning: How did you remember all four objects? Rose: I pictured them in my kitchen. I put the clock on the table and the key in a cup. Then I walked through the kitchen in my mind.",
          "What did Rose do to remember the objects?",
          ["She imagined them in familiar places.", "She asked Ning to write them down.", "She repeated the list in reverse order.", "She drew a picture of Ning's kitchen."],
          "She imagined them in familiar places.", "Rose 将物品想象成摆在自家厨房的不同位置，再在脑中走一遍。",
        ],
        reading: [
          "A science club tried two ways of learning twelve words. Half the club read the list four times. The other half covered the list and recalled as many words as they could after each reading. The groups remembered about the same number at once, but a week later the second group recalled more.",
          "What was different a week later?",
          ["The group that practised recalling remembered more.", "Both groups remembered exactly twelve words.", "The people who only read the list remembered more.", "Both groups had stopped practising on day one."],
          "The group that practised recalling remembered more.", "the second group 指读后遮住列表自己回忆的一组，最后一句说该组一周后记住的更多。",
        ],
      },
    }),
    makeUnit({
      id: "g9a-u5", title: "Power of Ideas", zh: "创意的力量",
      topic: "说明改进设计的过程，区分一般现在时和一般过去时的被动语态。", color: "purple",
      words: [
        ["invent", "发明；创造（动词）", "The students invented a tool for picking up fallen pencils.", "学生们发明了一种拾起掉落铅笔的工具。"],
        ["invention", "发明；发明物（名词）", "The invention won a prize at the school fair.", "这项发明在校园展会上获了奖。"],
        ["camera", "照相机；摄像机（单数）", "The camera can still take clear pictures in low light.", "这台相机在弱光下依然可以拍出清晰的照片。"],
        ["printer", "打印机（单数）", "Their printer can make a small model from a file.", "他们的打印机能根据文件制作一个小模型。"],
        ["plastic", "塑料；塑料制的", "The outer case is made of recycled plastic.", "外壳用回收塑料制成。"],
        ["wheel", "轮子；车轮（单数）", "A larger wheel made the little cart easier to pull.", "大一点的轮子让小车更容易拉动。"],
        ["shape", "形状；使成形（以 sh 开头）", "We changed the shape of the handle.", "我们改变了把手的形状。"],
        ["produce", "生产；制造（以 p 开头的动词）", "This factory produces parts for bicycles.", "这家工厂生产自行车零件。"],
        // 同主题拓展词与实用短语。
        ["design", "设计；构思", "They designed a seat that could fold flat.", "他们设计了一个可以折平的座椅。", "设计；构思（以 d 开头）"],
        ["material", "材料；原料（单数）", "We tested a lighter material for the frame.", "我们测试了一种更轻的框架材料。"],
        ["solution", "解决方案（名词）", "We found a simple solution to the problem.", "我们找到了一个简单的解决办法。"],
        ["be used for", "被用于（后接名词或动名词）", "This box is used for storing small tools.", "这个盒子用来存放小工具。"],
      ],
      patterns: [
        ["This handle is made of wood.", "这个把手是木头做的。", "is made of 描述材料，wood 仍能辨认出来。"],
        ["The first model was tested last Friday.", "第一个模型上周五进行了测试。", "一般过去时被动语态是 was/were + 过去分词。"],
        ["A different idea can solve the same problem.", "另一种办法也能解决同一个问题。", "情态动词 can 后用动词原形 solve。"],
      ],
      tasks: {
        forms: [
          ["写出 make 的过去分词：These handles are ___ of wood.", "made", "被动语态需要过去分词，make—made—made。"],
          ["用 test 的正确形式填空：The model was ___ yesterday.", "tested", "was 后接过去分词 tested，表示模型被测试。"],
          ["用 invent 的名词填空：What a useful ___!", "invention", "a useful 后接表示发明物的名词 invention。"],
        ],
        grammar: [
          ["The first lights ___ in this hall twenty years ago.", ["were installed", "are installed", "installed", "are installing"], "were installed", "灯是被安装的，twenty years ago 提示过去时；lights 是复数，用 were。"],
          ["Most bags from this workshop ___ by hand.", ["are made", "make", "is made", "have made"], "are made", "bags 是动作承受者，复数主语与 are made 搭配。"],
          ["The wide handle ___ gripping the tool with gloves.", ["is used for", "is used to", "used to", "uses for"], "is used for", "gripping 是动名词形式，可接在 is used for 后；is used to 表示用途时接动词原形。"],
        ],
        listening: [
          "Rui: Our bottle stand fell over again. Ken: Do we need a heavier bottle? Rui: No. I tried a wider base this morning, and the stand stayed up. Let's use that design.",
          "Which change fixed the problem?",
          ["Using a wider base.", "Using a heavier bottle.", "Making the stand taller.", "Adding a lid."],
          "Using a wider base.", "Rui 试了 a wider base，支架就没再倒下。",
        ],
        reading: [
          "A team built a sign from plastic and attached it outside the library. The letters were too small to read from the bus stop. Instead of making another sign, the team tested words of different sizes on paper. Once the shortest readable message was chosen, they painted it on the old sign.",
          "Why did the team test the words on paper first?",
          ["They could compare designs before repainting the sign.", "The library needed a second plastic sign.", "The old sign was easy to read already.", "The bus stop had to be moved."],
          "They could compare designs before repainting the sign.", "旧标牌的字太小。他们先在纸上试不同的大小，选出能看清的最短文字后再涂到旧牌上。",
        ],
      },
    }),
    makeUnit({
      id: "g9a-u6", title: "Beyond Earth", zh: "探索地球之外",
      topic: "描述航天任务的计划与设备，练习一般将来时的被动语态。", color: "blue",
      words: [
        ["mission", "任务；使命（以 m 开头）", "The first mission will test the new camera.", "首次任务将测试新相机。"],
        ["weightless", "失重的；没有重量感的", "The crew felt weightless as the craft fell freely.", "飞船自由落体时，机组人员感到失重。"],
        ["movement", "运动；移动（名词）", "The camera recorded every movement of the robot arm.", "相机记录了机械臂的每一次移动。"],
        ["rocket", "火箭（单数）", "The rocket carried a small weather satellite.", "火箭运载了一颗小型气象卫星。"],
        ["mysterious", "神秘的；难以解释的", "Scientists found a mysterious pattern in the photographs.", "科学家在照片里发现了一种神秘图案。"],
        ["cooperate", "合作；协作（一个词）", "Two teams will cooperate on the next launch.", "两支团队将在下次发射中合作。", "协作；合作（以 co 开头的动词）", ["co-operate"]],
        ["operate", "操作；操控（动词）", "One person can operate the camera from the ground.", "一个人就能在地面操控相机。"],
        ["cancel", "取消（动词）", "They may cancel the test if the winds remain strong.", "如果风势仍强，他们可能取消测试。"],
        // 同主题拓展词与实用短语。
        ["astronaut", "航天员；宇航员（以 a 开头）", "The astronaut sent a short message to her class.", "这位航天员给她的班级发了一条短消息。"],
        ["satellite", "卫星（单数）", "The satellite can take pictures of clouds at night.", "这颗卫星能在夜间拍摄云层。"],
        ["launch", "发射（动词，也可作名词）", "The team will launch the rocket on Friday if the weather is fine.", "如果天气晴朗，团队将在周五发射火箭。"],
        ["space station", "空间站（两词）", "The new experiment is on the space station.", "新实验在空间站上进行。"],
      ],
      patterns: [
        ["The rocket will be launched on Friday.", "火箭将在周五发射。", "will be + 过去分词表示将发生的被动动作。"],
        ["More samples will be collected next year.", "明年将采集更多样本。", "主语 samples 是被采集的对象，因此用 will be collected。"],
        ["The crew must check the equipment before takeoff.", "机组人员必须在起飞前检查设备。", "must 后接动词原形 check。"],
      ],
      tasks: {
        forms: [
          ["写出 send 的过去分词：The satellite will be ___ into orbit.", "sent", "will be 后接过去分词，send—sent—sent。"],
          ["用 choose 的过去分词填空：Two students will be ___ for the tour.", "chosen", "choose 的过去分词是 chosen。"],
          ["用 collect 的适当形式填空：Samples will be ___ on Monday.", "collected", "will be collected 说明样本将在星期一被采集。"],
        ],
        grammar: [
          ["The new satellite ___ into orbit next month.", ["will be sent", "will send", "was sent", "has sent"], "will be sent", "next month 指将来，satellite 是被送入轨道的对象。"],
          ["All equipment must ___ before takeoff.", ["be checked", "checked", "be checking", "checking"], "be checked", "被动结构为 情态动词 + be + 过去分词。"],
          ["If the weather improves, the test ___ tomorrow.", ["will be done", "will do", "has done", "is doing"], "will be done", "条件从句用现在时 improves，主句谈将来的被动动作，用 will be done。"],
        ],
        listening: [
          "Jia: Is the new camera ready for Friday's launch? Leo: Yes, but the wind may be too strong. We'll make the final decision one hour before launch. If we cannot go on Friday, we will try again on Monday.",
          "What could delay Friday's launch?",
          ["Strong winds.", "A broken camera.", "Missing fuel.", "Heavy traffic."],
          "Strong winds.", "Leo 说相机已就绪，但风可能太大，所以这才是延迟原因。",
        ],
        reading: [
          "A small robot will test three kinds of wheel on sand before a trip to Mars. Each wheel will travel over the same area at the same speed. Engineers will measure how much power each one uses. The wheel that travels well and uses the least power will be chosen.",
          "Why will each wheel travel at the same speed?",
          ["To make the comparison fair.", "To finish the tests before lunch.", "To give the smallest wheel an advantage.", "To copy the speed of another robot."],
          "To make the comparison fair.", "相同速度、相同路面把比较条件保持一致，让耗电量的差异更能反映车轮表现。",
        ],
      },
    }),
    makeUnit({
      id: "g9a-u7", title: "Feel the Rhythm", zh: "感受韵律",
      topic: "描述喜欢的音乐和演出，辨别定语从句中的 who、which 和 that。", color: "pink",
      words: [
        ["folk", "民间的；民俗的（形容词）", "My grandpa collects recordings of folk music.", "我爷爷收集民间音乐的录音。"],
        ["traditional", "传统的（形容词）", "The musicians opened with a traditional song.", "乐手们以一首传统歌曲开场。"],
        ["electric", "电动的；用电的", "She plays an electric guitar in the school band.", "她在校乐队弹电吉他。"],
        ["keyboard", "电子琴；键盘（单数）", "My uncle bought a small keyboard with sixty-one keys.", "我叔叔买了一台有六十一个琴键的小电子琴。"],
        ["style", "风格；样式（单数）", "Their new song mixes two styles of music.", "他们的新歌融合了两种音乐风格。"],
        ["performance", "表演；演出（单数名词）", "The performance ended with a quiet piano solo.", "这场演出以一段轻柔的钢琴独奏结束。"],
        ["performer", "表演者；演出者（单数）", "The next performer walked onto the stage alone.", "下一位表演者独自走上舞台。"],
        ["pianist", "钢琴家；钢琴演奏者（单数）", "The pianist waited for the hall to fall silent.", "钢琴演奏者等礼堂安静下来。"],
        // 同主题拓展词与实用短语。
        ["rhythm", "节奏；韵律（以 rhy 开头）", "The drummer kept the rhythm steady.", "鼓手让节奏保持稳定。"],
        ["melody", "旋律；曲调（以 m 开头）", "I recognised the melody before I heard the words.", "我还没听到歌词就认出了旋律。"],
        ["instrument", "乐器（单数）", "Each instrument has a different sound.", "每种乐器都有不同的声音。"],
        ["express", "表达；表现（动词）", "Music helps me express feelings that are hard to explain.", "音乐帮助我表达难以说清的感受。"],
      ],
      patterns: [
        ["I like songs that tell a story.", "我喜欢讲故事的歌曲。", "that 引导定语从句，修饰前面的 songs。"],
        ["She is a musician who plays three instruments.", "她是会演奏三种乐器的音乐家。", "先行词 musician 指人，who 在从句中作主语。"],
        ["This is the melody that I remember best.", "这就是我记得最清楚的旋律。", "that 指代 melody，在从句中作 remember 的宾语。"],
      ],
      tasks: {
        forms: [
          ["用 perform 的表示人的名词填空：The next ___ is a fifteen-year-old drummer.", "performer", "perform 加 -er 表示表演者 performer。"],
          ["用 choose 的过去式填空：We ___ this song last week.", "chose", "last week 指过去，choose 的过去式是 chose。"],
          ["用 music 的表示人的名词填空：Ming hopes to become a ___.", "musician", "musician 表示演奏或创作音乐的人。"],
        ],
        grammar: [
          ["I spoke to the singer ___ wrote the last song.", ["who", "which", "whose", "where"], "who", "先行词 singer 指人，从句中缺主语，用 who。"],
          ["The instrument ___ sound you heard is a pipa.", ["whose", "what", "who", "where"], "whose", "sound 属于 instrument，whose 作定语，后接 sound。"],
          ["The music ___ I heard in the museum was recorded long ago.", ["which", "who", "where", "whose"], "which", "先行词 music 指物，which 在从句中作 heard 的宾语。"],
        ],
        listening: [
          "Eva: Did your band choose a fast song for the concert? Bo: We tried one, but the singers couldn't keep up with the drummer. We chose a slower folk song because everyone could sing it clearly.",
          "Why did the band choose a slower song?",
          ["Everyone could sing it clearly.", "They had lost their drum.", "The concert was cancelled.", "The audience had asked for dancing."],
          "Everyone could sing it clearly.", "Bo 直接说较慢的民歌让大家都能唱清楚。",
        ],
        reading: [
          "Two neighbours heard the same recorder tune in different ways. Lin heard the cheerful melody and wanted to dance. Uncle Zhou remembered that his mother used to play it while cooking. He smiled but stayed still. Later, Lin asked him about the song, and he told a story she had never heard.",
          "What does the story suggest about music?",
          ["It can bring different feelings and memories to different people.", "Only adults can understand old songs.", "People have to dance to enjoy a tune.", "The words of a song matter more than the melody."],
          "It can bring different feelings and memories to different people.", "同一曲子让 Lin 想跳舞，却让周叔叔想起母亲，说明音乐可激发不同人的情感和回忆。",
        ],
      },
    }),
    makeUnit({
      id: "g9a-u8", title: "More than a Game", zh: "超越输赢",
      topic: "探究团队协作与体育精神，在语境中选择与主语一致的谓语。", color: "green",
      words: [
        ["compete", "竞争；参赛（动词）", "Six schools will compete in the final.", "六所学校将参加决赛。"],
        ["competition", "比赛；竞赛（名词）", "The swimming competition starts at two.", "游泳比赛两点开始。"],
        ["judge", "裁判；评判（单数名词也可作动词）", "The judge checked the times before announcing the result.", "裁判在公布结果前核对了用时。"],
        ["runner", "跑步者；赛跑运动员（单数）", "Our fastest runner carried the baton first.", "我们跑得最快的队员跑第一棒。"],
        ["talented", "有天赋的；有才华的", "Li is a talented player, but she still practises daily.", "李很有天赋，但她还是每天练习。"],
        ["medal", "奖牌（单数）", "He gave his first medal to his mother.", "他把第一枚奖牌送给了母亲。"],
        ["pride", "自豪；骄傲（名词）", "The whole class took pride in the team.", "全班都以这支队伍为荣。"],
        ["crowd", "人群；观众群体（以 c 开头的名词）", "The crowd cheered when the last runner crossed the line.", "最后一名跑者冲线时，人群欢呼起来。"],
        // 同主题拓展词与实用短语。
        ["teammate", "队友（单数）", "I passed the ball to a teammate near the goal.", "我把球传给靠近球门的一名队友。"],
        ["coach", "教练（单数）", "The coach stopped the game when the ground became too wet.", "场地太湿时，教练暂停了比赛。"],
        ["opponent", "对手（以 o 开头的名词）", "He helped his opponent stand up after a fall.", "对手摔倒后，他扶对方站了起来。"],
        ["teamwork", "团队合作（一个词）", "The team won because of patient teamwork.", "这支队凭耐心协作赢得比赛。"],
      ],
      patterns: [
        ["Everyone on the team has a role.", "队里每个人都有自己的职责。", "everyone 作主语，谓语用单数 has。"],
        ["Both Eli and Tao are ready to play.", "埃利和涛两人都准备好上场了。", "both A and B 连接两者作主语，谓语用复数 are。"],
        ["Ten minutes is enough for a warm-up.", "十分钟足够热身了。", "把一段时间当作一个整体时，谓语用单数 is。"],
      ],
      tasks: {
        forms: [
          ["写出 compete 的名词形式（比赛）：We entered a local ___.", "competition", "enter a competition 表示报名参加比赛。"],
          ["用 have 的适当形式填空：Everyone on the team ___ a number.", "has", "everyone 作主语时用单数谓语 has。"],
          ["用 be 的正确形式填空：Both teams ___ ready right now.", "are", "both teams 是复数，right now 表示现在，故用 are。"],
        ],
        grammar: [
          ["Neither the coach nor the players ___ pleased with today's result.", ["are", "is", "was", "has"], "are", "neither...nor 连接主语时，谓语就近与 players 一致。"],
          ["A pair of trainers ___ beside the bench now.", ["is", "are", "have", "were"], "is", "主语核心是单数 a pair，now 表示当前，故用 is。"],
          ["Everybody in the club ___ the warm-up routine.", ["knows", "know", "knowing", "have known"], "knows", "everybody 作主语时用单数谓语 knows。"],
        ],
        listening: [
          "Jun: We could have scored if I had kept running. Tess: Their defender fell in front of you. Stopping was the right choice. Coach: I agree. We can practise shooting tomorrow. I'm proud that you helped him today.",
          "What does the coach praise Jun for?",
          ["Helping the other player.", "Scoring the winning goal.", "Running faster than Tess.", "Practising shooting by himself."],
          "Helping the other player.", "教练说 proud that you helped him，表扬 Jun 帮了摔倒的对手。",
        ],
        reading: [
          "The class relay team lost its first race after dropping the baton. At practice, the fastest runner wanted to spend all the time sprinting. The others asked him to practise passing instead. They started by walking and handing the baton over correctly. A week later, their changeovers were quicker, although nobody's running speed had changed.",
          "Why did their changeovers improve?",
          ["They practised passing the baton together.", "The fastest runner ran even faster.", "They used a lighter baton in the race.", "The teacher changed the order of the race."],
          "They practised passing the baton together.", "队员们先慢走练正确交接，再提高速度；最后一句明确没有人的跑步速度发生变化。",
        ],
      },
    }),
  ];

  register("9A", units, [
    { label: "人教社新版九年级上册单元目录与语音资源", url: "https://www.pep.com.cn/zslth/yyptzy/czyy/9s/" },
    { label: "人教社义务教育英语七至九年级新教材介绍", url: "https://www.pep.com.cn/xw/zt/hd/12/xjcjs/cz/202510/t20251024_2004130.html" },
    { label: "九上分单元考点参考", url: "https://zy.21cnjy.com/27149487" },
    { label: "公开黑体词汇整理（抽选词汇参考，例句自编）", url: "https://1901151458-prog.github.io/english-materials/assets/pdf/vocab-6books-2026.pdf#page=63" },
  ]);
})();
