(() => {
  "use strict";
  const { makeUnit, register } = window.primaryPractice;
  const units = [
    makeUnit({
      id: "g7b-u1", label: "Unit 1", title: "Animal Friends", zh: "动物朋友",
      topic: "比较动物的特点、栖息环境和需要保护的原因。", color: "teal",
      words: [
        ["giraffe", "长颈鹿", "The giraffe reaches leaves above the fence.", "长颈鹿够到了围栏上方的树叶。"],
        ["eagle", "鹰（e 开头）", "An eagle circled high above the lake.", "一只鹰在湖面上空盘旋。"],
        ["wolf", "狼（单数）", "The guide found the tracks of a wolf.", "向导发现了一只狼的足迹。"],
        ["penguin", "企鹅", "The penguin pushes off the ice and dives in.", "企鹅蹬了一下冰面，跃入水中。"],
        ["snake", "蛇", "A small snake hid under a warm rock.", "一条小蛇藏在一块温热的岩石下。"],
        ["neck", "脖子；颈", "A giraffe has a very long neck.", "长颈鹿有很长的脖子。"],
        ["trunk", "象鼻（一个词）", "The elephant lifts a branch with its trunk.", "大象用鼻子举起一根树枝。"],
        ["forest", "森林", "We stayed on the path through the forest.", "我们沿着穿过森林的小路行走。"],
        ["dangerous", "危险的（形容词）", "It is dangerous to feed a wild animal by hand.", "用手喂野生动物很危险。"],
        ["friendly", "友好的（以 ly 结尾的形容词）", "The friendly dog waits for the children after school.", "那只友好的狗放学后等着孩子们。"]
      ],
      patterns: [
        ["Why do these penguins swim in groups?", "为什么这些企鹅成群游泳？", "why 引出对原因的提问。"],
        ["The elephant can carry food with its trunk.", "大象会用鼻子搬运食物。", "with 表示使用的身体部位或工具。"],
        ["We must protect the animals in this forest.", "我们必须保护这片森林的动物。", "must 后接动词原形。"]
      ],
      tasks: {
        forms: [
          ["写出 wolf 的复数。", "wolves", "wolf 在复数中把 f 变成 ves。"],
          ["写出 fox 的复数。", "foxes", "fox 以 x 结尾，复数加 es。"],
          ["把 danger 变为表示“危险的”的形容词。", "dangerous", "danger 加 ous 构成形容词 dangerous。"]
        ],
        grammar: [
          ["An elephant uses ___ trunk to drink.",["its", "it's", "it"],"its", "trunk 前用表示所属的 its。"],
          ["Why do you like eagles? ___ they can fly so high.",["When", "Or", "Because"],"Because", "why 问原因，回答用 because。"],
          ["One of the penguins ___ swimming now.",["am", "is", "are"],"is", "主语是 one，谓语用单数。"]
        ],
        listening: ["Shall we see the giraffes first, Dan? I want to, but their gate opens at ten. The penguin pool is open now. Let's go there first.","Dan 和同伴决定先去哪里？",["企鹅池","长颈鹿区","大象馆","森林入口"],"企鹅池","长颈鹿区尚未开放，所以他们先去已经开放的企鹅池。"],
        reading: ["A fox used to take a shortcut through the school garden. When a new fence blocked the way, the gardener left a small gap away from the road. The next morning fox tracks passed through the gap.","Why did the gardener leave a gap?",["To give the fox a route away from traffic.","To keep all animals outside.","To help cars enter the garden.","To store tools under the fence."],"To give the fox a route away from traffic.","缺口设在远离马路的地方，给狐狸留下了安全通道。"],
      },
    }),
    makeUnit({
      id: "g7b-u2", label: "Unit 2", title: "No Rules, No Order", zh: "规则与秩序",
      topic: "辨别允许、义务与禁止，用祈使句解释校园规则。", color: "blue",
      words: [
        ["rule", "规则；规定", "Our first rule is to wait for a partner.", "我们的第一条规则是等同伴到齐。"],
        ["order", "秩序（o 开头）", "The class monitor helps keep order in the queue.", "班长帮忙维持队伍的秩序。"],
        ["follow", "遵守（规定，f 开头）", "Even the team captain must follow the rules.", "即便是队长也必须遵守规则。"],
        ["arrive", "到达（a 开头）", "We arrive at the library before it opens.", "我们在图书馆开门前到达那里。"],
        ["hallway", "走廊（h 开头）", "Keep the hallway clear for people to pass.", "请保持走廊畅通，方便大家经过。"],
        ["uniform", "制服", "I keep my clean school uniform on a hanger.", "我把干净的校服挂在衣架上。"],
        ["litter", "乱扔垃圾（一个动词）", "Please don't litter in our picnic area.", "请别在我们的野餐区乱扔垃圾。"],
        ["polite", "有礼貌的", "It is polite to wait until someone finishes speaking.", "等别人讲完才开口是有礼貌的。"],
        ["respect", "尊重（r 开头的动词）", "We respect other people's choices.", "我们尊重别人的选择。"],
        ["queue", "排队（q 开头）", "We queue outside until the doors open.", "我们在外面排队等开门。"]
      ],
      patterns: [
        ["Please keep your voice low in the hallway.", "请在走廊里放低声音。", "祈使句以动词原形开头，please 表示礼貌。"],
        ["You must not leave a bag by the exit.", "你不得把包放在出口旁。", "must not 表示明确禁止。"],
        ["Do we have to wear a uniform today?", "我们今天必须穿制服吗？", "have to 的一般疑问句用 do 或 does 提问。"]
      ],
      tasks: {
        forms: [
          ["把 must not 缩写成一个词。", "mustn't", "must not 的缩写是 mustn't。"],
          ["写出 arrive 的第三人称单数形式。", "arrives", "arrive 是动词，第三人称单数加 s。"],
          ["写出 rule 的复数。", "rules", "两个或更多规定用 rules。"]
        ],
        grammar: [
          ["___ run in the hallway. Someone might get hurt.",["Don't", "Doesn't", "Isn't"],"Don't", "否定祈使句用 Don't 加动词原形。"],
          ["Everyone ___ to sign in at the door.",["have", "having", "has"],"has", "everyone 作主语时，have 用单数 has。"],
          ["It's optional today, so you ___ bring a jacket.",["can't", "don't have to", "mustn't"],"don't have to", "optional 指可以自由选择，对应“不必”。mustn't 表示禁止。"]
        ],
        listening: ["Can we take pictures in the hall, Mo? Yes, but turn off the flash. Must we leave our phones outside? No, just keep them silent.","哪些做法符合要求？",["手机静音、拍照关闭闪光灯","必须把手机放在外面","可以开闪光灯拍照","室内完全禁止拍照"],"手机静音、拍照关闭闪光灯","两条要求分别是 turn off the flash 和 keep them silent。"],
        reading: ["The science room has two doors. To keep the path clear, the class enters through the blue door and leaves through the green one. After class, Pat starts walking towards the blue door. A classmate points to the other door.","Which rule is the classmate reminding Pat about?",["Use the green door to leave.","Enter through the green door.","Close both doors at once.","Leave before the lesson ends."],"Use the green door to leave.","放学离开要走绿门，蓝门用来进入教室。"],
      },
    }),
    makeUnit({
      id: "g7b-u3", label: "Unit 3", title: "Keep Fit", zh: "保持健康",
      topic: "比较锻炼频率，辨认体育器材并询问归属。", color: "orange",
      words: [
        ["baseball", "棒球", "The baseball rolled under our bench.", "棒球滚到了我们的长椅下面。"],
        ["glove", "手套（单数）", "My left glove has my name inside.", "我左手那只手套内侧写着我的名字。"],
        ["rope", "绳；绳索", "We use a long rope for our team game.", "我们用一根长绳做团队游戏。"],
        ["racket", "球拍（r 开头）", "Ping borrows a racket before the match.", "平在比赛前借了一把球拍。", "球拍（r 开头）",["racquet"]],
        ["mat", "垫子（m 开头）", "Put a mat on the floor before you stretch.", "伸展身体前先在地上放张垫子。"],
        ["once", "一次（一个词）", "I go skating once a month.", "我每月去滑冰一次。"],
        ["twice", "两次（一个词）", "Our team trains twice a week.", "我们队每周训练两次。"],
        ["seldom", "很少；不常（s 开头）", "He seldom misses a practice session.", "他很少缺训练。"],
        ["volleyball", "排球", "We play volleyball in the gym on wet days.", "下雨天我们在体育馆打排球。"],
        ["goal", "目标（g 开头）", "My goal is to jog for ten minutes without stopping.", "我的目标是不停地慢跑十分钟。"]
      ],
      patterns: [
        ["How often do you play badminton?", "你多久打一次羽毛球？", "how often 询问频率。"],
        ["That blue racket is hers.", "那把蓝色的球拍是她的。", "hers 是名词性物主代词，可以独立作表语。"],
        ["We jog twice a week after school.", "我们每周有两天放学后慢跑。", "twice a week 表示一周两次。"]
      ],
      tasks: {
        forms: [
          ["写出 her 对应的名词性物主代词。", "hers", "修饰名词用 her，独立表示“她的”用 hers。"],
          ["写出 our 对应的名词性物主代词。", "ours", "ours 可以独立使用，表示“我们的”。"],
          ["写出 jog 的 ing 形式。", "jogging", "jog 是重读闭音节，双写 g 加 ing。"]
        ],
        grammar: [
          ["These gloves belong ___ Mei.",["to", "for", "with"],"to", "belong to 表示属于。"],
          ["I swim ___ a week, on Tuesdays and Fridays.",["once", "daily", "twice"],"twice", "一周有两次游泳安排，用 twice。"],
          ["Is this racket ___? It has your initials on it.",["you", "yours", "your"],"yours", "这里没有跟名词，应用名词性物主代词 yours。"]
        ],
        listening: ["Is this your volleyball, Lin? Mine is white. That yellow one is Kai's. Is he practising today? No, he only practises on Wednesdays.","这只黄色排球是谁的？",["Kai 的","Lin 的","两人共有的","教练的"],"Kai 的","Lin 说自己的球是白色的，黄色的属于 Kai。"],
        reading: ["Nora wants to practise three times a week. She swims on Monday and Friday. On Wednesday she cannot reach the pool before it closes, so she joins a short run at school instead.","How does Nora reach her weekly goal?",["She adds a Wednesday run to two swims.","She swims three times on Friday.","She skips her Monday swim.","She keeps the pool open later."],"She adds a Wednesday run to two swims.","周一和周五游泳，再加周三跑步，每周共锻炼三次。"],
      },
    }),
    makeUnit({
      id: "g7b-u4", label: "Unit 4", title: "Eat Well", zh: "吃得健康",
      topic: "阅读菜单并点餐，区分可数、不可数名词和合理搭配。", color: "mint",
      words: [
        ["cabbage", "卷心菜（c 开头）", "We cut a cabbage in half for the soup.", "我们把一棵卷心菜切成两半做汤。"],
        ["mutton", "羊肉（m 开头）", "My uncle cooks mutton with carrots.", "我的叔叔用胡萝卜烧羊肉。"],
        ["onion", "洋葱", "A small onion adds flavour to the soup.", "一个小洋葱给汤增添了风味。"],
        ["dumpling", "饺子（单数）", "One dumpling is shaped like a fish.", "有一个饺子包成了鱼的形状。"],
        ["porridge", "粥（p 开头）", "I stir the hot porridge before eating it.", "我吃之前先搅一搅热粥。"],
        ["menu", "菜单", "There are three soups on today's menu.", "今天的菜单上有三种汤。"],
        ["customer", "顾客（c 开头）", "The first customer orders a bowl of noodles.", "第一位顾客点了一碗面。"],
        ["serve", "端上；供应（动词）", "They serve warm milk with breakfast.", "他们早餐供应温牛奶。"],
        ["sugar", "糖（s 开头的不可数名词）", "This apple is sweet enough without sugar.", "这个苹果不加糖已经够甜了。"],
        ["balanced", "均衡的（b 开头的形容词）", "We discussed what makes a balanced meal.", "我们讨论了怎样的一餐才算均衡。"]
      ],
      patterns: [
        ["How many onions do we need?", "我们需要几个洋葱？", "可数名词复数前用 how many。"],
        ["Would you like some porridge?", "你想要些粥吗？", "征询对方是否要食物，可用 Would you like some ...。"],
        ["There is too much sugar in this drink.", "这杯饮料里的糖太多了。", "too much 修饰不可数名词。"]
      ],
      tasks: {
        forms: [
          ["写出 strawberry 的复数。", "strawberries", "辅音字母加 y 结尾，去 y 加 ies。"],
          ["写出 dish 的复数。", "dishes", "以 sh 结尾的名词复数加 es。"],
          ["写出 tomato 的复数。", "tomatoes", "tomato 的复数形式为 tomatoes。"]
        ],
        grammar: [
          ["How ___ mutton would you like?",["much", "many", "often"],"much", "mutton 是不可数名词，询问数量用 much。"],
          ["We need ___ onion for this dish.",["a", "many", "an"],"an", "onion 以元音音素开头，单数前用 an。"],
          ["I'd like two ___ of soup.",["bowling", "bowls", "bowl"],"bowls", "两碗汤中可数的是 bowl，two 后用复数。"]
        ],
        listening: ["What would you like for lunch, Tao? I'll have vegetable dumplings, please. Anything to drink? Just water. My sister will have the mutton soup.","Tao 自己点了什么主食？",["蔬菜馅饺子","羊肉汤","白粥","炒面"],"蔬菜馅饺子","点给自己的是 vegetable dumplings，羊肉汤是妹妹要的。"],
        reading: ["The school café puts two lunch sets on the board. Set A has noodles and chicken. Set B has rice, beans and cabbage. Both come with water. Eli does not eat meat, so he asks for Set B.","Which detail explains Eli's choice?",["Set B contains no meat.","Only Set B includes water.","He cannot eat rice.","Set A costs more."],"Set B contains no meat.","两份套餐都有水。Eli 不吃肉，B 套餐由米饭、豆子和卷心菜组成。"],
      },
    }),
    makeUnit({
      id: "g7b-u5", label: "Unit 5", title: "Here and Now", zh: "此时此刻",
      topic: "用现在进行时描述现场活动，听懂电话留言。", color: "purple",
      words: [
        ["moment", "片刻；瞬间（m 开头）", "For a moment the whole crowd was silent.", "有那么一刻，整个人群安静了下来。"],
        ["festival", "节日；庆典", "Our town holds a lantern festival every spring.", "我们镇每年春天举办灯会。"],
        ["dragon", "龙", "The paper dragon moves in the wind.", "这条纸龙在风中摆动。"],
        ["voice", "嗓音；说话声（v 开头）", "I know Sara by her voice on the phone.", "我在电话里凭声音认出萨拉。"],
        ["race", "比赛；竞速赛（r 开头）", "The boat race starts at the old bridge.", "赛船从老桥处开始。"],
        ["message", "口信；消息（可数，m 开头）", "Please leave a message for the coach.", "请给教练留个口信。"],
        ["kick", "踢", "The players kick the ball over the line.", "球员们把球踢过了线。"],
        ["passenger", "乘客", "Every passenger can see the river from the bus.", "车上的每位乘客都能看到河流。"],
        ["market", "集市；市场", "Lian is selling paintings at the market.", "莲正在集市上卖画。"],
        ["slowly", "缓慢地（以 ly 结尾）", "The boats move slowly towards the bridge.", "船只缓缓驶向桥边。"]
      ],
      patterns: [
        ["What are the musicians playing now?", "乐手们现在正在演奏什么？", "现在进行时疑问句把 are 提到主语之前。"],
        ["My brother is taking photos by the river.", "我哥哥正在河边拍照。", "单数主语后用 is 加动词的 ing 形式。"],
        ["Can I leave a message for her?", "我能给她留个口信吗？", "leave a message for someone 表示给某人留口信。"]
      ],
      tasks: {
        forms: [
          ["写出 ride 的 ing 形式。", "riding", "去掉末尾不发音的 e 再加 ing。"],
          ["写出 sit 的 ing 形式。", "sitting", "sit 末尾双写 t 再加 ing。"],
          ["写出 take 的 ing 形式。", "taking", "take 去掉末尾 e 再加 ing。"]
        ],
        grammar: [
          ["Listen! The children ___ in the next room.",["are singing", "sing", "sings"],"are singing", "Listen 提示正在发生，复数主语用 are singing。"],
          ["Ben usually ___ to school, but today he's taking the bus.",["walk", "walking", "walks"],"walks", "usually 说明习惯，单数 Ben 用 walks。"],
          ["___ your parents watching the race now?",["Do", "Are", "Is"],"Are", "完整进行时需要 are watching。"]
        ],
        listening: ["Can I speak to Jia? She's painting a flag right now. Shall I give her a message? Yes, please tell her the race starts at four, not three.","来电者要转告什么消息？",["比赛四点开始。","三点前要画完旗子。","比赛三点结束。","四点要打电话。"],"比赛四点开始。","来电者更正时间为 four, not three。"],
        reading: ["At the riverside market, Min usually sells flowers with her aunt. Today she is holding a microphone instead. Each time a boat passes the bridge, she tells the people at the back which team is ahead.","What is Min doing today?",["Reporting on the boat race.","Selling flowers at her usual place.","Painting a new bridge.","Training a team on the water."],"Reporting on the boat race.","她拿着麦克风，向后排观众报告哪支队伍领先。"],
      },
    }),
    makeUnit({
      id: "g7b-u6", label: "Unit 6", title: "Rain or Shine", zh: "阴晴雨雪",
      topic: "比较各地天气与气温，根据条件调整出行计划。", color: "blue",
      words: [
        ["freezing", "极冷的（f 开头）", "It's freezing outside, so the team practises indoors.", "外面冷极了，所以队伍在室内训练。"],
        ["dry", "干燥的", "After a week without rain the soil feels dry.", "一周没下雨，土摸起来很干。"],
        ["lightning", "闪电（不可数名词）", "A flash of lightning lit up the hill.", "一道闪电照亮了小山。"],
        ["stormy", "有暴风雨的（s 开头）", "The ferry stays in port on stormy days.", "有暴风雨时渡船留在港内。"],
        ["north", "北方", "The wind is coming from the north.", "风正从北面吹来。"],
        ["fog", "雾（f 开头）", "Thick fog hides the far end of the bridge.", "浓雾遮住了桥的另一头。"],
        ["wet", "湿的（w 开头）", "Leave your wet coat by the door.", "把你的湿外套放在门旁。"],
        ["temperature", "温度；气温", "The temperature falls quickly after sunset.", "日落后气温下降得很快。"],
        ["snowy", "多雪的；下雪的", "We saw fox tracks on the snowy path.", "我们在积雪的小路上看见了狐狸脚印。"],
        ["heavily", "猛烈地；大量地（指雨雪，副词）", "It rained heavily all afternoon.", "整个下午都下着大雨。"]
      ],
      patterns: [
        ["What is the weather like on the hill?", "山上的天气怎么样？", "询问天气特征用 What is the weather like ...。"],
        ["It is raining heavily near the lake.", "湖附近正下着大雨。", "正在下雨用 is raining，heavily 修饰动词。"],
        ["Take a warm coat when you go outside.", "出门时带上一件暖和的外套。", "when 引导时间状语从句。"]
      ],
      tasks: {
        forms: [
          ["把 fog 变为表示“有雾的”的形容词。", "foggy", "双写 g，再加 y。"],
          ["把 wind 变为形容词，表示“多风的”。", "windy", "wind 后加 y 得 windy。"],
          ["写出 heavy 对应的副词。", "heavily", "heavy 把 y 变为 i，再加 ly。"]
        ],
        grammar: [
          ["The weather ___ clear today.",["is", "are", "have"],"is", "weather 是不可数名词，作主语时谓语用单数。"],
          ["Look out of the window. It ___ right now.",["snows", "snow", "is snowing"],"is snowing", "right now 和眼前的情景提示现在进行时。"],
          ["The rain is falling ___.",["heavier", "heavily", "heavy"],"heavily", "修饰动词短语 is falling 要用副词。"]
        ],
        listening: ["Can we go up the hill now, Jo? The rain has stopped. Yes, but look at the fog. Let's wait until we can see the path.","他们为什么决定暂时等一等？",["雾大，看不清小路。","雨还在下。","气温太高。","路上积雪很深。"],"雾大，看不清小路。","雨已停，但视线仍被雾挡住。"],
        reading: ["The school weather board shows two places. It is sunny and twelve degrees in town, but windy and only three degrees on the hill. Before leaving town for the hill, Rui puts a spare jacket in his bag.","Which detail best explains Rui's choice?",["His destination is colder and windier.","The town is warmer than yesterday.","He expects to buy new clothes.","The hill is sunnier than the town."],"His destination is colder and windier.","他将从十二度的镇上去只有三度且风大的山上，因此备用一件夹克。"],
      },
    }),
    makeUnit({
      id: "g7b-u7", label: "Unit 7", title: "A Day to Remember", zh: "难忘的一天",
      topic: "用一般过去时描述参观经过，按线索理解游记和日记。", color: "orange",
      words: [
        ["museum", "博物馆", "Our local museum keeps a hundred-year-old bicycle.", "本地博物馆收藏着一辆有百年历史的自行车。"],
        ["exhibition", "展览（ex 开头的名词）", "The exhibition showed tools from old farms.", "展览展出了老农场使用的工具。"],
        ["direction", "方向", "I drew an arrow to show the direction of the station.", "我画了一支箭头标出车站的方向。"],
        ["trip", "短途旅行（t 开头）", "Our school trip ended with a river walk.", "我们的学校旅行以沿河散步收尾。"],
        ["machine", "机器", "A small machine cleaned the water in the model.", "一台小机器净化了模型中的水。"],
        ["factory", "工厂", "We visited a factory that makes bus seats.", "我们参观了一家制造公共汽车座椅的工厂。"],
        ["tent", "帐篷", "Our tent stood beside a line of trees.", "我们的帐篷立在一排树旁边。"],
        ["basket", "篮子", "I carried a basket of fresh cucumbers.", "我提着一篮新鲜黄瓜。"],
        ["diary", "日记；日记本（d 开头）", "She taped her train ticket into her diary.", "她把火车票贴在了日记本里。"],
        ["finally", "最后；终于（以 ly 结尾）", "We finally found the path back to camp.", "我们终于找到了回营地的小路。"]
      ],
      patterns: [
        ["What did you learn at the exhibition?", "你在展览上学到了什么？", "did 提问过去发生的事，后接原形 learn。"],
        ["We saw a water-cleaning machine yesterday.", "昨天我们看到了一台净水机。", "yesterday 指过去，see 变为 saw。"],
        ["I did not take any photos inside.", "我没有在里面拍照。", "did not 后跟动词原形 take。"]
      ],
      tasks: {
        forms: [
          ["写出 teach 的过去式。", "taught", "teach 的不规则过去式是 taught。"],
          ["写出 leave 的过去式。", "left", "leave 的不规则过去式是 left。"],
          ["写出 visit 的过去式。", "visited", "visit 末音节不重读，直接加 ed。"]
        ],
        grammar: [
          ["Yesterday our class ___ the old factory.",["visited", "visits", "visiting"],"visited", "yesterday 表示过去，visited 是过去式。"],
          ["Did you ___ the guide a question?",["asked", "asking", "ask"],"ask", "助动词 did 已表示过去，后面用原形 ask。"],
          ["The buses ___ late that morning.",["is", "were", "was"],"were", "buses 为复数，过去的状态用 were。"]
        ],
        listening: ["Did you buy that postcard at the museum, Ann? No, I drew it after we got back. The guide let me sketch the old train before we left.","Ann 的明信片是怎样来的？",["她回来后自己画的。","她在博物馆买的。","导游送给她的。","她在火车上捡的。"],"她回来后自己画的。","她说 I drew it after we got back，草图是在参观时画的。"],
        reading: ["At the water exhibition, each pair got a jar of muddy water. We let it stand and the sand sank. Then the guide passed it through a filter. In my diary I drew two pictures, one before and one after the filter.","What do the two pictures help readers compare?",["The water before and after filtering.","Two routes to the exhibition.","Two different machines for making jars.","The guide and the visitors."],"The water before and after filtering.","日记里的两幅图分别记录过滤前和过滤后的水，便于对比。"],
      },
    }),
    makeUnit({
      id: "g7b-u8", label: "Unit 8", title: "Once upon a Time", zh: "从前",
      topic: "按时间顺序讲故事，用人物言行推断承诺和寓意。", color: "purple",
      words: [
        ["hunter", "猎人", "The hunter followed the tracks to a stream.", "猎人顺着足迹走到一条小溪边。"],
        ["net", "网（n 开头的单词）", "A hole in the net let the fish swim out.", "网上的一个洞让鱼游了出去。"],
        ["promise", "承诺；诺言（p 开头）", "The youngest child kept her promise.", "最小的孩子履行了诺言。"],
        ["wise", "明智的（w 开头）", "It was wise to wait until the river was lower.", "等河水退一些再行动是明智的。"],
        ["emperor", "皇帝（e 开头）", "The emperor listened to the youngest visitor.", "皇帝听了那名最年幼的来访者的话。"],
        ["pretend", "假装（p 开头）", "The fox tried to pretend it was asleep.", "狐狸试图假装睡着了。"],
        ["afraid", "害怕的（a 开头）", "The child was afraid of the dark cave.", "那个孩子害怕黑漆漆的山洞。"],
        ["suddenly", "突然；出乎意料地（s 开头的副词）", "Suddenly the heavy door opened by itself.", "那扇沉重的门突然自己打开了。"],
        ["truth", "真相；事实（t 开头）", "A wet footprint helped the child discover the truth.", "一个湿脚印帮助孩子发现了真相。"],
        ["feather", "羽毛（单数）", "One silver feather lay beside the empty cage.", "空鸟笼旁边有一根银色羽毛。"]
      ],
      patterns: [
        ["The little bird promised to come back.", "小鸟承诺会回来。", "promise to do 表示承诺做某事。"],
        ["Why did the fisherman open the net?", "渔夫为什么打开渔网？", "一般过去时用 did 提问，open 保持原形。"],
        ["At last the child told the truth.", "孩子最终说出了真相。", "tell the truth 表示说实话，tell 的过去式是 told。"]
      ],
      tasks: {
        forms: [
          ["写出 bite 的过去式。", "bit", "bite 的不规则过去式是 bit。"],
          ["写出 tell 的过去式。", "told", "tell 的不规则过去式是 told。"],
          ["写出 decide 的过去式。", "decided", "decide 已以 e 结尾，过去式只加 d。"]
        ],
        grammar: [
          ["The hunter promised ___ the broken gate.",["to fix", "fixes", "fixed"],"to fix", "promise 后接 to 和动词原形。"],
          ["The king didn't ___ the answer at first.",["knew", "knows", "know"],"know", "didn't 后面用动词原形。"],
          ["Yesterday the farmer ___ a feather near the well.",["finding", "found", "finds"],"found", "有 yesterday，find 要用过去式 found。"]
        ],
        listening: ["Did the bird take the ring in your story, Mo? That's what the king thought. But the ring fell into a crack. The bird only picked up a feather.","在故事里，戒指实际上去了哪里？",["掉进缝隙里了。","被鸟衔走了。","在国王手里。","掉进了井里。"],"掉进缝隙里了。","国王最初误会了鸟，说话者解释戒指落进了缝隙。"],
        reading: ["Once a baker promised a boy the first loaf of the morning. A rich man offered double its price. The baker still kept that loaf for the boy. Later the boy brought his family to the shop every week.","Which sentence best fits the story?",["Keeping a promise can earn trust.","The biggest loaf always costs double.","A baker should stop making bread early.","A promise matters only when it is easy."],"Keeping a promise can earn trust.","面包师面对更高的价钱仍守约，此后孩子一家一直光顾，体现了信任。"],
      },
    }),
  ];
  register("7B", units, [
    { label: "人民教育出版社 · 七年级下册单元目录与配套音频", url: "https://www.pep.com.cn/zslth/yyptypzj/czyy/7x/" },
    { label: "分单元词汇参考 · 精选词与主题复习", url: "https://julebu.co/learn/textbook/renjiao/7b/" },
  ]);
})();
