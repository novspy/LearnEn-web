(() => {
  "use strict";

  const { makeUnit, register } = window.primaryPractice;
  const units = [
    makeUnit({
      id: "g2b-u1", title: "Put on my coat!", zh: "穿上我的外套！",
      topic: "根据天气选择衣物，分清穿上与脱下", color: "mint",
      words: [
        ["coat", "外套", "I wear my warm coat.", "我穿着我的暖外套。"],
        ["sweater", "毛衣", "This sweater is soft.", "这件毛衣很柔软。", "毛衣",["jumper"]],
        ["T-shirt", "T恤衫", "My T-shirt has a star on it.", "我的T恤衫上有一颗星星。"],
        ["skirt", "半身裙", "Her skirt is blue.", "她的半身裙是蓝色的。"],
        ["put on", "穿上（两个单词）", "Put on your coat, Ben.", "本，穿上你的外套。"],
        ["take off", "脱下（两个单词）", "Take off your wet coat.", "脱下你的湿外套。"],
        ["warm", "暖和的", "This room is warm.", "这间屋子很暖和。"],
        ["cold", "寒冷的", "It is cold this morning.", "今天早晨很冷。"],
        ["hot", "炎热的", "The sun is out and it is hot.", "太阳出来了，天气很热。"],
        ["shirt", "衬衫", "I have a white shirt.", "我有一件白色衬衫。"]
      ],
      patterns: [
        ["Put on your sweater.", "穿上你的毛衣。", "put on 表示穿上衣物的动作。"],
        ["Take off your coat.", "脱下你的外套。", "take off 与 put on 动作相反。"],
        ["My skirt is blue.", "我的半身裙是蓝色的。", "可以用 is 加颜色介绍一件衣物。"]
      ],
      tasks: {
        forms: [
          ["补全外套的英文：c o __ t。", "a", "coat 中间是 oa。"],
          ["穿上是 put ___，补上第二个词。", "on", "put on 是穿上。"],
          ["两件半身裙中的“半身裙”用哪个复数词？", "skirts", "在 skirt 后面加 s。"]
        ],
        grammar: [
          ["天气冷了，爸爸提醒你穿上外套：___ your coat.",["Put on", "Take off", "Sit on"],"Put on", "put on 指穿上。"],
          ["My sweater ___ warm.",["is", "am", "are"],"is", "一件毛衣搭配 is。"],
          ["衣服上有衬衫领和纽扣，“衬衫”是哪个词？",["shirt", "skirt", "coat"],"shirt", "shirt 是衬衫，skirt 是半身裙。"]
        ],
        listening: ["It is cold outside. May puts on her sweater and then her coat.", "May 最后穿上了哪件衣服？",["外套", "毛衣", "T恤衫"],"外套", "then her coat 表示然后穿上外套。"],
        reading: ["Bo has a yellow T-shirt. Dan has a red sweater. Lin has a blue skirt.", "谁有一件红色毛衣？",["Dan", "Bo", "Lin"],"Dan", "Dan has a red sweater. 指明毛衣的主人。"],
      },
    }),
    makeUnit({
      id: "g2b-u2", title: "Play safely", zh: "安全地玩耍",
      topic: "听懂游乐场规则，用简短指令提醒同伴", color: "blue",
      words: [
        ["push", "推", "Do not push your friend.", "不要推你的朋友。"],
        ["jump", "跳；跳跃", "We jump on the grass.", "我们在草地上蹦跳。"],
        ["shout", "大喊；喊叫", "Please do not shout indoors.", "请不要在室内大喊。"],
        ["climb", "爬；攀登", "We climb the little hill.", "我们爬那座小山。"],
        ["walk", "走；步行", "Walk slowly on the wet floor.", "在湿滑的地板上慢慢走。"],
        ["stop", "停下", "Stop at the gate.", "在大门口停下。"],
        ["wait", "等待", "Wait for your turn.", "等轮到你。"],
        ["safe", "安全的", "The path is safe now.", "这条小路现在很安全。"],
        ["slide", "滑梯", "One child is on the slide.", "一个孩子在滑梯上。"],
        ["turn", "轮到的机会", "It is your turn now.", "现在轮到你了。"]
      ],
      patterns: [
        ["Do not push anyone.", "不要推别人。", "Do not 后接动作词，提醒别人不要做某事。"],
        ["Wait for your turn.", "等轮到你。", "your turn 表示轮到你的机会。"],
        ["Please walk slowly.", "请慢慢走。", "slowly 说明走的方式。"]
      ],
      tasks: {
        forms: [
          ["写出 jump 的最后一个字母。", "p", "jump 的末尾是 p。"],
          ["补全“推”：p u __ h。", "s", "push 末尾是 sh。"],
          ["Do not 的缩写是什么？用英文撇号。", "don't", "do not 可以缩写为 don't。"]
        ],
        grammar: [
          ["想说“不要推”，用 Don't ___.",["push", "pushes", "pushing"],"push", "Don't 后接动词原形。"],
          ["地面湿，有人想跑，你怎样提醒？",["Please walk slowly.", "Run fast!", "Jump high!"],"Please walk slowly.", "walk slowly 是慢慢走。"],
          ["排队等滑梯时，轮到同伴了，应说什么？",["It's your turn.", "I'm cold.", "Sit on the ball."],"It's your turn.", "your turn 就是轮到你。"]
        ],
        listening: ["Please wait for the girl on the slide. Do not push. You can go next.", "现在小朋友该怎么做？",["先等一等", "推前面的人", "马上往上爬"],"先等一等", "wait for the girl 提醒小朋友等待。"],
        reading: ["Ben sees water on the floor. He stops running. He walks slowly to the door.", "Ben 看见水后怎样到门口？",["慢慢走过去", "跑过去", "跳过去"],"慢慢走过去", "He walks slowly to the door. 说明他慢慢走。"],
      },
    }),
    makeUnit({
      id: "g2b-u3", title: "I can do it!", zh: "我能做到！",
      topic: "描述体育活动，问答自己和同学会做什么", color: "orange",
      words: [
        ["do sit-ups", "做仰卧起坐（动词短语）", "I can do sit-ups on the mat.", "我会在垫子上做仰卧起坐。"],
        ["bounce a ball", "拍球（以 bounce 开头）", "Ben can bounce a ball.", "本会拍球。"],
        ["jump rope", "跳绳（两个单词）", "We jump rope after class.", "我们课后跳绳。", "跳绳（两个单词）",["skip rope"]],
        ["throw", "扔；投掷", "Throw the ball to me.", "把球扔给我。"],
        ["catch", "接住", "Can you catch this ball?", "你能接住这个球吗？"],
        ["kick", "踢", "I kick the ball to Lin.", "我把球踢给兰兰。"],
        ["rope", "绳子", "This rope is long.", "这根绳子很长。"],
        ["ball", "球", "My ball is light.", "我的球很轻。"],
        ["try", "尝试", "Let me try again.", "让我再试试。"],
        ["again", "再一次", "We play the game again.", "我们把这个游戏又玩了一遍。"]
      ],
      patterns: [
        ["I can jump rope.", "我会跳绳。", "说自己会做什么用 I can 加动作词。"],
        ["Can you catch the ball?", "你能接住这个球吗？", "用 Can you 开头询问能力。"],
        ["Let me try again.", "让我再试试。", "again 指再来一次。"]
      ],
      tasks: {
        forms: [
          ["补全绳子的英文：r o __ e。", "p", "rope 的第三个字母是 p。"],
          ["“拍一个球”是 bounce ___ ball，中间填哪个词？", "a", "一个球用 a ball。"],
          ["“再试一次”是 try ___，补全缺词。", "again", "again 表示再一次。"]
        ],
        grammar: [
          ["He can ___ a ball.",["bounce", "bounces", "bouncing"],"bounce", "can 后用 bounce 原形。"],
          ["别人问 Can you jump rope? 你会，可以怎样回答？",["Yes, I can.", "Yes, I do.", "Yes, it is."],"Yes, I can.", "Can you ...? 用 Yes, I can. 作肯定回答。"],
          ["同桌抛来一个球，你想用手接住它，用哪个动词？",["catch", "kick", "draw"],"catch", "catch 是接住。"]
        ],
        listening: ["Dan can jump rope. May can do sit-ups. They both can catch a ball.", "谁会做仰卧起坐？",["May", "Dan", "录音没有提到"],"May", "May can do sit-ups. 说明是 May。"],
        reading: ["Lin can bounce a ball ten times. Ben can bounce it six times. They try again.", "谁第一次拍球的次数较多？",["Lin", "Ben", "两人一样多"],"Lin", "Lin 拍了十次，Ben 拍了六次。"],
      },
    }),
    makeUnit({
      id: "g2b-u4", title: "Let's design a park!", zh: "一起设计公园吧！",
      topic: "用简单的方位表达设计公园，说出自然景物", color: "purple",
      words: [
        ["flower", "花（单数）", "A yellow flower grows here.", "这里长着一朵黄花。"],
        ["lake", "湖", "We draw a blue lake.", "我们画了一个蓝色的湖。"],
        ["house", "房屋", "The house is next to the lake.", "房屋在湖旁边。"],
        ["tree", "树木（单数）", "I draw a tall tree.", "我画了一棵高树。"],
        ["hill", "小山", "The hill is green.", "这座小山是绿色的。"],
        ["park", "公园", "Our park has a lake.", "我们的公园有一个湖。"],
        ["grass", "草；草地", "We sit on the grass.", "我们坐在草地上。"],
        ["path", "小径；小路", "A path goes to the house.", "一条小路通向那所房子。"],
        ["bench", "长椅", "There is a bench by the tree.", "树旁有一张长椅。"],
        ["map", "地图", "This is a map of our park.", "这是我们公园的地图。"]
      ],
      patterns: [
        ["There is a little lake.", "有一个小湖。", "介绍一处景物可以用 There is a ...。"],
        ["Put the bench under the tree.", "把长椅放在树下。", "under 表示在下方。"],
        ["Let's draw a green hill.", "我们画一座绿色的小山吧。", "Let's 后面用动词原形 draw。"]
      ],
      tasks: {
        forms: [
          ["写出两棵树中的“树”的英文复数。", "trees", "tree 的复数是 trees。"],
          ["补全小山的单词：h i __ l。", "l", "hill 末尾有两个 l。"],
          ["用 m、a、p 拼出“地图”。", "map", "map 意思是地图。"]
        ],
        grammar: [
          ["There ___ a tree by the house.",["is", "are", "am"],"is", "一棵树用 There is。"],
          ["“长椅在树下”是 The bench is ___ the tree.",["under", "on", "in"],"under", "under the tree 指在树下方。"],
          ["画地图时，想画一片让鸭子游泳的水域，选哪个词？",["lake", "hill", "path"],"lake", "lake 是湖。"]
        ],
        listening: ["Draw a lake next to the house. Draw a tree on the hill.", "小山上要画什么？",["一棵树", "一个湖", "一所房子"],"一棵树", "a tree on the hill 指小山上的树。"],
        reading: ["Our park has a lake and a hill. The flowers are by the lake. A small house is on the hill.", "花在哪里？",["湖边", "小山上", "房子里"],"湖边", "by the lake 就是在湖边。"],
      },
    }),
    makeUnit({
      id: "g2b-u5", title: "Let's play together!", zh: "一起玩吧！",
      topic: "做传球游戏，理解身体部位和游戏规则", color: "mint",
      words: [
        ["pass", "传递", "Pass the ball to your friend.", "把球传给你的朋友。"],
        ["use", "使用", "Use both hands for this game.", "这个游戏要用两只手。"],
        ["head", "头", "The cap is on my head.", "帽子戴在我的头上。"],
        ["arm", "胳膊；手臂（单数）", "Lift your left arm.", "抬起你的左臂。"],
        ["leg", "腿（单数）", "Stand on one leg.", "单腿站立。"],
        ["foot", "脚（单数）", "I touch the ball with my foot.", "我用脚碰球。"],
        ["knee", "膝盖（单数）", "The ball hits my knee.", "球碰到了我的膝盖。"],
        ["team", "队；小组", "My team wears blue.", "我的队伍穿蓝色衣服。"],
        ["together", "一起", "We play together after school.", "我们放学后一起玩。"],
        ["game", "游戏", "This game is fun.", "这个游戏很好玩。"]
      ],
      patterns: [
        ["Pass the ball to me.", "把球传给我。", "pass ... to ... 说明把物品传给谁。"],
        ["Use your left hand.", "用你的左手。", "use 表示使用，left 表示左边的。"],
        ["Let's play a game together.", "我们一起玩个游戏吧。", "together 表示一起。"]
      ],
      tasks: {
        forms: [
          ["arm 的复数是什么？", "arms", "arm 后加 s 变复数。"],
          ["两条腿是 two ___。", "legs", "leg 的复数是 legs。"],
          ["补全头的单词：h e __ d。", "a", "head 中间是 ea。"]
        ],
        grammar: [
          ["把球传给 Ben：Pass the ball ___ Ben.",["to", "in", "on"],"to", "传给某人用 to。"],
          ["I have two ___.",["arms", "arm", "an arm"],"arms", "two 后面用可数名词的复数。"],
          ["踢球用身体的哪个部位？",["foot", "head", "arm"],"foot", "foot 是脚，可以用来踢球。"]
        ],
        listening: ["Pass the ball to Lin. Lin, use your hands. Ben, wait for your turn.", "谁要先接球？",["Lin", "Ben", "老师"],"Lin", "Pass the ball to Lin. 点明先传给 Lin。"],
        reading: ["May passes the ball to Bo. Bo kicks it to Dan. Dan stops the ball with his foot.", "最后用脚停住球的是谁？",["Dan", "Bo", "May"],"Dan", "Dan stops the ball with his foot. 就是 Dan 用脚停球。"],
      },
    }),
    makeUnit({
      id: "g2b-revision", title: "Summer camp", zh: "复习 · 夏令营",
      topic: "在夏令营中综合运用穿衣、安全、运动和公园景物表达", color: "blue",
      words: [
        ["camp", "营地；野营", "Our camp is by the lake.", "我们的营地在湖边。"],
        ["summer", "夏天", "We play outside in summer.", "我们夏天在户外玩耍。"],
        ["coat", "外套", "Pack your coat for camp.", "收拾好要带去营地的外套。"],
        ["wait", "等待", "Wait for me at the gate.", "在大门口等我。"],
        ["jump rope", "跳绳（两个单词）", "We jump rope in the park.", "我们在公园里跳绳。", "跳绳（两个单词）",["skip rope"]],
        ["lake", "湖", "We draw the lake on our map.", "我们把湖画在地图上。"],
        ["tree", "树", "We meet by a big tree.", "我们在一棵大树旁见面。"],
        ["pass", "传递", "I pass the red ball to Bo.", "我把红球传给波波。"],
        ["team", "队；小组", "Our team makes a map.", "我们小组绘制了一张地图。"],
        ["together", "一起", "We clean the camp together.", "我们一起打扫营地。"]
      ],
      patterns: [
        ["Meet me by the lake.", "在湖边和我见面。", "by the lake 指在湖边。"],
        ["I can jump rope outside.", "我会在户外跳绳。", "outside 表示在户外。"],
        ["Please wait for your team.", "请等一等你的队友。", "wait for 表示等待。"]
      ],
      tasks: {
        forms: [
          ["补全夏天 summer：s u m __ e r。", "m", "summer 的中间是 mm。"],
          ["写出 tree 的复数。", "trees", "tree 后面加 s。"],
          ["“等我”是 wait ___ me，补全缺词。", "for", "wait for me 是等我。"]
        ],
        grammar: [
          ["营地早晨凉，请同伴穿上外套：___ your coat.",["Put on", "Jump on", "Sit on"],"Put on", "put on 表示穿上衣物。"],
          ["Our team can ___ a map.",["draw", "draws", "drawing"],"draw", "can 后面的 draw 用原形。"],
          ["Please pass the ball to ___.",["me", "I", "my"],"me", "介词 to 后面用 me。"]
        ],
        listening: ["Bring a coat. Meet your team under the big tree. Then we can play a ball game.", "小朋友先在哪里集合？",["大树下", "湖里", "小山上"],"大树下", "under the big tree 是在大树下。"],
        reading: ["At camp, May draws a map. Ben plays by the tree. Lin helps May colour the lake blue.", "谁帮忙给湖涂了蓝色？",["Lin", "May", "Ben"],"Lin", "Lin helps May colour the lake blue. 说明帮忙的是 Lin。"],
      },
    }),
  ];
  register("2B", units, [
    { label: "人教社 · 英语（PEP）新教材简介", url: "https://www.pep.com.cn/xw/zt/hd/12/xjcjs/xx/202409/t20240920_1995564.html" },
    { label: "本册分单元词汇参考", url: "https://yyld.51jiaoxi.com/erxia/rjbp_danci.html" },
  ]);
})();
