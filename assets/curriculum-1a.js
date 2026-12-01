(() => {
  "use strict";

  const { makeUnit, register } = window.primaryPractice;
  const units = [
    makeUnit({
      id: "g1a-u1", title: "Hello!", zh: "你好！",
      topic: "在校门口问好、介绍名字并道别", color: "mint",
      words: [
        ["hello", "你好（五个字母）", "Hello, I am Nan.", "你好，我是楠楠。"],
        ["hi", "嗨（两个字母）", "Hi, Ben!", "嗨，本！"],
        ["bye", "再见（三个字母）", "Bye, Dad!", "再见，爸爸！"],
        ["name", "名字", "My name is Lan.", "我叫兰兰。"],
        ["my", "我的", "This is my name.", "这是我的名字。"],
        ["I", "我", "I am Bo.", "我是波波。"],
        ["you", "你；你们", "You are my friend.", "你是我的朋友。"],
        ["morning", "早晨", "It is morning.", "现在是早晨。"],
        ["friend", "朋友", "This is my friend.", "这是我的朋友。"],
        ["goodbye", "再见（完整单词）", "Goodbye, Miss Li!", "李老师，再见！"]
      ],
      patterns: [
        ["My name is Ben.", "我叫本。", "My name is 后面可以接自己的名字。"],
        ["I am Lan.", "我是兰兰。", "介绍自己时用 I am 加名字。"],
        ["Good morning, Ben!", "早上好，本！", "早上见面用 Good morning 问好。"]
      ],
      tasks: {
        forms: [
          ["写出 hello 中重复出现的字母。", "l", "hello 中间有两个 l。"],
          ["把 hi 的字母顺序补完整：h __。", "i", "hi 由 h 和 i 组成。"],
          ["写出“再见”bye 的最后一个字母。", "e", "bye 的拼写是 b-y-e。"]
        ],
        grammar: [
          ["介绍自己：I ___ Bo.",["am", "is", "are"],"am", "I 和 am 搭配。"],
          ["走出校门时和朋友道别，说什么？",["Bye!", "Hello!", "Good morning!"],"Bye!", "Bye 是道别用语。"],
          ["选词补全：My ___ is Lin.",["name", "hi", "bye"],"name", "My name is ... 表示“我叫……”。"]
        ],
        listening: ["Hello, my name is Dan. This is Ben.", "刚才做自我介绍的小朋友叫什么？",["Dan", "Ben", "Lin"],"Dan", "my name is Dan 说的是说话人自己。"],
        reading: ["I am Lin. This is my friend May. We say hello.", "Lin 的朋友是谁？",["May", "Lin", "Dan"],"May", "my friend May 表明朋友叫 May。"],
      },
    }),
    makeUnit({
      id: "g1a-u2", title: "My first class", zh: "我的第一堂课",
      topic: "认识书本、铅笔，听懂开书、展示等课堂指令", color: "blue",
      words: [
        ["pencil", "铅笔", "My pencil is short.", "我的铅笔很短。"],
        ["book", "书", "I have a new book.", "我有一本新书。"],
        ["show", "展示", "Show me your book.", "给我看看你的书。"],
        ["open", "打开", "Open the little box.", "打开那个小盒子。"],
        ["close", "合上；关上", "Close your book.", "合上你的书。"],
        ["desk", "课桌", "The book is on my desk.", "书在我的课桌上。"],
        ["chair", "椅子", "Here is a chair for you.", "这把椅子给你。"],
        ["class", "课；班级", "It is time for class.", "到上课时间了。"],
        ["stand up", "起立", "Please stand up, Bo.", "波波，请起立。"],
        ["sit down", "坐下", "Please sit down, May.", "梅，请坐下。"]
      ],
      patterns: [
        ["Open your book.", "打开你的书。", "指令可以用动词 open 开头。"],
        ["Show me your pencil.", "给我看看你的铅笔。", "Show me 后面接想看的物品。"],
        ["Please sit down.", "请坐下。", "please 让指令听起来更礼貌。"]
      ],
      tasks: {
        forms: [
          ["写出 book 里连续出现两次的字母。", "o", "book 的中间是 oo。"],
          ["铅笔 pencil 的第一个字母是什么？", "p", "pencil 以 p 开头。"],
          ["把 o、p、e、n 拼成表示“打开”的英文。", "open", "按 o-p-e-n 排列得到 open。"]
        ],
        grammar: [
          ["请同桌打开书：___ your book.",["Open", "Stand", "Sit"],"Open", "open 表示打开。"],
          ["请老师看看我的铅笔：Look at ___ pencil.",["my", "I", "me"],"my", "修饰 pencil 用 my。"],
          ["起立之后，老师请大家坐下。老师会怎么说？",["Sit down.", "Stand up.", "Show me your book."],"Sit down.", "sit down 表示坐下。"]
        ],
        listening: ["Show me your pencil. Keep your book on the desk.", "老师要看什么？",["铅笔", "书", "课桌"],"铅笔", "Show me your pencil 是请人展示铅笔。"],
        reading: ["Bo has a desk. His book is on the desk. His pencil is in his hand.", "波波的书在哪里？",["课桌上", "手里", "椅子下"],"课桌上", "His book is on the desk. 意思是他的书在课桌上。"],
      },
    }),
    makeUnit({
      id: "g1a-u3", title: "Look, listen and learn", zh: "看、听、学",
      topic: "听懂学习动作，分辨看、听、读、说", color: "orange",
      words: [
        ["look", "看（主动看）", "Look at the red bird.", "看那只红色的小鸟。"],
        ["listen", "听；仔细听", "Listen to the little bell.", "听听小铃铛的声音。"],
        ["read", "读；阅读", "I read a book with Dad.", "我和爸爸一起读书。"],
        ["say", "说；讲（说出内容）", "Say your name, please.", "请说出你的名字。"],
        ["learn", "学习", "We learn English here.", "我们在这里学英语。"],
        ["point", "指；指向", "Point to your desk.", "指一指你的课桌。"],
        ["repeat", "重复；跟读", "Listen and repeat the word.", "先听，然后跟读这个词。"],
        ["song", "歌曲", "I know this song.", "我知道这首歌。"],
        ["sing", "唱；唱歌", "We sing a song.", "我们唱一首歌。"],
        ["word", "单词", "Read this word with me.", "和我一起读这个单词。"]
      ],
      patterns: [
        ["Look at the bird.", "看那只鸟。", "look at 后面接要看的事物。"],
        ["Listen to my song.", "听听我的歌。", "listen to 后面接要听的内容。"],
        ["Read the word with me.", "和我一起读这个词。", "with me 表示“和我一起”。"]
      ],
      tasks: {
        forms: [
          ["写出 look 的最后一个字母。", "k", "look 的拼写是 l-o-o-k。"],
          ["说 say 的中间字母是什么？", "a", "say 的中间是 a。"],
          ["把 r、e、a、d 拼成“读”的英文。", "read", "read 的中间是 ea。"]
        ],
        grammar: [
          ["看这幅画：Look ___ the picture.",["at", "to", "in"],"at", "look at 表示“看……”。"],
          ["听一听：Listen ___ the song.",["to", "on", "at"],"to", "listen to 表示“听……”。"],
          ["老师想知道你的名字，她会说什么？",["Say your name.", "Close your book.", "Sing a song."],"Say your name.", "say your name 就是说出你的名字。"]
        ],
        listening: ["Look at the bird. Now listen to my song.", "看完小鸟，接下来要做什么？",["听歌", "读书", "唱歌"],"听歌", "listen to my song 表示听我的歌。"],
        reading: ["May reads a word. Dan sings a song. Bo listens to Dan.", "谁在唱歌？",["Dan", "Bo", "May"],"Dan", "Dan sings a song. 中的 sings 指唱歌。"],
      },
    }),
    makeUnit({
      id: "g1a-u4", title: "Ready for school", zh: "准备去上学",
      topic: "整理书包，分辨上学要带的文具和水瓶", color: "purple",
      words: [
        ["bottle", "瓶子", "My bottle is full.", "我的瓶子装满了。"],
        ["pencil case", "铅笔盒；笔袋", "My pencil case is blue.", "我的笔袋是蓝色的。"],
        ["bag", "包；袋", "This bag is for my books.", "这个包用来装我的书。"],
        ["cap", "鸭舌帽；有帽舌的帽子", "I wear a red cap.", "我戴着一顶红色鸭舌帽。"],
        ["school", "学校", "I walk to school.", "我步行去学校。"],
        ["ruler", "直尺", "I put a ruler in my bag.", "我把直尺放进包里。"],
        ["eraser", "橡皮", "This eraser is small.", "这块橡皮很小。", "橡皮",["rubber"]],
        ["water", "水", "There is water in my bottle.", "我的瓶子里有水。"],
        ["ready", "准备好的", "I am ready for school.", "我准备好去上学了。"],
        ["pack", "收拾；装包", "I pack my bag with Mum.", "我和妈妈一起收拾我的包。"]
      ],
      patterns: [
        ["This is my bottle.", "这是我的瓶子。", "用 This is 介绍近处的一件东西。"],
        ["My ruler is in my bag.", "我的直尺在我的包里。", "in 表示“在……里面”。"],
        ["I am ready for school.", "我准备好去上学了。", "ready for 后面接要准备参加的事。"]
      ],
      tasks: {
        forms: [
          ["写出 bag 的中间字母。", "a", "bag 中间是 a。"],
          ["把 c、a、p 拼成“鸭舌帽”的英文。", "cap", "cap 意为鸭舌帽。"],
          ["笔袋是 pencil ___，补全第二个单词。", "case", "pencil case 是笔袋。"]
        ],
        grammar: [
          ["This ___ my pencil case.",["is", "am", "are"],"is", "介绍一个笔袋用 is。"],
          ["橡皮在包里：My eraser is ___ the bag.",["in", "on", "under"],"in", "in 表示在里面。"],
          ["出发前想喝水，应该找哪个物品？",["my water bottle", "my cap", "my ruler"],"my water bottle", "water bottle 是水瓶。"]
        ],
        listening: ["My cap is on my head. My bottle is in my bag.", "包里装的是什么？",["水瓶", "帽子", "直尺"],"水瓶", "My bottle is in my bag. 说明瓶子在包里。"],
        reading: ["Lin packs a ruler and a pencil. Her cap is on the chair. She puts it on.", "兰兰从椅子上拿起了什么？",["帽子", "铅笔", "尺子"],"帽子", "Her cap is on the chair. 提到了椅子上的帽子。"],
      },
    }),
    makeUnit({
      id: "g1a-u5", title: "People around me", zh: "我身边的人",
      topic: "向同学介绍家人，区分家人、同学与老师", color: "mint",
      words: [
        ["brother", "兄；弟", "My brother can sing.", "我哥哥会唱歌。"],
        ["dad", "爸爸（口语）", "My dad reads to me.", "爸爸读书给我听。"],
        ["mum", "妈妈（口语）", "My mum waves to me.", "妈妈向我挥手。", "妈妈（口语）",["mom"]],
        ["sister", "姐；妹", "This is my little sister.", "这是我的妹妹。"],
        ["classmate", "同班同学", "Bo is my classmate.", "波波是我的同班同学。"],
        ["teacher", "老师；教师", "Our teacher has a green bag.", "我们的老师有一个绿色的包。"],
        ["family", "家；家庭", "My family likes music.", "我家人都喜欢音乐。"],
        ["grandma", "奶奶；外婆（口语）", "I draw with Grandma.", "我和奶奶一起画画。", "奶奶；外婆（口语）",["granny"]],
        ["grandpa", "爷爷；外公（口语）", "Grandpa reads this book.", "爷爷读这本书。"],
        ["baby", "婴儿", "The baby is asleep.", "宝宝睡着了。"]
      ],
      patterns: [
        ["This is my brother.", "这是我的哥哥。", "介绍家人时可以说 This is my ...。"],
        ["She is my teacher.", "她是我的老师。", "she 指女性，后面搭配 is。"],
        ["He is my dad.", "他是我的爸爸。", "he 指男性，后面搭配 is。"]
      ],
      tasks: {
        forms: [
          ["dad 开头和结尾是同一个字母，写出它。", "d", "dad 两端都是 d。"],
          ["哥哥或弟弟的英文是 brot__er，填一个字母。", "h", "brother 中间有 th。"],
          ["写出 sister 的首字母。", "s", "sister 以 s 开头。"]
        ],
        grammar: [
          ["介绍照片里的妹妹：___ is my sister.",["She", "He", "It"],"She", "女性家人用 she 指代。"],
          ["This is ___ dad.",["my", "I", "me"],"my", "名词前的 my 表示“我的”。"],
          ["Amy 和你在同一个班。Amy is my ___.",["classmate", "dad", "brother"],"classmate", "classmate 指同班同学。"]
        ],
        listening: ["This is my sister. Her name is May. This is my teacher, Miss Li.", "May 是说话人的谁？",["姐妹", "老师", "妈妈"],"姐妹", "my sister 后介绍了名字 May。"],
        reading: ["Ben is my brother. Lin is my classmate. Our teacher is Miss Yu.", "谁是我的同班同学？",["Lin", "Ben", "Miss Yu"],"Lin", "Lin is my classmate. 说明 Lin 是同班同学。"],
      },
    }),
    makeUnit({
      id: "g1a-revision", title: "A robot show", zh: "复习 · 机器人展示",
      topic: "在机器人展示活动中复习自我介绍、课堂动作、物品和人物", color: "blue",
      words: [
        ["robot", "机器人", "My robot can wave.", "我的机器人会挥手。"],
        ["show", "展示", "Let me show you my robot.", "让我给你看看我的机器人。"],
        ["name", "名字", "Its name is Dot.", "它叫多特。"],
        ["book", "书", "The robot has a book.", "机器人有一本书。"],
        ["look", "看（主动看）", "Look at its little cap.", "看它的小帽子。"],
        ["listen", "听；仔细听", "Listen to the robot.", "听机器人说话。"],
        ["bag", "包；袋", "It can hold my bag.", "它可以拿我的包。"],
        ["teacher", "老师", "My teacher likes the robot.", "我的老师喜欢这个机器人。"],
        ["friend", "朋友", "Dot is a good friend.", "多特是个好朋友。"],
        ["cap", "鸭舌帽", "Dot has a blue cap.", "多特有一顶蓝色鸭舌帽。"]
      ],
      patterns: [
        ["My robot has a cap.", "我的机器人有一顶鸭舌帽。", "一个机器人用 has 表示“有”。"],
        ["Look at my robot.", "看看我的机器人。", "show 是展示，look at 是看。"],
        ["This is my friend Dot.", "这是我的朋友多特。", "This is 后面可以接朋友和它的名字。"]
      ],
      tasks: {
        forms: [
          ["补全 robot：r __ b o t。", "o", "robot 的第二个字母是 o。"],
          ["用 b、a、g 拼出机器人拿着的“包”。", "bag", "这三个字母组成 bag。"],
          ["名字 name 的末尾字母是什么？", "e", "name 的结尾是 e。"]
        ],
        grammar: [
          ["说自己的名字：___ name is Dot.",["My", "Me", "I"],"My", "my 修饰 name。"],
          ["请大家听机器人说话：___ to Dot.",["Listen", "Read", "Open"],"Listen", "听某人说话用 listen to。"],
          ["机器人挥手告别时会说哪句话？",["Goodbye!", "Good morning!", "Show me!"],"Goodbye!", "Goodbye 用来告别。"]
        ],
        listening: ["I am Dot. This is my book. My friend Ben has a bag.", "机器人 Dot 有什么？",["一本书", "一个包", "一把椅子"],"一本书", "Dot 说 This is my book.。"],
        reading: ["My robot is Pip. It has a cap. My sister has a robot too. Her robot is Dot.", "妹妹的机器人叫什么？",["Dot", "Pip", "Ben"],"Dot", "Her robot is Dot. 中的 her 指妹妹。"],
      },
    }),
  ];
  register("1A", units, [
    { label: "人教社 · 英语（PEP）新教材简介", url: "https://www.pep.com.cn/xw/zt/hd/12/xjcjs/xx/202409/t20240920_1995564.html" },
    { label: "本册分单元词汇参考", url: "https://yyld.51jiaoxi.com/yishang/rjbp_danci.html" },
  ]);
})();
