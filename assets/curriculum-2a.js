(() => {
  "use strict";

  const { makeUnit, register } = window.primaryPractice;
  const units = [
    makeUnit({
      id: "g2a-u1", title: "Fun numbers and letters", zh: "有趣的数字和字母",
      topic: "数一到十，听辨数字，按顺序认读字母", color: "mint",
      words: [
        ["one", "一", "One red pen is on my desk.", "我的桌上有一支红笔。"],
        ["two", "二", "I draw two cats.", "我画了两只猫。"],
        ["three", "三", "We see three birds.", "我们看见三只鸟。"],
        ["four", "四", "The box has four sides.", "这个盒子有四个侧面。"],
        ["five", "五", "Show me five fingers.", "给我看看五根手指。"],
        ["six", "六", "Ben is six.", "本六岁。"],
        ["seven", "七", "I count seven eggs.", "我数出了七个鸡蛋。"],
        ["eight", "八", "Eight balls are in the bag.", "包里有八个球。"],
        ["nine", "九", "I see nine little fish.", "我看见九条小鱼。"],
        ["ten", "十", "Ten children sing together.", "十个孩子一起唱歌。"],
        ["number", "数字", "Seven is my lucky number.", "七是我的幸运数字。"],
        ["letter", "字母", "B is the first letter in Ben.", "B 是 Ben 的第一个字母。"]
      ],
      patterns: [
        ["I see six balls.", "我看见六个球。", "数量大于一时，ball 变成 balls。"],
        ["How many pens are there?", "有多少支钢笔？", "How many 后面用可数名词的复数。"],
        ["Count to ten with me.", "和我一起数到十。", "count to 后接要数到的数字。"]
      ],
      tasks: {
        forms: [
          ["按字母顺序补上空缺：A、___、C。", "B", "A 后面是 B，再后面是 C。"],
          ["写出 six 和 eight 中间的英文数词。", "seven", "六、七、八依次是 six、seven、eight。"],
          ["补全数字三：t h __ e e。", "r", "three 的拼写是 t-h-r-e-e。"]
        ],
        grammar: [
          ["一支钢笔是 one pen，两支钢笔是 ___.",["two pens", "two pen", "pen two"],"two pens", "two 后面的可数名词要用复数。"],
          ["nine 的后面是哪一个数？",["ten", "eight", "five"],"ten", "依次数 nine、ten。"],
          ["选择合适的问句来询问铅笔数量。",["How many pencils?", "What colour is it?", "How are you?"],"How many pencils?", "how many 用来问数量。"]
        ],
        listening: ["I have four pens and six books. My friend has two pencils.", "说话人有几本书？",["六本", "四本", "两本"],"六本", "six books 是六本书。"],
        reading: ["Ben draws three stars. May draws two stars. Lin draws five stars.", "谁画了五颗星？",["Lin", "May", "Ben"],"Lin", "Lin draws five stars. 给出了答案。"],
      },
    }),
    makeUnit({
      id: "g2a-u2", title: "A great picture", zh: "一幅漂亮的画",
      topic: "说出颜色，描述图上的景物和画画用具", color: "blue",
      words: [
        ["red", "红色", "I draw a red sun.", "我画了一个红红的太阳。"],
        ["green", "绿色", "I use green for the tree.", "我用绿色画这棵树。"],
        ["blue", "蓝色", "The little boat is blue.", "这条小船是蓝色的。"],
        ["yellow", "黄色", "I have a yellow crayon.", "我有一支黄色蜡笔。"],
        ["orange", "橙色", "The fish in my picture is orange.", "我画里的鱼是橙色的。"],
        ["brown", "棕色", "The little dog is brown.", "这只小狗是棕色的。"],
        ["picture", "图画；图片", "This picture is for you.", "这幅画送给你。"],
        ["colour", "颜色；给……涂色", "Colour the boat blue.", "给小船涂上蓝色。", "颜色；给……涂色",["color"]],
        ["draw", "画；绘画", "Draw a red apple.", "画一个红苹果。"],
        ["crayon", "蜡笔", "My crayon is short.", "我的蜡笔很短。"]
      ],
      patterns: [
        ["My boat is blue.", "我的小船是蓝色的。", "颜色词可以放在 is 后面。"],
        ["What colour is the sun?", "太阳是什么颜色的？", "What colour 询问颜色。"],
        ["Colour the tree green.", "给树涂上绿色。", "Colour 后接物品，再接颜色。"]
      ],
      tasks: {
        forms: [
          ["红色 red 的中间字母是什么？", "e", "red 中间是 e。"],
          ["补全绿色：g r __ e n。", "e", "green 中有 ee。"],
          ["用 b、l、u、e 拼出蓝色。", "blue", "blue 的拼写是 b-l-u-e。"]
        ],
        grammar: [
          ["问“是什么颜色”，使用哪个短语？",["What colour", "How many", "How old"],"What colour", "colour 指颜色。"],
          ["描述一条蓝色的船：It is a ___ boat.",["blue", "boat", "blues"],"blue", "颜色词 blue 放在 boat 前面。"],
          ["黄色的蜡笔是 a ___ crayon.",["yellow", "green", "red"],"yellow", "yellow 表示黄色。"]
        ],
        listening: ["Draw a yellow sun. Colour the boat orange. Leave the tree green.", "小船要涂什么颜色？",["橙色", "黄色", "绿色"],"橙色", "Colour the boat orange. 指定了船的颜色。"],
        reading: ["May draws a brown cat and a red ball. Ben draws a blue boat.", "谁画了棕色的猫？",["May", "Ben", "两人都画了"],"May", "May draws a brown cat. 说明是 May 画的。"],
      },
    }),
    makeUnit({
      id: "g2a-u3", title: "Helpful hands", zh: "能干的小帮手",
      topic: "介绍会做的家务，在家和同学分工合作", color: "orange",
      words: [
        ["clean", "打扫；干净的", "We clean the room after lunch.", "我们午饭后打扫房间。"],
        ["floor", "地板", "The floor is wet.", "地板是湿的。"],
        ["table", "桌子", "I put the bowls on the table.", "我把碗放在桌上。"],
        ["feed", "喂养", "I feed the fish every day.", "我每天喂鱼。"],
        ["help", "帮助", "Let me help you.", "让我来帮你。"],
        ["sweep", "扫；扫除", "I sweep the kitchen floor.", "我扫厨房的地。"],
        ["wipe", "擦；擦拭", "Please wipe the table.", "请把桌子擦一擦。"],
        ["room", "房间", "Our room is clean now.", "我们的房间现在很干净。"],
        ["bowl", "碗", "This bowl is for the cat.", "这个碗给猫用。"],
        ["home", "家", "I help Mum at home.", "我在家帮妈妈。"]
      ],
      patterns: [
        ["I can feed the cat.", "我会喂猫。", "can 后用 feed，表示会喂。"],
        ["Let me clean the table.", "让我来擦桌子。", "Let me 后接想做的事情。"],
        ["Can you sweep the floor?", "你会扫地吗？", "Can you 用于询问对方是否会做某事。"]
      ],
      tasks: {
        forms: [
          ["feed 中连续重复的字母是什么？", "e", "feed 中间是 ee。"],
          ["用 h、e、l、p 拼出“帮助”。", "help", "help 是帮助。"],
          ["补全地板：f l o __ r。", "o", "floor 中间有 oo。"]
        ],
        grammar: [
          ["I can ___ the floor.",["sweep", "sweeps", "sweeping"],"sweep", "can 后接动词原形。"],
          ["想帮同学，可以说 Let ___ help.",["me", "I", "my"],"me", "let 后面用 me。"],
          ["想让猫吃上东西，该做哪件事？",["Feed the cat.", "Wipe the table.", "Sweep the floor."],"Feed the cat.", "feed 表示喂养。"]
        ],
        listening: ["I sweep the floor. Dad feeds the cat. Mum wipes the table.", "谁喂猫？",["爸爸", "妈妈", "说话人"],"爸爸", "Dad feeds the cat. 表示爸爸喂猫。"],
        reading: ["Our table is dirty. Lin wipes it. Bo puts two bowls on the clean table.", "Bo 在桌上放了什么？",["两个碗", "两本书", "一块毛巾"],"两个碗", "two bowls 表示两个碗。"],
      },
    }),
    makeUnit({
      id: "g2a-u4", title: "I'm happy!", zh: "我很开心！",
      topic: "辨认情绪和身体感受，回应朋友的需要", color: "purple",
      words: [
        ["happy", "高兴的", "I am happy to see my friend.", "见到朋友我很高兴。"],
        ["sad", "难过的", "Bo is sad about his toy.", "波波因为他的玩具而难过。"],
        ["angry", "生气的", "I feel angry when you push me.", "你推我时，我觉得生气。"],
        ["hungry", "饿的", "I am hungry after class.", "我下课后饿了。"],
        ["tired", "疲倦的", "My legs are tired after the run.", "跑完后我的腿累了。"],
        ["thirsty", "口渴的", "I feel thirsty after the game.", "比赛后我感到口渴。"],
        ["feel", "感到；感觉", "I feel happy today.", "我今天感到很开心。"],
        ["smile", "微笑", "I smile at the baby.", "我朝宝宝微笑。"],
        ["rest", "休息", "Let's rest under the tree.", "我们在树下歇会儿吧。"],
        ["drink", "喝", "I drink some water.", "我喝一些水。"]
      ],
      patterns: [
        ["I feel happy today.", "我今天很开心。", "feel 后面可以接表示感受的词。"],
        ["Are you hungry?", "你饿了吗？", "Are you 放在感受词前询问对方状态。"],
        ["He is tired now.", "他现在累了。", "he 搭配 is。"]
      ],
      tasks: {
        forms: [
          ["补全 happy：h a p __ y。", "p", "happy 含有 pp。"],
          ["用 s、a、d 拼出“难过的”。", "sad", "sad 意为难过。"],
          ["tired 的最后一个字母是什么？", "d", "tired 以 d 结尾。"]
        ],
        grammar: [
          ["我饿了想吃东西，该说什么？",["I am hungry.", "I am angry.", "I am tired."],"I am hungry.", "hungry 表示肚子饿。"],
          ["She ___ sad today.",["is", "am", "are"],"is", "she 作主语时用 is。"],
          ["朋友说 I am thirsty. 给他什么合适？",["Some water.", "A pencil.", "A toy car."],"Some water.", "thirsty 指口渴，水可以解渴。"]
        ],
        listening: ["I played for a long time. I am tired now. I want to sit down.", "说话人感觉怎样？",["累了", "生气了", "饿了"],"累了", "I am tired now. 就是现在累了。"],
        reading: ["May is sad. Her ball is lost. Ben finds it. Now May smiles.", "May 最后为什么笑了？",["球找到了", "吃饱了", "跑赢了"],"球找到了", "Ben finds it. 说明 Ben 找到了她的球。"],
      },
    }),
    makeUnit({
      id: "g2a-u5", title: "Work time", zh: "动手制作玩具",
      topic: "在手工活动中说出玩具，讨论想做什么", color: "mint",
      words: [
        ["toy", "玩具", "My toy is in the box.", "我的玩具在盒子里。"],
        ["car", "小汽车", "I make a red car.", "我做了一辆红色的小汽车。"],
        ["doll", "玩偶；洋娃娃", "The doll wears a cap.", "玩偶戴着一顶帽子。"],
        ["ball", "球", "Our ball is round.", "我们的球是圆的。"],
        ["boat", "小船", "My paper boat is blue.", "我的纸船是蓝色的。"],
        ["make", "做；制作", "We make a doll together.", "我们一起做玩偶。"],
        ["paper", "纸", "I need some paper.", "我需要一些纸。"],
        ["box", "盒子", "This box is my toy house.", "这个盒子是我的玩具屋。"],
        ["wheel", "轮子", "My toy car has a red wheel.", "我的玩具车有一个红色的轮子。"],
        ["kite", "风筝", "Let's make a kite for Lin.", "我们给兰兰做个风筝吧。"]
      ],
      patterns: [
        ["Let's make a boat.", "我们做一条船吧。", "Let's 后面接动作词原形。"],
        ["I have a toy car.", "我有一辆玩具车。", "toy car 是玩具汽车。"],
        ["My doll has a hat.", "我的玩偶有一顶帽子。", "主语是一个玩偶，用 has。"]
      ],
      tasks: {
        forms: [
          ["写出 toy 的复数。", "toys", "toy 的末尾直接加 s。"],
          ["补全玩偶：d o __ l。", "l", "doll 中有两个 l。"],
          ["写出 ball 的首字母。", "b", "ball 的第一个字母是 b。"]
        ],
        grammar: [
          ["Let's ___ a toy car.",["make", "makes", "making"],"make", "Let's 后接 make。"],
          ["玩具车有四个轮子：It has four ___.",["wheels", "wheel", "a wheel"],"wheels", "four 后用可数名词复数 wheels。"],
          ["想做一条能浮在水上的小船，应说什么？",["Let's make a boat.", "Let's make a ball.", "Let's draw a car."],"Let's make a boat.", "boat 是小船。"]
        ],
        listening: ["I have a paper boat. My sister makes a red doll. My brother makes a little car.", "妹妹做了什么？",["一个玩偶", "一条船", "一辆车"],"一个玩偶", "my sister makes a red doll 表示妹妹做了红色玩偶。"],
        reading: ["Bo makes a car from a box. May makes a boat from paper. They put the toys on a table.", "谁用盒子做了玩具？",["Bo", "May", "两人都用了盒子"],"Bo", "Bo makes a car from a box. 说明 Bo 用了盒子。"],
      },
    }),
    makeUnit({
      id: "g2a-revision", title: "Happy time!", zh: "复习 · 开心时光",
      topic: "在班级游戏和手工活动中综合练习颜色、数量、情绪与合作", color: "blue",
      words: [
        ["game", "游戏", "We play a number game.", "我们做一个数字游戏。"],
        ["count", "数数；点数", "Count the blue balls.", "数一数蓝色的球。"],
        ["green", "绿色", "My toy boat is green.", "我的玩具船是绿色的。"],
        ["five", "五", "We have five small cars.", "我们有五辆小汽车。"],
        ["table", "桌子", "Put the toys on this table.", "把玩具放在这张桌子上。"],
        ["help", "帮助", "I help my friend count.", "我帮朋友数数。"],
        ["happy", "开心的", "We feel happy together.", "我们在一起感到很开心。"],
        ["ball", "球", "The ball goes under the chair.", "球滚到椅子下面了。"],
        ["boat", "小船", "I can make a boat for you.", "我可以给你做一条小船。"],
        ["doll", "玩偶", "May has a yellow doll.", "梅有一个黄色的玩偶。"]
      ],
      patterns: [
        ["Count the toys with me.", "和我一起数玩具。", "count 后面接要数的东西。"],
        ["The boat is green.", "这条船是绿色的。", "介绍一种颜色时可以用 is 加颜色词。"],
        ["We are happy together.", "我们在一起很开心。", "we 用 are，together 表示一起。"]
      ],
      tasks: {
        forms: [
          ["把 d、o、l、l 拼成一种玩具的名字。", "doll", "doll 是玩偶。"],
          ["一艘船是 one boat，两艘船是 two ___。", "boats", "boat 的复数要加 s。"],
          ["按字母顺序填空：G、H、___、J。", "I", "H 后面是 I。"]
        ],
        grammar: [
          ["We ___ happy.",["are", "am", "is"],"are", "we 搭配 are。"],
          ["数玩具时，four 后面是哪个数？",["five", "three", "nine"],"five", "four 之后是 five。"],
          ["擦手工桌：Clean the ___.",["table", "boat", "ball"],"table", "table 是桌子。"]
        ],
        listening: ["Draw two green balls and one red boat. Put your picture on the table.", "要画几个绿色的球？",["两个", "一个", "三个"],"两个", "two green balls 是两个绿色的球。"],
        reading: ["Dan is tired. Lin helps him put the toys in a box. Dan smiles and says thanks.", "谁帮忙收了玩具？",["Lin", "Dan", "Ben"],"Lin", "Lin helps him ... 说明伸手帮忙的是 Lin。"],
      },
    }),
  ];
  register("2A", units, [
    { label: "人教社 · 英语（PEP）新教材简介", url: "https://www.pep.com.cn/xw/zt/hd/12/xjcjs/xx/202409/t20240920_1995564.html" },
    { label: "本册分单元词汇参考", url: "https://yyld.51jiaoxi.com/ershang/rjbp_danci.html" },
  ]);
})();
