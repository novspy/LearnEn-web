(() => {
  "use strict";

  const { makeUnit, register } = window.primaryPractice;
  const units = [
    makeUnit({
      id: "g1b-u1", title: "Nice boys and girls", zh: "有礼貌的孩子",
      topic: "在教室里道谢、道歉，礼貌称呼别人", color: "mint",
      words: [
        ["thank", "感谢（动词）", "I thank Ben for his help.", "我感谢本的帮助。"],
        ["Mr", "先生（姓名前的缩写）", "Mr Li has a little dog.", "李先生有一只小狗。", "先生（姓名前的缩写）",["Mr."]],
        ["sorry", "抱歉的", "I am sorry about the mess.", "把东西弄乱了，我很抱歉。"],
        ["Miss", "小姐；女士（用于女老师姓氏前）", "Miss Xu is my teacher.", "徐老师是我的老师。"],
        ["please", "请", "Please take a seat.", "请坐。"],
        ["thanks", "谢谢（一个词，以 s 结尾）", "Thanks for the pencil.", "谢谢你给我铅笔。"],
        ["welcome", "受欢迎的", "You are welcome here.", "这里欢迎你。"],
        ["boy", "男孩", "The boy helps his friend.", "这个男孩帮助他的朋友。"],
        ["girl", "女孩", "The girl says hello.", "那个女孩打招呼。"],
        ["nice", "友好的；亲切的（n 开头）", "You are nice to me.", "你对我很友好。"]
      ],
      patterns: [
        ["Thank you for the book.", "谢谢你给我这本书。", "Thank you 可以向别人道谢。"],
        ["I am sorry.", "我很抱歉。", "做错事时可以用 sorry 道歉。"],
        ["You are welcome.", "不客气。", "别人说 Thank you 后可以这样回应。"]
      ],
      tasks: {
        forms: [
          ["Thank you 中表示“你”的单词是哪个？", "you", "you 指谈话的对方。"],
          ["补全道歉用语：s o __ r y。", "r", "sorry 中间有两个 r。"],
          ["先生的常用两字母缩写是什么？", "Mr", "在人名的前面用 Mr。"]
        ],
        grammar: [
          ["不小心踩到别人的脚，应当说什么？",["I'm sorry.", "Good morning.", "You're welcome."],"I'm sorry.", "道歉时说 I'm sorry."],
          ["同学把捡到的铅笔还给你，你会说什么？",["Thank you.", "Goodbye.", "I'm sorry."],"Thank you.", "收到帮助时说 Thank you."],
          ["“不客气”是 You ___ welcome.",["are", "am", "is"],"are", "you 与 are 搭配。"]
        ],
        listening: ["Oh, I dropped your book. I'm sorry, May.", "说话人为什么道歉？",["把对方的书弄掉了", "迟到了", "忘了名字"],"把对方的书弄掉了", "dropped your book 表示把你的书弄掉了。"],
        reading: ["May has no pencil. Ben gives her one. May smiles and says thank you.", "是谁帮助了 May？",["Ben", "May", "Miss Li"],"Ben", "Ben gives her one. 意思是 Ben 给了她一支铅笔。"],
      },
    }),
    makeUnit({
      id: "g1b-u2", title: "Wash, brush, clean!", zh: "洗一洗，刷一刷",
      topic: "从刷牙、洗手和洗脸的步骤练习卫生习惯", color: "blue",
      words: [
        ["wash", "洗；清洗", "I wash my face at home.", "我在家洗脸。"],
        ["hand", "手（单数）", "My right hand is clean.", "我的右手很干净。"],
        ["face", "脸", "Water runs down my face.", "水顺着我的脸流下来。"],
        ["brush", "刷；刷净", "I brush my teeth at night.", "我在晚上刷牙。"],
        ["tooth", "牙齿（单数）", "My new tooth is small.", "我新长的那颗牙齿很小。"],
        ["teeth", "牙齿（复数）", "My teeth are clean.", "我的牙齿很干净。"],
        ["clean", "干净的", "My hands are clean now.", "我的手现在干净了。"],
        ["soap", "肥皂", "I wash my hands with soap.", "我用肥皂洗手。"],
        ["towel", "毛巾", "Here is your towel.", "这是你的毛巾。"],
        ["hair", "头发", "I brush my hair.", "我梳理头发。"]
      ],
      patterns: [
        ["Wash your hands.", "洗洗你的手。", "通常两只手一起洗，hand 用复数 hands。"],
        ["I brush my teeth.", "我刷牙。", "tooth 的复数是 teeth。"],
        ["My face is clean.", "我的脸很干净。", "说一张脸，用 is clean。"]
      ],
      tasks: {
        forms: [
          ["一颗牙是 tooth，多颗牙的英文是什么？", "teeth", "tooth 的复数变为 teeth。"],
          ["一只手是 hand，两只手用哪个复数词？", "hands", "hand 后面加 s。"],
          ["脸 face 的首字母是什么？", "f", "face 以 f 开头。"]
        ],
        grammar: [
          ["我洗我自己的脸：I wash ___ face.",["my", "your", "his"],"my", "主语 I 表示自己时用 my。"],
          ["每天刷牙：I brush my ___.",["teeth", "toothbrush", "soap"],"teeth", "一口牙用复数 teeth。"],
          ["My hands ___ clean.",["are", "am", "is"],"are", "主语 hands 是复数，用 are。"]
        ],
        listening: ["My hands are clean. Now I brush my teeth.", "手洗好后，小朋友做什么？",["刷牙", "洗脸", "梳头"],"刷牙", "brush my teeth 意为刷牙。"],
        reading: ["Lin has soap and a blue towel. She washes her hands. Then she dries them with her towel.", "兰兰用什么擦干手？",["毛巾", "肥皂", "牙刷"],"毛巾", "dries them with her towel 表示用毛巾擦干手。"],
      },
    }),
    makeUnit({
      id: "g1b-u3", title: "Eat well", zh: "健康饮食",
      topic: "说出主食、蔬菜与水果，表达自己的饮食喜好", color: "orange",
      words: [
        ["noodle", "一根面条（单数）", "One long noodle is on my spoon.", "我的勺子上有一根长面条。"],
        ["noodles", "面条（复数）", "I like noodles with eggs.", "我喜欢鸡蛋面。"],
        ["tomato", "西红柿", "A tomato is in the bowl.", "碗里有一个西红柿。"],
        ["rice", "米饭；大米", "I eat rice for lunch.", "我午饭吃米饭。"],
        ["carrot", "胡萝卜", "This carrot is long.", "这根胡萝卜很长。"],
        ["apple", "苹果", "I share an apple with Mum.", "我和妈妈分吃一个苹果。"],
        ["banana", "香蕉", "The banana is yellow.", "这根香蕉是黄色的。"],
        ["milk", "牛奶", "I drink milk in the morning.", "我早上喝牛奶。"],
        ["egg", "鸡蛋", "I have an egg for lunch.", "我午饭吃一个鸡蛋。"],
        ["eat", "吃", "We eat at the table.", "我们在桌边吃东西。"]
      ],
      patterns: [
        ["I like apples.", "我喜欢苹果。", "表示喜欢某种可数食物时，可以用复数。"],
        ["I have some rice.", "我有一些米饭。", "rice 前面可以用 some。"],
        ["Do you like carrots?", "你喜欢胡萝卜吗？", "用 Do you like 询问喜好。"]
      ],
      tasks: {
        forms: [
          ["apple 里连续出现两次的字母是什么？", "p", "apple 中间是 pp。"],
          ["写出 carrot 的复数。", "carrots", "carrot 后面加 s。"],
          ["写出一根面条 noodle 的复数。", "noodles", "noodle 的复数在末尾加 s。"]
        ],
        grammar: [
          ["一个苹果要说 ___ apple.",["an", "a", "two"],"an", "apple 以元音音素开头，单数前用 an。"],
          ["你想知道同桌喜不喜欢香蕉，应该怎样问？",["Do you like bananas?", "Are you a banana?", "Is it a carrot?"],"Do you like bananas?", "Do you like ...? 询问喜好。"],
          ["想吃些米饭：I want some ___.",["rice", "a rice", "rices"],"rice", "rice 是不可数名词，此处用原形。"]
        ],
        listening: ["For lunch I have rice and carrots. I eat a banana after lunch.", "小朋友午饭后吃了哪种水果？",["香蕉", "苹果", "西红柿"],"香蕉", "after lunch 后提到 a banana。"],
        reading: ["Dan likes apples. May likes bananas. They both eat rice for lunch.", "两个人午餐都吃了什么？",["米饭", "苹果", "香蕉"],"米饭", "both eat rice 表示两人都吃米饭。"],
      },
    }),
    makeUnit({
      id: "g1b-u4", title: "My pet", zh: "我的宠物",
      topic: "认读小动物，介绍自己养的宠物", color: "purple",
      words: [
        ["dog", "狗", "Our dog runs to Dad.", "我家的狗跑向爸爸。"],
        ["bird", "鸟", "A bird sits in the tree.", "一只鸟停在树上。"],
        ["fish", "鱼", "My fish swims in the tank.", "我的鱼在鱼缸里游来游去。"],
        ["rabbit", "兔子", "My rabbit has long ears.", "我的兔子有长耳朵。"],
        ["cat", "猫", "The cat sleeps by my bed.", "猫睡在我的床边。"],
        ["pet", "宠物", "My pet is a bird.", "我的宠物是一只鸟。"],
        ["tail", "尾巴", "The dog has a short tail.", "这只狗有一条短尾巴。"],
        ["ear", "耳朵（单数）", "One ear is black.", "一只耳朵是黑色的。"],
        ["soft", "柔软的", "My cat is soft.", "我的猫摸起来软软的。"],
        ["white", "白色的", "We have a white rabbit.", "我们有一只白兔。"]
      ],
      patterns: [
        ["I have a pet fish.", "我有一条宠物鱼。", "I have 可以介绍自己养的动物。"],
        ["My cat is white.", "我的猫是白色的。", "is 后面用颜色说明外形。"],
        ["Is it a rabbit?", "它是兔子吗？", "猜一种动物时可以用 Is it a ...?"]
      ],
      tasks: {
        forms: [
          ["猫 cat 的首字母是什么？", "c", "cat 以 c 开头。"],
          ["狗 dog 的最后一个字母是什么？", "g", "dog 以 g 结尾。"],
          ["补全兔子的单词：r a b __ i t。", "b", "rabbit 中间有两个 b。"]
        ],
        grammar: [
          ["I have ___ pet bird.",["a", "an", "are"],"a", "pet 以辅音音素开头，此处用 a。"],
          ["用来指一条鱼：___ is small.",["It", "I", "We"],"It", "it 可以指一只动物。"],
          ["猜对动物时回答 Is it a cat? 应说什么？",["Yes, it is.", "Yes, I do.", "Yes, we can."],"Yes, it is.", "Is it ...? 的肯定回答是 Yes, it is."]
        ],
        listening: ["My pet has long ears. It is a white rabbit.", "小朋友养的是什么？",["兔子", "猫", "鱼"],"兔子", "录音说 It is a white rabbit."],
        reading: ["Ben has a dog. Dan has a fish. The fish is little and red.", "谁养了一条小红鱼？",["Dan", "Ben", "May"],"Dan", "Dan has a fish. 后面说明鱼又小又红。"],
      },
    }),
    makeUnit({
      id: "g1b-u5", title: "Everyone is special!", zh: "每个人都很特别",
      topic: "用大小和动作描述不同动物的本领", color: "mint",
      words: [
        ["big", "大的", "The dog has a big ball.", "狗有一个大球。"],
        ["small", "小的（s 开头）", "The bird is small.", "这只鸟很小。"],
        ["swim", "游泳", "My fish can swim.", "我的鱼会游泳。"],
        ["fly", "飞", "The little bird can fly.", "那只小鸟会飞。"],
        ["run", "跑；跑步", "We run in the park.", "我们在公园里跑步。"],
        ["jump", "跳", "My rabbit can jump.", "我的兔子会跳。"],
        ["fast", "快；快速地", "The dog runs fast.", "那条狗跑得很快。"],
        ["slow", "慢的", "The small turtle is slow.", "那只小乌龟很慢。"],
        ["wing", "翅膀（单数）", "One wing is white.", "一只翅膀是白色的。"],
        ["can", "能；会", "I can run with Ben.", "我能和本一起跑。"]
      ],
      patterns: [
        ["The bird can fly.", "鸟会飞。", "can 后面直接接动作词。"],
        ["My rabbit is small.", "我的兔子很小。", "small 和 big 是一对反义词。"],
        ["Can your dog swim?", "你的狗会游泳吗？", "把 Can 放到句首就可以提问。"]
      ],
      tasks: {
        forms: [
          ["swim 的第一个字母是什么？", "s", "swim 以 s 开头。"],
          ["补全 small：s m a __ l。", "l", "small 末尾有两个 l。"],
          ["把 r、u、n 拼成表示“跑”的单词。", "run", "run 的中间是 u。"]
        ],
        grammar: [
          ["My rabbit can ___.",["jump", "jumps", "jumping"],"jump", "can 后接动词原形。"],
          ["选出和 big 意思相反的词。",["small", "fast", "slow"],"small", "big 大，small 小。"],
          ["问小鸟会不会飞，应说哪一句？",["Can the bird fly?", "Is the bird big?", "Do you like birds?"],"Can the bird fly?", "Can ... fly? 询问飞的能力。"]
        ],
        listening: ["I have a small bird. It can fly, but it cannot swim.", "这只小鸟会做什么？",["飞", "游泳", "踢球"],"飞", "can fly 表示会飞。"],
        reading: ["Dot is a big dog. Pip is a small rabbit. They both can run.", "哪只动物个头小？",["Pip", "Dot", "两只都大"],"Pip", "Pip is a small rabbit. 说明 Pip 很小。"],
      },
    }),
    makeUnit({
      id: "g1b-revision", title: "We are great!", zh: "复习 · 我们真棒！",
      topic: "在班级展示中综合运用卫生、饮食、礼貌和动物表达", color: "blue",
      words: [
        ["share", "分享", "We share our apples.", "我们分享苹果。"],
        ["thank you", "谢谢你（两个词）", "Thank you for the carrot.", "谢谢你给我胡萝卜。"],
        ["wash", "洗；清洗", "Wash your hands before lunch.", "午饭前要洗手。"],
        ["teeth", "牙齿（复数）", "We brush our teeth at night.", "我们晚上刷牙。"],
        ["rice", "米饭", "Ben has rice for lunch.", "本午饭吃米饭。"],
        ["banana", "香蕉", "My sister eats a banana.", "我妹妹吃一根香蕉。"],
        ["rabbit", "兔子", "May draws a white rabbit.", "梅画了一只白兔。"],
        ["swim", "游泳", "Look at the fish swim.", "看鱼游泳。"],
        ["fly", "飞", "The red bird can fly.", "这只红色的小鸟会飞。"],
        ["great", "很棒的", "That is a great picture!", "那幅画真棒！"]
      ],
      patterns: [
        ["I share my banana.", "我分给别人吃我的香蕉。", "share 后面接分享的东西。"],
        ["My fish can swim.", "我的鱼会游泳。", "can 后接动作词的原形。"],
        ["Thank you for the picture.", "谢谢你给我这幅画。", "for 后面说明感谢的原因。"]
      ],
      tasks: {
        forms: [
          ["tooth 的复数是什么？", "teeth", "一颗用 tooth，多颗用 teeth。"],
          ["把 f、l、y 拼成小鸟的本领。", "fly", "fly 意思是飞。"],
          ["补全“谢谢你”：Thank ___.", "you", "thank you 表示“谢谢你”。"]
        ],
        grammar: [
          ["饭前先洗手：Wash your ___.",["hands", "rice", "cat"],"hands", "洗手用 wash your hands。"],
          ["My bird ___ fly.",["can", "is", "am"],"can", "表达会飞，用 can fly。"],
          ["收到了同学的画，该说什么？",["Thank you!", "I'm sorry!", "Goodbye!"],"Thank you!", "得到礼物时可以说 Thank you."]
        ],
        listening: ["I wash my hands. Then I share a banana with May.", "小朋友和 May 分享了什么？",["香蕉", "面条", "苹果"],"香蕉", "share a banana 是分享一根香蕉。"],
        reading: ["May draws a fish. Ben draws a bird. The teacher puts the bird on the wall.", "老师把谁的画贴在墙上？",["Ben 的", "May 的", "两个人的"],"Ben 的", "Ben 画的是鸟，贴上墙的正是这张鸟的画。"],
      },
    }),
  ];
  register("1B", units, [
    { label: "人教社 · 英语（PEP）新教材简介", url: "https://www.pep.com.cn/xw/zt/hd/12/xjcjs/xx/202409/t20240920_1995564.html" },
    { label: "本册分单元词汇参考", url: "https://yyld.51jiaoxi.com/yixia/rjbp_danci.html" },
  ]);
})();
