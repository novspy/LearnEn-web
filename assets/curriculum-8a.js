(() => {
  "use strict";

  const { makeUnit, register } = window.primaryPractice;
  // Selected textbook vocabulary with original examples, activities and explanations.
  const units = [
    makeUnit({
      id: "g8a-u1", title: "Happy Holiday", zh: "快乐假期",
      topic: "谈论过去的假期经历，复习一般过去时和复合不定代词。", color: "mint",
      words: [
        ["ancient", "古代的", "An ancient bridge still crosses the river beside the market.", "市场旁仍有一座古桥横跨那条河。"],
        ["camp", "营地", "We reached the camp before the sky grew dark.", "天黑前我们到达了营地。"],
        ["landscape", "一地的自然风貌", "The dry landscape changed as the train entered the hills.", "火车驶入丘陵后，干旱地区的风貌变了。", "自然风貌（可数名词，l 开头）"],
        ["vacation", "假期；休假", "During my vacation, I helped my aunt in her garden.", "假期里我在姑姑的花园里帮忙。", "假期（v 开头）"],
        ["fantastic", "极好的", "We had a fantastic view from the top of the tower.", "从塔顶望去，景色好极了。", "极好的（f 开头）"],
        ["especially", "尤其", "The old town is quiet, especially on rainy mornings.", "那座老城很安静，尤其是在下雨的早晨。"],
        ["anywhere", "在任何地方", "I couldn't find a bus stop anywhere near the museum.", "我在博物馆附近怎么也找不到公交站。"],
        ["nothing", "没有任何东西", "There was nothing inside the little wooden box.", "那个小木盒里什么也没有。"],
        ["guide", "导游；指南", "Our guide took a quieter path away from the market.", "我们的导游离开市场，选了一条更安静的小路。"],
        ["scenery", "自然景色（不可数）", "We stopped twice to enjoy the mountain scenery.", "我们停了两次来欣赏山间景色。"],
        ["remind", "使想起；提醒", "These shells remind me of my first trip to the coast.", "这些贝壳让我想起第一次去海边旅行。"],
        ["budget", "预算", "We chose a small guesthouse because we were on a tight budget.", "我们预算紧张，所以选了一家小旅馆。"],
      ],
      patterns: [
        ["Did you visit the old port last summer?", "你去年夏天去过那个旧港口吗？", "用 Did 开头提问过去的事情，后面的 visit 保持原形。"],
        ["I found something unusual near the gate.", "我在大门附近发现了一样不寻常的东西。", "形容词 unusual 放在复合不定代词 something 后。"],
        ["Nobody stayed at the camp that night.", "那天夜里没有人留在营地。", "nobody 本身表示没有人，谓语无需另加否定词。"],
      ],
      tasks: {
        forms: [
          ["用 take 的过去式填空。Lena ___ two photos on the bridge yesterday.", "took", "yesterday 指过去；take 的过去式是 took。"],
          ["使用 go 的原形或过去式。Did they ___ anywhere new in July?", "go", "Did 已经表示过去，后面的 go 用原形。"],
          ["把 forget 改为过去式。We ___ the map in the room yesterday.", "forgot", "这件事昨天发生；forget 的过去式是不规则形式 forgot。"],
        ],
        grammar: [
          ["Last August, we ___ a small island by boat.", ["reached", "reach", "reaches", "will reach"], "reached", "Last August 是明确的过去时间，reach 加 -ed。"],
          ["Which phrase means ‘一样有趣的东西’？", ["something interesting", "interesting something", "some interesting", "something interested"], "something interesting", "something 受形容词修饰时，形容词放在后面。interesting 说明事物有趣。"],
          ["I opened my bag, but there was ___ inside. It was empty.", ["nothing", "everything", "something", "everybody"], "nothing", "It was empty 表示包里是空的；nothing 表示没有任何东西。"],
        ],
        listening: [
          "Mia: Did you take the boat to the island in the morning, Leo? Leo: I planned to, but the first boat was full. I took the one after lunch. Mia: What did you bring back? Leo: A picture of the lighthouse. The shop had no postcards left.",
          "When did Leo take the boat?", ["After lunch.", "Before breakfast.", "On the first boat in the morning.", "After sunset."], "After lunch.", "早班船满员，Leo 说乘坐的是午饭后的那一班。",
        ],
        reading: [
          "Ben and his cousin wanted to see the waterfall, but the path was closed after heavy rain. A notice at the gate showed a shorter path to a hill. They followed it and ate lunch there. Ben was disappointed at first. When he saw the whole valley from the hill, he decided the change was worth it.",
          "How did Ben feel about the change in the end?", ["He thought it was worthwhile.", "He wished they had stayed at home.", "He felt the new path was too dangerous.", "He was still angry about missing lunch."], "He thought it was worthwhile.", "末句说 Ben 看见山谷全景后认为改走这条路很值得；这与他起初的失望不同。",
        ],
      },
    }),
    makeUnit({
      id: "g8a-u2", title: "Home Sweet Home", zh: "温暖的家",
      topic: "谈论家务和亲友来访，用 can、could 请求帮忙或征得同意。", color: "blue",
      words: [
        ["pack", "把东西装进包里", "Pack a warm jacket before we leave for the station.", "去车站前把一件暖和的外套装进包里。"],
        ["sort", "把……分类", "Let's sort these old books before we give them away.", "送掉这些旧书前，我们先给它们分类吧。"],
        ["balcony", "阳台", "We hang the wet clothes on the balcony.", "我们把湿衣服晾在阳台上。"],
        ["invite", "邀请", "My brother wants to invite his classmates to dinner.", "我弟弟想邀请同学一起来吃晚饭。"],
        ["arrival", "到达", "We prepared lunch before our guests' arrival.", "客人抵达前，我们准备好了午饭。"],
        ["borrow", "借入；借用", "May I borrow your ladder to reach the top shelf?", "我能借你的梯子够最上层的架子吗？"],
        ["community", "社区", "The whole community helped to repaint the playground.", "全社区都帮忙重新给游乐场刷漆。"],
        ["rubbish", "垃圾", "Could you take the rubbish out before breakfast?", "你能在早饭前把垃圾拿出去吗？", "垃圾（英式常用，r 开头）"],
        ["journey", "行程；旅途", "The journey home took us nearly five hours.", "回家的路程花了我们将近五小时。", "从一地到另一地的旅程（j 开头）"],
        ["luggage", "行李（不可数）", "We left the luggage by the front door.", "我们把行李放在了前门旁。", "行李（l 开头）"],
        ["decorate", "装饰", "We will decorate the living room with paper stars.", "我们会用纸星星装饰客厅。"],
        ["sweep", "扫；打扫", "I usually sweep the kitchen floor after lunch.", "我通常在午饭后扫厨房地板。"],
      ],
      patterns: [
        ["Could you move the chair closer to the window?", "你能把椅子挪得离窗户近些吗？", "Could you 加动词原形可以礼貌地请别人帮忙。"],
        ["Could I invite two friends for dinner?", "我能邀请两位朋友来吃晚饭吗？", "Could I 用来委婉征得同意。"],
        ["You can borrow my notebook.", "你可以借我的笔记本。", "can 可以用来给予许可，后接动词原形。"],
      ],
      tasks: {
        forms: [
          ["写出 invite 的名词形式（表示邀请）。Thank you for the ___.", "invitation", "the 后需要名词；表示邀请时用 invitation。"],
          ["选用 sweep 的正确形式。Could you ___ the floor before our guests arrive?", "sweep", "情态动词 could 后的实义动词保持原形。"],
          ["写出 arrive 的名词形式（表示到达）。We put up the poster before their ___.", "arrival", "their 后用相应名词；arrive 的名词形式是 arrival。"],
        ],
        grammar: [
          ["Could you ___ the sports clothes into two piles?", ["sort", "sorted", "sorts", "sorting"], "sort", "Could you 后用动词原形，sort 在这里指分类。"],
          ["— Could I use this table? — Yes, you ___. I've finished working here.", ["can", "did", "are", "haven't"], "can", "回答 Could I 的许可请求可以用 Yes, you can。"],
          ["你想请哥哥把箱子挪一下，哪一句是在发出礼貌请求？", ["Could you move the box for me?", "Did you buy the box?", "Where did you move the box?", "I could carry a box when I was six."], "Could you move the box for me?", "第一句请求哥哥现在帮忙，其余分别提问过去情况或描述过去能力。"],
        ],
        listening: [
          "Dad: Grandma will be here at three. Could you sweep the floor, Lin? Lin: I did that this morning. Can I put these books away instead? Dad: Yes, please. Put them on the shelf, not in the cupboard.",
          "What will Lin do next?", ["Put the books on the shelf.", "Sweep the floor again.", "Put the books in the cupboard.", "Meet Grandma at the station."], "Put the books on the shelf.", "Lin 已经扫过地。爸爸同意她收书，并指定把书放到架子上。",
        ],
        reading: [
          "On moving day, Jun could not find the box with his paintbrushes. He thought it was in the kitchen, but the boxes there were all marked ‘plates’. Then he remembered helping his brother pack the balcony plants. The paintbrush box was between two pots. From then on, Jun wrote the names of things on every box.",
          "Why did Jun start writing on each box?", ["To find his things more easily.", "To hide the paintbrushes from his brother.", "To remember how to water the plants.", "To make the new kitchen look brighter."], "To find his things more easily.", "厨房盒子的标记很好识别，而缺少标记时画笔很难找；Jun 因此开始给所有盒子标注内容。",
        ],
      },
    }),
    makeUnit({
      id: "g8a-u3", title: "Same or Different?", zh: "相同还是不同？",
      topic: "介绍性格和特长，运用形容词、副词比较级及 as ... as。", color: "pink",
      words: [
        ["compare", "比较", "We compared the two designs before choosing one.", "我们先比较了两个设计，然后选了一个。"],
        ["shy", "害羞的", "I'm shy around people I have just met.", "在刚认识的人面前我会害羞。"],
        ["outgoing", "外向的", "Our new neighbour is outgoing and makes friends quickly.", "新邻居性格外向，很快就交到了朋友。"],
        ["hard-working", "勤奋的", "The hard-working twins practise before school every day.", "这对勤奋的双胞胎每天上学前都练习。", "勤奋的（连字符拼写）", ["hardworking"]],
        ["appearance", "外貌；外观", "The brothers are quite different in appearance.", "这对兄弟的外貌很不一样。"],
        ["personality", "性格；个性", "What do you like most about your friend's personality?", "你最喜欢朋友性格中的哪一点？"],
        ["strength", "长处；力量", "Listening patiently is one of her strengths.", "耐心倾听是她的长处之一。"],
        ["pleasant", "令人愉快的", "We spent a pleasant afternoon playing music together.", "我们一起演奏音乐，度过了愉快的下午。", "令人愉快的（p 开头）"],
        ["difference", "差异；不同之处", "There is one important difference between the two plans.", "这两个方案有一个重要区别。"],
        ["alike", "相像的；相似地", "The sisters look alike, but their interests are different.", "姐妹俩长得很像，但兴趣各不相同。"],
        ["humour", "幽默", "Ben's sense of humour helps new players feel at home.", "Ben 的幽默感让新队员感到自在。", "幽默（名词）", ["humor"]],
        ["friendship", "友谊", "A shared interest in birds began their friendship.", "对鸟类的共同兴趣开启了他们的友谊。"],
      ],
      patterns: [
        ["Zoe speaks more quietly than her brother.", "Zoe 说话声音比弟弟轻。", "用副词比较级 more quietly 修饰 speaks，再以 than 引出比较对象。"],
        ["My new bag is as light as yours.", "我的新包和你的包一样轻。", "as ... as 之间用形容词原级 light。"],
        ["His handwriting is neater than mine.", "他的字比我的工整。", "neat 加 -er 构成比较级，mine 代替 my handwriting。"],
      ],
      tasks: {
        forms: [
          ["写出 funny 的比较级。Leo's second story was ___ than his first.", "funnier", "末尾是辅音字母加 y，变 y 为 i，再加 -er。"],
          ["写出 well 的比较级。I draw ___ than I did last year.", "better", "well 的不规则比较级是 better。"],
          ["写出 slim 的比较级。This notebook is ___ than the old one.", "slimmer", "slim 构成比较级时双写末尾 m，再加 -er。"],
        ],
        grammar: [
          ["The quiet room is ___ than the main hall.", ["more pleasant", "most pleasant", "pleasant", "more pleasantly"], "more pleasant", "than 表示比较；系动词 is 后用形容词比较级 more pleasant。"],
          ["Jia plays the flute as ___ as Ning.", ["well", "better", "best", "the best"], "well", "as ... as 中间用原级；修饰 plays 时用副词 well。"],
          ["We have a lot ___ common even though our personalities are different.", ["in", "at", "from", "to"], "in", "have ... in common 表示有共同点。"],
        ],
        listening: [
          "Yue: Are you and your brother both in the school band? Tao: Yes. He plays the flute, and I play the drums. He practises more often than I do. Yue: Who chooses your music? Tao: Usually I do. I like finding something that is new to us both.",
          "In what way does Tao's brother do more than Tao?", ["He practises more often.", "He chooses music more often.", "He joins more bands.", "He plays the drums more often."], "He practises more often.", "Tao 说哥哥练得更频繁；挑曲子通常是 Tao 的事。",
        ],
        reading: [
          "At the science fair, Amy explained her group's design clearly but spoke softly. Jay usually spoke louder, yet he was less comfortable with technical details. They divided the talk into two parts. Jay welcomed the visitors, and Amy showed how the device worked. Visitors stayed longer than either student had expected.",
          "Why was dividing the talk a good idea?", ["Both students could use their own strengths.", "Neither student needed to speak to the visitors.", "Amy could avoid explaining the device.", "Jay could give all the technical details alone."], "Both students could use their own strengths.", "Jay 善于响亮地开场，Amy 善于讲清细节。分工让两个人都发挥了各自的长处。",
        ],
      },
    }),
    makeUnit({
      id: "g8a-u4", title: "Amazing Plants and Animals", zh: "奇妙的动植物",
      topic: "比较动植物的特点，用最高级说明范围，理解生物之间的联系。", color: "mint",
      words: [
        ["bamboo", "竹子", "A new bamboo shoot appeared beside the garden path.", "小路旁冒出了一根新的竹笋。"],
        ["cheetah", "猎豹", "A cheetah can run quickly for short distances.", "猎豹能在短距离内快速奔跑。"],
        ["shoot", "嫩芽；幼苗", "Tiny green shoots appeared after two days of rain.", "下了两天雨后冒出了绿色的小嫩芽。", "嫩芽（也可作‘射击’之意的动词）"],
        ["lotus", "荷花；莲", "A white lotus opened in the school pond this morning.", "今天早晨学校池塘里开了一朵白荷花。"],
        ["butterfly", "蝴蝶", "A butterfly rested on the low stone wall.", "一只蝴蝶停在低矮的石墙上。"],
        ["ginkgo", "银杏", "The leaves of the ginkgo turn gold in autumn.", "秋天银杏叶会变成金色。"],
        ["weigh", "重达；称重", "How much does the little frog weigh?", "这只小青蛙有多重？"],
        ["pollination", "授粉", "Pollination helps many flowering plants produce seeds.", "授粉能帮助许多开花植物结种。"],
        ["pollen", "花粉", "The warm air carried pollen across the garden.", "暖空气把花粉带到了花园各处。"],
        ["ecosystem", "生态系统", "Even a small pond can support a busy ecosystem.", "即使很小的池塘，也能维持一个生机勃勃的生态系统。"],
        ["protect", "保护", "These fences protect young trees from hungry deer.", "这些围栏保护小树不被饥饿的鹿啃食。"],
        ["climate", "气候", "This plant grows well in a warm climate.", "这种植物在温暖的气候下长得很好。"],
      ],
      patterns: [
        ["This is the tallest tree in the garden.", "这是花园里最高的树。", "the tallest 表示最高，in the garden 限定比较范围。"],
        ["Bees are among the most active visitors here.", "蜜蜂是这里最活跃的访客之一。", "among the most active visitors 将蜜蜂放在最活跃的访客群体中。"],
        ["The red kite flew highest of the three.", "三只风筝中，红色风筝飞得最高。", "highest 在这里是副词最高级，修饰 flew。"],
      ],
      tasks: {
        forms: [
          ["写出 large 的最高级。This is the ___ leaf on the plant.", "largest", "large 已以 e 结尾，直接加 -st。"],
          ["写出 butterfly 的复数。We saw three ___ near the pond.", "butterflies", "词尾是辅音字母加 y，先把 y 改为 i，再加 -es。"],
          ["写出 heavy 的最高级。Which seed is the ___ of the four?", "heaviest", "heavy 的最高级先变 y 为 i，再加 -est。"],
        ],
        grammar: [
          ["Of all the trees in this park, the ginkgo is the ___.", ["oldest", "older", "old", "more old"], "oldest", "of all the trees 指整个范围；在该范围中最老，用 oldest。"],
          ["We saw one of the ___ butterflies in the garden.", ["smallest", "smaller", "small", "more small"], "smallest", "one of the + 最高级 + 复数名词表示最……的其中之一。"],
          ["Which sentence compares all four frogs?", ["This frog jumps the highest of the four.", "This frog jumps higher than that one.", "The frogs are all small.", "This frog jumps as high as the blue one."], "This frog jumps the highest of the four.", "of the four 明确把四只青蛙都纳入最高级的比较范围。"],
        ],
        listening: [
          "Guide: There are three trees in front of us. The bamboo is on the left. The ginkgo in the middle is the tallest. The tree by the gate has the widest leaves. Sara: Which one will turn gold? Guide: The one in the middle.",
          "Which tree will turn gold?", ["The ginkgo in the middle.", "The tree by the gate.", "The bamboo on the left.", "A tree behind the pond."], "The ginkgo in the middle.", "导游先说中间的是银杏，再说明中间那棵树会变成金色。",
        ],
        reading: [
          "A class planted two flower beds of equal size. In one bed, every plant flowered in May. In the other, different plants flowered from May to August. The number of bees was about the same in May. In July, the second bed had many more bee visitors. The students thought a longer flowering season could help feed bees.",
          "Which result supported the students' idea?", ["More bees visited the second bed in July.", "Both beds were the same size.", "Every plant in the first bed flowered in May.", "The class planted only two beds."], "More bees visited the second bed in July.", "第二块花圃的花期更长，七月仍吸引更多蜜蜂；这为花期长能提供更久食物的推测提供证据。",
        ],
      },
    }),
    makeUnit({
      id: "g8a-u5", title: "What a Delicious Meal!", zh: "多么美味的一餐！",
      topic: "阅读烹饪说明、描述食材数量，并用 What 或 How 发出感叹。", color: "orange",
      words: [
        ["pepper", "胡椒；辣椒", "Grandpa added a little black pepper to the soup.", "爷爷在汤里加了一点黑胡椒。"],
        ["mix", "混合", "Mix the flour with the water until it is smooth.", "把面粉和水混合，搅到顺滑为止。"],
        ["bake", "烘烤", "Let's bake the bread after the oven is hot.", "烤箱热了以后咱们再烤面包吧。"],
        ["oven", "烤箱", "The vegetables need fifteen minutes in the oven.", "蔬菜需要在烤箱里烤十五分钟。"],
        ["pour", "倒；倾倒液体", "Please pour the milk slowly into the bowl.", "请慢慢把牛奶倒进碗里。"],
        ["flour", "面粉", "We put the flour in a jar to keep it dry.", "我们把面粉装在罐子里，免得受潮。"],
        ["boil", "煮沸；煮", "Boil the water before adding the noodles.", "水烧开之后再下面条。"],
        ["tablespoon", "一汤匙的量；汤匙", "Add one tablespoon of oil to the pan.", "往锅里加一汤匙油。"],
        ["ingredient", "食材；成分", "Lemon juice is the final ingredient in this sauce.", "柠檬汁是这款酱料最后加入的食材。"],
        ["instruction", "一条说明；指示", "Read each instruction before you start cooking.", "动手做之前先读每条烹饪说明。"],
        ["recipe", "食谱", "I wrote down the recipe after making the cake with Mum.", "和妈妈一起做完蛋糕后，我记下了食谱。"],
        ["mixture", "混合物", "The mixture became thicker when we added the flour.", "加了面粉后，混合物变稠了。"],
      ],
      patterns: [
        ["What a lovely smell the bread has!", "这面包闻起来多香啊！", "What a 加形容词和可数名词单数可构成感叹句。"],
        ["How quickly the soup cooled!", "汤凉得多快呀！", "How 后先接副词 quickly，再接主语和谓语。"],
        ["We need two cups of flour.", "我们需要两杯面粉。", "flour 不可数，可以用 two cups of 表示数量。"],
      ],
      tasks: {
        forms: [
          ["写出 tomato 的复数形式。Cut up three ___ before heating the pan.", "tomatoes", "tomato 的复数拼作 tomatoes。"],
          ["写出 mix 的名词形式（表示混合物）。Pour the ___ into the pan.", "mixture", "表示混合后得到的东西，可以用名词 mixture。"],
          ["写出 tablespoon 的复数。Use two ___ of oil for this dish.", "tablespoons", "two 后接可数名词复数，tablespoon 加 -s。"],
        ],
        grammar: [
          ["___ wonderful biscuits these are!", ["What", "What a", "How a", "What an"], "What", "biscuits 是可数名词复数，使用 What 加形容词和复数名词。"],
          ["___ nice the bread smells!", ["How", "What", "What a", "How a"], "How", "感叹的是形容词 nice，使用 How + 形容词 + 主语 + 谓语。"],
          ["___ eggs does the recipe ask for?", ["How many", "How much", "How long", "How often"], "How many", "eggs 是可数名词复数，询问数目用 How many。"],
        ],
        listening: [
          "Ari: Does the recipe call for two cups of flour? Lin: Just one cup. We need two eggs, though. Ari: Shall I get the butter from the fridge? Lin: No, leave it there. This recipe uses oil.",
          "Which ingredient do they need two of?", ["Eggs.", "Cups of flour.", "Tablespoons of butter.", "Cups of oil."], "Eggs.", "Lin 明确说 We need two eggs；面粉只要一杯，黄油不用。",
        ],
        reading: [
          "Kai's first pancakes were dark outside and still wet inside. He had used the highest heat because he was in a hurry. His aunt suggested a lower heat and a longer cooking time. Kai kept the same mixture for the second batch. This time the pancakes were golden and cooked all the way through.",
          "What did Kai change for the second batch?", ["The heat and cooking time.", "The amount of flour.", "The kind of mixture.", "The person doing the cooking."], "The heat and cooking time.", "第二次仍用同一份混合物，改的是降低火力并延长烹饪时间。",
        ],
      },
    }),
    makeUnit({
      id: "g8a-u6", title: "Plan for Yourself", zh: "为自己做计划",
      topic: "谈论职业、个人目标与改进计划，练习 be going to 和作宾语的不定式。", color: "purple",
      words: [
        ["engineer", "工程师", "My cousin hopes to become a railway engineer.", "我表姐希望成为一名铁路工程师。"],
        ["designer", "设计师", "The designer drew three new models for the display.", "设计师为展览绘制了三个新模型。"],
        ["director", "导演；主管", "The film director explained how she chose the locations.", "那位电影导演解释了她怎样选取景地。"],
        ["musician", "音乐家；乐手", "A musician at the station played a song for us.", "车站的一位乐手为我们演奏了一首歌。"],
        ["athlete", "运动员", "The young athlete keeps a training diary.", "这位年轻运动员坚持写训练日记。"],
        ["resolution", "决心；郑重的决定", "My New Year's resolution is to read for fifteen minutes every day.", "我的新年决心是每天看十五分钟书。"],
        ["achieve", "实现；达到目标", "We can achieve a big goal by taking small steps.", "我们可以一步一步实现大目标。"],
        ["physical", "身体的；体力的", "Walking to school gives me time for physical activity.", "步行上学给了我进行身体锻炼的时间。"],
        ["confident", "有信心的", "After two rehearsals, Bea felt confident about her talk.", "排练两次后，Bea 对自己的发言有了信心。"],
        ["wisely", "明智地", "Use your practice time wisely and take short breaks.", "明智地安排练习时间，并短暂休息一下。"],
        ["self-improvement", "自我提升", "I set aside an evening each week for self-improvement.", "我每周留出一个晚上用来自我提升。"],
        ["stick to", "坚持；遵守", "Try to stick to the study plan for a whole week.", "试着坚持学习计划一整周。"],
      ],
      patterns: [
        ["I am going to join the drawing club.", "我打算加入绘画社。", "be going to 加动词原形说明已经打算做的事。"],
        ["They hope to build a small robot.", "他们希望制作一个小机器人。", "hope 后可以用 to + 动词原形说明希望做的事。"],
        ["Is he going to practise on Saturday?", "他打算周六练习吗？", "be going to 的一般疑问句把相应的 be 动词提到句首。"],
      ],
      tasks: {
        forms: [
          ["写出 music 对应的职业名词。My uncle is a jazz ___.", "musician", "music 指音乐；演奏音乐的人叫 musician。"],
          ["用 be 的正确形式填空。They ___ going to start a school podcast.", "are", "主语 They 用 are，构成 are going to。"],
          ["写出 wise 对应的副词。We should use our money ___ to buy the parts.", "wisely", "用副词修饰 use；wise 加 -ly 变成 wisely。"],
        ],
        grammar: [
          ["Nora is going to ___ the poster tonight.", ["design", "designs", "designed", "designing"], "design", "be going to 后接动词原形表示计划。"],
          ["My cousin has decided ___ a cooking class next month.", ["to take", "take", "takes", "took"], "to take", "decide 后可以用不定式作宾语，表示决定做的事。"],
          ["— Is Tali going to try out for the team? — Yes, she ___.", ["is", "does", "did", "has"], "is", "用 Is 提问的 be going to 句型可用 Yes, she is 简答。"],
        ],
        listening: [
          "Eva: Are you still going to practise every morning, Dan? Dan: No. Before school is too busy. I will use the hall on Tuesdays and Thursdays after class. Eva: Are you training for the race in May? Dan: Yes. I hope to finish it without stopping.",
          "When does Dan plan to practise?", ["After class on Tuesdays and Thursdays.", "Every morning before school.", "On the morning of the race only.", "Every Saturday after lunch."], "After class on Tuesdays and Thursdays.", "Dan 放弃了每天早晨的计划，改为每周二、周四放学后在大厅练习。",
        ],
        reading: [
          "Arun wanted to learn photography, so he first tried to take fifty pictures every day. That was hard during the term, and by Friday he had stopped. The next week he chose one subject each day and took just three pictures. At the end of the month he could show how his pictures had improved.",
          "What helped Arun keep working toward his goal?", ["He set a smaller task for each day.", "He took more than fifty pictures every day.", "He pretended the term had ended.", "He changed his goal from photography to painting."], "He set a smaller task for each day.", "每天五十张难以坚持，后来改成每天选一个主题拍三张，才持续到月底。",
        ],
      },
    }),
    makeUnit({
      id: "g8a-u7", title: "When Tomorrow Comes", zh: "当明天到来",
      topic: "预测未来的交通、学习和科技生活，使用 will 及 There will be。", color: "blue",
      words: [
        ["prediction", "预测；预言", "Our teacher asked us to make one prediction about travel in 2050.", "老师让我们预测一下 2050 年的出行。"],
        ["traffic", "交通；路上车辆", "The traffic was slow near the hospital today.", "今天医院附近的车流很慢。"],
        ["technology", "技术；科技", "New technology helps the buses use less energy.", "新技术帮助公交车减少耗能。"],
        ["transport", "交通运输", "Better public transport could make the town quieter.", "更好的公共交通可能让镇子更安静。"],
        ["efficient", "有效率的", "The new machine is more efficient than the old model.", "新机器比旧款效率更高。"],
        ["researcher", "研究人员", "The researcher tested a small robot in the garden.", "那位研究人员在花园里测试了一台小机器人。"],
        ["robotics", "机器人技术", "My sister learned about robotics at the summer workshop.", "我姐姐在暑期活动里学习了机器人技术。"],
        ["industry", "行业；工业", "The transport industry is changing quickly.", "交通运输行业正在迅速变化。"],
        ["emergency", "紧急情况", "In an emergency, the screen shows a number to call.", "遇到紧急情况时，屏幕上会显示可拨打的号码。"],
        ["replace", "替代；替换", "The lab will replace the broken screen next week.", "实验室下周会换掉坏掉的屏幕。"],
        ["creativity", "创造力", "Building a model with old boxes takes creativity.", "用旧纸盒做模型需要创造力。"],
        ["valuable", "有价值的；珍贵的", "Your notes will be valuable to next year's team.", "你的笔记对明年的团队会很有价值。"],
      ],
      patterns: [
        ["More people will travel by electric bus.", "会有更多人乘电动公交车出行。", "will 加动词原形可以表达对未来的预测。"],
        ["There will be a workshop near the station.", "车站附近将会有一个工作坊。", "There will be 表示将来有某事或某物。"],
        ["Will this machine use less water?", "这台机器会少用一些水吗？", "一般疑问句把 Will 放在主语前。"],
      ],
      tasks: {
        forms: [
          ["写出 predict 的名词形式（一个预测）。Her ___ was about buses in the future.", "prediction", "predict 是动词，表示一个预测用 prediction。"],
          ["将 will not 写成缩略形式。I think the museum ___ close during the winter.", "won't", "will not 的缩写拼作 won't。"],
          ["使用 be 的正确形式。There will ___ new seats on the bus.", "be", "will 后用原形；There will be 是表示将来存在的结构。"],
        ],
        grammar: [
          ["I think the new tool will ___ us time.", ["save", "saves", "saved", "saving"], "save", "will 后的实义动词用原形，save time 表示节约时间。"],
          ["Next May, ___ a technology show in the city hall.", ["there will be", "there was", "there will have", "there have been"], "there will be", "Next May 表示将来；表示某事将会出现用 there will be。"],
          ["— Will the robot finish the work this evening? — No, it ___. It needs another day.", ["won't", "didn't", "isn't", "doesn't"], "won't", "以 Will 开头的问句，否定简答使用 No, it won't。"],
        ],
        listening: [
          "Nia: What do you think the buses will be like in ten years? Ali: They will use less energy. Nia: Will all of them drive themselves? Ali: Perhaps some will. I still think trained drivers will help in emergencies.",
          "What does Ali think drivers will still do?", ["Help in emergencies.", "Design every bus.", "Check everyone's ticket at each stop.", "Build new roads by themselves."], "Help in emergencies.", "Ali 认为有些公交或许会自动驾驶，但受过训练的司机仍会在紧急时提供帮助。",
        ],
        reading: [
          "A town is testing a small electric bus on a steep route. It charges at the library while passengers step on and off. During the first month, people sat on it but asked for an earlier service. The town will now run the first bus thirty minutes earlier. Engineers will monitor both energy use and the number of riders.",
          "What will change because of passengers' comments?", ["The time of the first bus.", "The place where the bus charges.", "The kind of energy the bus uses.", "The location of the library."], "The time of the first bus.", "乘客希望能更早乘车，因此首班车会提前三十分钟。",
        ],
      },
    }),
    makeUnit({
      id: "g8a-u8", title: "Let's Communicate!", zh: "一起好好沟通！",
      topic: "在面对面或线上交流中表达观点，用 if 条件从句说明可采取的行动。", color: "teal",
      words: [
        ["communication", "沟通；交流", "Clear communication kept both teams on the right path.", "清晰的沟通让两个团队都走在正确的路线上。"],
        ["rehearsal", "排练", "We arranged a short rehearsal for the speech after school.", "我们安排放学后对演讲做一次简短排练。"],
        ["argue", "争论", "We sometimes argue about the plan but agree on the goal.", "我们有时会就计划争论，但目标一致。"],
        ["prefer", "更喜欢；宁愿", "I prefer to ask difficult questions in person.", "我更愿意当面问难以开口的问题。"],
        ["expression", "表情；表达方式", "Her expression changed when she saw the final picture.", "看到最后一张图时，她的表情变了。"],
        ["detail", "细节", "The message left out one important detail.", "这条消息遗漏了一个重要细节。"],
        ["nervous", "紧张的", "I was nervous before speaking in front of the class.", "在全班面前讲话前我很紧张。"],
        ["listener", "听者；听众", "A good listener gives others time to finish speaking.", "好的倾听者会给别人把话说完的时间。"],
        ["sincere", "真诚的", "A sincere apology can help start a new conversation.", "真诚的道歉有助于开启新的交谈。"],
        ["reasonable", "合理的", "Asking for one more day seemed reasonable to everyone.", "大家都觉得多要一天时间是合理的。"],
        ["trust", "信任", "Trust grows when people keep their promises.", "人们遵守承诺，信任就会逐渐建立。"],
        ["misunderstanding", "误会", "One short phone call cleared up the misunderstanding.", "一次简短的通话消除了这场误会。"],
      ],
      patterns: [
        ["If you ask politely, she will explain the rule.", "如果你问得礼貌，她就会解释那条规则。", "谈论未来可能发生的情况时，if 从句用一般现在时，主句可用 will。"],
        ["If the message is unclear, ask for more details.", "如果消息不清楚，就问更多细节。", "条件从句后面可以接祈使句，直接提出建议。"],
        ["You can call me if the meeting time changes.", "如果会面时间变了，你可以给我打电话。", "if 从句也可位于主句后；主句可用情态动词 can。"],
      ],
      tasks: {
        forms: [
          ["写出 listen 对应的名词（指倾听的人）。A good ___ does not interrupt.", "listener", "动作由 listen 表达，做听者的人称为 listener。"],
          ["写出 sincere 的副词。She apologized ___ to the other team.", "sincerely", "用副词 sincerely 修饰 apologized，说明道歉的态度。"],
          ["用 change 的一般现在时填空。If the plan ___, I will send you a voice message.", "changes", "if 从句用一般现在时；单数主语 the plan 搭配 changes。"],
        ],
        grammar: [
          ["If Leo ___ the address, he will get there on time.", ["checks", "will check", "checked", "checking"], "checks", "这是实际可能发生的未来条件，if 从句用一般现在时；Leo 是第三人称单数。"],
          ["___ you need my notes, send me a message.", ["If", "Until", "Although", "So that"], "If", "需要笔记是发消息的条件，常用 If 引出这个条件。"],
          ["If the instruction is confusing, what is the clearest response?", ["Could you show me an example?", "I enjoy reading after dinner.", "I will never ask a question.", "The example must be confusing too."], "Could you show me an example?", "请求对方给一个例子能直接帮助澄清难懂的指令。"],
        ],
        listening: [
          "Hao: I thought the rehearsal started at five. Bea: The notice said four, but it didn't say which room. Hao: I'll ask Mr Lee. Bea: If he's not in his office, send him a text. Don't tell the whole group until we know the room.",
          "What should Hao do if Mr Lee is away from his office?", ["Send him a text.", "Tell the group it starts at five.", "Wait in the first room he sees.", "Cancel the rehearsal."], "Send him a text.", "Bea 用 If 说明条件：老师不在办公室，就给老师发文字消息。",
        ],
        reading: [
          "Jo wrote ‘Fine’ in a group chat after a teammate changed their topic. The teammate thought Jo was angry. The next day, Jo said she had been on the bus and had only a moment to reply. She liked the new topic. Both students decided to ask questions before guessing what a short message meant.",
          "What caused the misunderstanding?", ["The teammate guessed the feeling behind a short reply.", "Jo had refused to accept the new topic.", "The team had lost all its messages.", "Two different teammates had chosen the same topic."], "The teammate guessed the feeling behind a short reply.", "同伴把简短的 Fine 理解成生气，后来才知道 Jo 只是没时间长聊。",
        ],
      },
    }),
  ];

  register("8A", units, [
    { label: "人民教育出版社初中英语八年级上册配套目录", url: "https://www.pep.com.cn/zslth/yyptzy/czyy/8s/" },
    { label: "新版八上分单元词目参考", url: "https://julebu.co/learn/textbook/renjiao/8a/" },
  ]);
})();
