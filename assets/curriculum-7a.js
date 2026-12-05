(() => {
  "use strict";
  const { makeUnit, register } = window.primaryPractice;
  const units = [
    makeUnit({
      id: "g7a-starter1", label: "Starter Unit 1", title: "Hello!", zh: "初次问好",
      topic: "礼貌开启对话，听辨名字的字母拼写。主题复习词有 morning、letter。", color: "mint",
      words: [
        ["greet", "向……问好（g 开头）", "We greet our new neighbour at the gate.", "我们在门口向新邻居问好。"],
        ["everyone", "每个人（以 one 结尾）", "Everyone has a name card.", "每个人都有一张姓名卡。"],
        ["start", "开始（以 st 开头）", "Let's start our lesson with a song.", "我们唱首歌开始这堂课吧。"],
        ["conversation", "交谈；谈话（c 开头的名词）", "Our conversation begins with a smile.", "我们微笑着开始交谈。"],
        ["spell", "用字母拼写", "I can spell my English name.", "我能拼写自己的英文名字。"],
        ["bell", "铃；铃声", "The bell rings at eight.", "八点钟铃响了。"],
        ["unit", "教材的单元", "Our first unit is about greetings.", "我们的第一单元讲问候语。"],
        ["section", "章节中的部分（s 开头）", "Read the short section in blue.", "读一读蓝色的那一小节。"],
        ["morning", "早晨", "I wave to Mei every morning.", "我每天早晨向梅挥手。"],
        ["letter", "字母（单数）", "The last letter of Ben is n.", "Ben 的最后一个字母是 n。"]
      ],
      patterns: [
        ["How do you spell your name?", "你怎样拼写自己的名字？", "用 How do you spell ... 询问拼写。"],
        ["Let us start the conversation.", "让我们开始交谈吧。", "let 后面用宾格 us，再接动词原形。"],
        ["It is nice to meet everyone.", "很高兴见到大家。", "It is nice to ... 表达做某事令人愉快。"]
      ],
      tasks: {
        forms: [
          ["把 I am 缩写成一个词。", "I'm", "用撇号代替 am 的 a。"],
          ["写出 letter 的复数。", "letters", "letter 是可数名词，复数加 s。"],
          ["写出与 your 对应的主格代词。", "you", "your 表示“你的”，对应的主格是 you。"]
        ],
        grammar: [
          ["Everyone ___ ready to begin.",["is", "am", "are"],"is", "everyone 作主语时，be 用 is。"],
          ["Can you ___ your name slowly?",["spells", "spelling", "spell"],"spell", "can 后接动词原形。"],
          ["It is nice to meet ___, Sam.",["yours", "you", "your"],"you", "meet 后面用宾格 you 表示“你”。"]
        ],
        listening: ["Hello! Is your name Sue? No, it's Su. How do you spell that? S, U. Thanks, Su!","这位新同学怎样拼自己的名字？",["S-O-O","S-U-N","S-U","S-U-E"],"S-U","她先纠正 Sue，再逐个说出 S、U。"],
        reading: ["On his first morning, Kai makes three name cards. He keeps one and gives the other two to new friends. Each friend writes a name on a card, and Kai reads both names aloud.","Why can Kai read two new names?",["He reads a list on the wall.","He hears both names in a song.","His friends write them on the cards.","A teacher tells him both names."],"His friends write them on the cards.","两个新朋友分别在卡片上写名，凯据此朗读。"],
      },
    }),
    makeUnit({
      id: "g7a-starter2", label: "Starter Unit 2", title: "Keep Tidy!", zh: "保持整洁",
      topic: "辨认学习用品，描述物品的颜色和位置。主题复习词有 cap、trousers、tidy、under、ruler、glasses。", color: "blue",
      words: [
        ["bottle", "瓶子", "My green bottle stands beside the clock.", "我的绿瓶子立在钟旁边。"],
        ["eraser", "橡皮（e 开头）", "I keep an eraser in the small pocket.", "我把一块橡皮放在小口袋里。"],
        ["key", "钥匙", "This key opens the red box.", "这把钥匙能打开那个红盒子。"],
        ["cap", "有帽檐的便帽", "His blue cap hangs by the door.", "他的蓝色便帽挂在门旁。"],
        ["trousers", "长裤（英式复数词）", "These trousers have deep pockets.", "这条长裤的口袋很深。"],
        ["tidy", "整洁的（t 开头）", "The top of her desk is tidy.", "她的桌面很整洁。"],
        ["thing", "东西；物品（t 开头）", "Put one thing in each box.", "每个盒子里放一样东西。"],
        ["under", "在……正下方", "The red ruler is under my chair.", "红尺子在我的椅子下面。"],
        ["ruler", "直尺", "I draw a straight line with my ruler.", "我用直尺画一条直线。"],
        ["glasses", "眼镜（复数）", "My glasses are on the shelf.", "我的眼镜在架子上。"]
      ],
      patterns: [
        ["Where are the blue keys?", "蓝色的钥匙在哪儿？", "keys 是复数，问位置用 Where are ...。"],
        ["There is an eraser in my pencil case.", "我的笔袋里有一块橡皮。", "eraser 以元音音素开头，用 an。"],
        ["The cap is under the desk.", "便帽在课桌下面。", "under the desk 表示在课桌下面。"]
      ],
      tasks: {
        forms: [
          ["写出 key 的复数。", "keys", "元音字母加 y 结尾，直接加 s。"],
          ["补全复数代词：My glasses are here. ___ are clean.", "They", "代替复数 glasses 作主语用 they。"],
          ["写出 bottle 的复数。", "bottles", "bottle 末尾直接加 s。"]
        ],
        grammar: [
          ["I have ___ orange eraser.",["an", "a", "two"],"an", "orange 以元音音素开头，修饰单数 eraser。"],
          ["Where ___ your trousers?",["is", "am", "are"],"are", "trousers 在这里作复数主语。"],
          ["两支笔都在盒子里面：The pens are ___ the box.",["behind", "in", "under"],"in", "in 表示在内部。"]
        ],
        listening: ["Is the key under your cap, Ray? No, that's my coin. Look in the green bottle. Oh, there's the key!","他们最后在哪里找到钥匙？",["盒子里","架子上","绿瓶子里","便帽下"],"绿瓶子里","帽子下是硬币，最后一句确认钥匙在绿瓶里。"],
        reading: ["A sign on Mei's desk says “For everyone”. Below it is a box of rulers. Her own red ruler stays in her bag. When a new classmate needs a ruler, Mei points to the box.","Which ruler does Mei keep for herself?",["The green one under the desk.","The blue one on the sign.","The red one in her bag.","The longest one in the box."],"The red one in her bag.","盒中用品可以共用，梅自己的红尺放在包里。"],
      },
    }),
    makeUnit({
      id: "g7a-starter3", label: "Starter Unit 3", title: "Welcome!", zh: "欢迎来农场",
      topic: "在庭院和农场辨认动物，询问种类和数量。主题复习词有 sheep、rabbit、plant、farm、baby。", color: "teal",
      words: [
        ["yard", "院子（y 开头）", "Two white hens live in our yard.", "我们院子里养着两只白母鸡。"],
        ["goose", "鹅（单数）", "A goose walks slowly past the gate.", "一只鹅慢慢走过大门。"],
        ["sheep", "绵羊", "We can see five sheep on the hill.", "我们能看到山上有五只绵羊。"],
        ["rabbit", "兔子（r 开头）", "Our rabbit likes fresh leaves.", "我们的兔子喜欢新鲜叶子。"],
        ["plant", "植物（p 开头）", "I put a small plant near the window.", "我把一株小植物放在窗户旁。"],
        ["farm", "农场", "My aunt works on a farm.", "我姑姑在一个农场工作。"],
        ["count", "数数；清点", "Please count the eggs in the basket.", "请数数篮子里的鸡蛋。"],
        ["another", "又一；另一（后接单数）", "Here comes another brown duck.", "又来了一只棕色的鸭子。"],
        ["carrot", "胡萝卜", "The rabbit holds a carrot.", "兔子抱着一根胡萝卜。"],
        ["baby", "幼小的；婴儿", "The baby goat stays near its mother.", "小山羊待在妈妈身边。"]
      ],
      patterns: [
        ["How many geese can you see?", "你能看见多少只鹅？", "how many 后接可数名词复数 geese。"],
        ["Those sheep are near the gate.", "那些绵羊在大门附近。", "sheep 单复数同形，those 提示复数。"],
        ["This is another baby rabbit.", "这是另一只小兔子。", "another 后接单数名词。"]
      ],
      tasks: {
        forms: [
          ["写出 goose 的复数。", "geese", "goose 的复数变元音，写作 geese。"],
          ["写出 sheep 的复数。", "sheep", "sheep 单复数同形。"],
          ["写出 baby 的复数。", "babies", "辅音字母加 y 结尾，去 y 加 ies。"]
        ],
        grammar: [
          ["How ___ rabbits are in the yard?",["many", "much", "old"],"many", "rabbits 是复数可数名词，询问数量用 how many。"],
          ["___ are geese over there.",["That", "This", "Those"],"Those", "远处且为复数，要用 those。"],
          ["Can you see another ___?",["ducks", "goose", "geese"],"goose", "another 修饰单数可数名词。"]
        ],
        listening: ["How many rabbits can you see, May? Three near the wall. Look behind the box! Oh, one more. That makes four.","他们一共看到了几只兔子？",["一只","五只","四只","三只"],"四只","墙边三只加上盒后面的一只，一共四只。"],
        reading: ["On the farm, Wei counts six white birds. Two of them have long necks and swim in the pond. His aunt tells him those two are geese. The other birds are hens under a tree.","How many hens does Wei count?",["Six.","Eight.","Four.","Two."],"Four.","六只鸟中有两只是鹅，其余四只是母鸡。"],
      },
    }),
    makeUnit({
      id: "g7a-u1", label: "Unit 1", title: "You and Me", zh: "你和我",
      topic: "交换姓名、年级和兴趣信息，用 be 动词介绍新朋友。", color: "mint",
      words: [
        ["classmate", "同班同学（一个词）", "My new classmate sits near the window.", "班里新来的同学坐在窗边。"],
        ["grade", "年级", "Our school has three classes in each grade.", "我们学校每个年级有三个班。"],
        ["country", "国家（c 开头）", "Which country is your cousin from?", "你表弟来自哪个国家？"],
        ["mistake", "错误（m 开头的名词）", "I see a mistake on my name card.", "我发现我的姓名卡上有个错误。"],
        ["hobby", "业余爱好", "Flying kites is my favourite hobby.", "放风筝是我最喜欢的爱好。"],
        ["guitar", "吉他", "Lea plays the guitar after supper.", "莉娅晚饭后弹吉他。"],
        ["tennis", "网球运动", "I play tennis with my cousin.", "我和表哥打网球。"],
        ["twin", "双胞胎中的一个", "Mia and her twin brother both love music.", "米娅和她的双胞胎兄弟都喜爱音乐。"],
        ["information", "信息（不可数名词）", "Write your contact information here.", "请在这里写下你的联系方式。"],
        ["full", "完整的；全部的", "Please write your full name on the form.", "请在表格上写下你的全名。"]
      ],
      patterns: [
        ["We are in the same grade.", "我们在同一个年级。", "we 和 are 搭配，the same 表示相同。"],
        ["My new friend is from Singapore.", "我的新朋友来自新加坡。", "be from 表示来自某地。"],
        ["What is your favourite hobby?", "你最喜欢的爱好是什么？", "用 what 询问爱好的具体内容。"]
      ],
      tasks: {
        forms: [
          ["写出 country 的复数。", "countries", "辅音字母加 y 结尾，去 y 加 ies。"],
          ["写出 hobby 的复数。", "hobbies", "词尾辅音字母后的 y 变 i 再加 es。"],
          ["把 we are 缩写成一个词。", "we're", "用撇号代替 are 中的 a。"]
        ],
        grammar: [
          ["Leo and I ___ classmates.",["are", "is", "am"],"are", "Leo and I 指两个人，be 用 are。"],
          ["My sister plays ___ guitar after school.",["a pair of", "many", "the"],"the", "表示弹奏这种乐器用 play the guitar。"],
          ["Where ___ your new friend from?",["are", "is", "am"],"is", "主语 your new friend 是单数，be 用 is。"]
        ],
        listening: ["Are you from London, Beth? I live there now, but I'm from Sydney. Do you play tennis there? Yes, every Friday.","Beth 说自己来自哪里？",["悉尼","伦敦","新加坡","北京"],"悉尼","她现在住在伦敦，说自己来自悉尼。"],
        reading: ["The cards on the wall show our hobbies. Jo's card has a tennis ball on it. My card shows a kite. At lunch Jo asks me to teach her to fly one. We agree to meet on Saturday.","What does Jo want to learn?",["How to fly a kite.","How to play tennis.","How to draw a ball.","How to write a lunch menu."],"How to fly a kite.","Jo 请叙述者教她放风筝，one 指前面提到的 kite。"],
      },
    }),
    makeUnit({
      id: "g7a-u2", label: "Unit 2", title: "We're Family!", zh: "我们是一家人",
      topic: "从家庭照片和周末活动中理清亲属关系，练习所有格。", color: "pink",
      words: [
        ["husband", "丈夫", "My aunt's husband is a baker.", "我姑姑的丈夫是面包师。"],
        ["son", "儿子", "Their son makes soup on Sundays.", "他们的儿子星期天做汤。"],
        ["grandparent", "祖父母或外祖父母中的一位", "My youngest grandparent lives near our school.", "我祖辈中最年轻的一位住在学校附近。"],
        ["grandchild", "孙辈中的一个", "Each grandchild gets a photo of the family.", "每个孙辈都得到一张全家福。"],
        ["member", "成员", "Every member of my family cooks something.", "我们每个家庭成员都做一道菜。"],
        ["activity", "活动（a 开头的可数名词）", "Our favourite outdoor activity is cycling.", "我们最喜欢的户外活动是骑车。"],
        ["together", "一起", "My cousins and I sing together.", "我和表兄妹们一起唱歌。"],
        ["spend", "花费（时间或金钱，s 开头）", "We spend Sunday mornings with Grandpa.", "我们星期天早上和爷爷一起度过。"],
        ["chess", "国际象棋", "Grandma teaches us chess on Fridays.", "奶奶每周五教我们下国际象棋。"],
        ["laugh", "发笑；笑出声", "Dad's stories make us laugh.", "爸爸的故事逗得我们大笑。"]
      ],
      patterns: [
        ["Whose hat is on the table?", "桌上的帽子是谁的？", "whose 询问物品归属。"],
        ["My parents play chess together.", "我的父母一起下棋。", "parents 是复数，动词用 play。"],
        ["This is my uncle's fishing hat.", "这是我叔叔的钓鱼帽。", "单数 uncle 后加 's 表示所属。"]
      ],
      tasks: {
        forms: [
          ["写出 grandchild 的复数。", "grandchildren", "child 的复数为 children，合成词也这样变化。"],
          ["写出 activity 的复数。", "activities", "辅音字母加 y 结尾，复数去 y 加 ies。"],
          ["写出 laugh 的第三人称单数形式。", "laughs", "一般现在时单三形式加 s。"]
        ],
        grammar: [
          ["The boy is my ___ son. His father is my uncle.",["uncle's", "uncles", "uncle"],"uncle's", "单数名词 uncle 表示所属时用 uncle's。"],
          ["My little sister ___ a red hat.",["have", "having", "has"],"has", "sister 是第三人称单数，have 变为 has。"],
          ["___ racket is this? It's my father's.",["Where", "Whose", "Who"],"Whose", "回答给出拥有者，应用 whose 提问。"]
        ],
        listening: ["Is that your brother in the photo? No, he's my aunt's son. Do you two play chess together? Yes, nearly every weekend.","照片中的男孩和说话者是什么关系？",["表亲或堂亲","亲兄弟","叔侄","爷孙"],"表亲或堂亲","姑姨等亲属的儿子是 cousin，排除亲兄弟。"],
        reading: ["Grandma keeps a little notebook beside the chessboard. After each game, the winner writes one good move in it. Today my younger sister wins for the first time and adds a line.","Why does the sister write in the notebook?",["She wins today's game.","It is her birthday.","She loses a chess piece.","Grandma gives her homework."],"She wins today's game.","每局的获胜者记一手好棋，妹妹今天第一次获胜。"],
      },
    }),
    makeUnit({
      id: "g7a-u3", label: "Unit 3", title: "My School", zh: "我的学校",
      topic: "读校园平面图，使用方位短语和 there be 介绍设施。", color: "blue",
      words: [
        ["building", "建筑物；楼房", "The tallest building has a science room.", "最高的那栋楼里有一间科学教室。"],
        ["hall", "大厅；礼堂", "We practise our school song in the hall.", "我们在礼堂练唱校歌。"],
        ["gym", "体育馆（g 开头的短词）", "The gym opens after lunch.", "体育馆在午饭后开放。"],
        ["field", "场地；田地（f 开头）", "Two teams share the sports field.", "两支队伍共用运动场。"],
        ["office", "办公室", "Our coach works in the office next to the gym.", "我们教练在体育馆旁的办公室办公。"],
        ["locker", "储物柜（可上锁）", "I leave my coat in my locker.", "我把外套留在自己的储物柜里。"],
        ["drawer", "抽屉", "I keep spare pens in the top drawer.", "我把备用笔放在最上面的抽屉里。"],
        ["corner", "角落", "There is a reading corner by the window.", "窗边有个阅读角。"],
        ["notice", "通知；公告（n 开头）", "A notice on the door gives the new opening time.", "门上的公告写着新的开放时间。"],
        ["flag", "旗帜", "Our school flag is blue and white.", "我们的校旗是蓝白相间的。"]
      ],
      patterns: [
        ["There is a gym behind the hall.", "礼堂后面有一个体育馆。", "there is 后接单数名词。"],
        ["Two lockers are beside the entrance.", "入口旁有两个储物柜。", "beside 表示就在……旁边。"],
        ["Is there a library across from the field?", "运动场对面有图书馆吗？", "将 is 移到 there 前面构成一般疑问句。"]
      ],
      tasks: {
        forms: [
          ["写出 library 的复数。", "libraries", "辅音字母加 y 结尾，去 y 加 ies。"],
          ["写出 box 的复数。", "boxes", "以 x 结尾的名词一般加 es。"],
          ["写出 building 的复数。", "buildings", "building 是可数名词，复数加 s。"]
        ],
        grammar: [
          ["There ___ two halls near the gate.",["are", "is", "am"],"are", "two halls 是复数，用 are。"],
          ["The library is across ___ the gym.",["with", "at", "from"],"from", "across from 表示在……对面。"],
          ["___ there a screen in the room?",["Do", "Is", "Are"],"Is", "单数 a screen 与 is 搭配，一般疑问句用 Is there ...。"]
        ],
        listening: ["Where is the music room, Lei? It's in the building behind the gym. Behind the hall? No, behind the gym, on the first floor.","音乐教室在哪栋楼？",["体育馆后面的楼","礼堂后面的楼","礼堂对面的楼","体育馆左边的楼"],"体育馆后面的楼","Lei 重复强调 behind the gym，排除了对方猜的礼堂。"],
        reading: ["A visitor starts at the gate. The hall is ahead and the gym is to the right. A notice on the hall says the school show has moved to the gym. The visitor is here for the show.","Where should the visitor go?",["To the gym.","To the hall.","To the office.","To the gate again."],"To the gym.","门口的公告说明演出已改在体育馆。"],
      },
    }),
    makeUnit({
      id: "g7a-u4", label: "Unit 4", title: "My Favourite Subject", zh: "我最喜欢的学科",
      topic: "谈论课程与偏好，用 because 解释喜欢某学科的原因。", color: "purple",
      words: [
        ["biology", "生物学", "In biology we look at a leaf through a lens.", "生物课上我们用放大镜看叶子。"],
        ["geography", "地理学", "We find the island on a map in geography.", "地理课上我们在地图上找那座岛。"],
        ["history", "历史（学科）", "Our history project is about an old bridge.", "我们的历史项目研究一座古桥。"],
        ["boring", "令人厌倦的（形容事物）", "Copying the same list is boring.", "反复抄同一份清单很乏味。"],
        ["useful", "有用的", "Learning to read maps is useful.", "学习看地图很有用。"],
        ["exciting", "令人兴奋的（形容事物）", "I find the new science project exciting.", "我觉得这个新科学项目很令人兴奋。"],
        ["reason", "理由；原因（r 开头）", "Can you give a reason for your choice?", "你能说说选择它的理由吗？"],
        ["remember", "记住（r 开头）", "I use a rhyme to remember long words.", "我用押韵的歌谣记长单词。"],
        ["instrument", "乐器；仪器", "Each student chooses a musical instrument.", "每个学生选一种乐器。"],
        ["scientist", "科学家", "A scientist showed our class a water sample.", "一位科学家给我们班看了一份水样。"]
      ],
      patterns: [
        ["Why do you enjoy geography?", "你为什么喜欢地理？", "why 询问原因，一般现在时用 do 提问。"],
        ["I like biology because I enjoy observing plants.", "我喜欢生物，因为我喜欢观察植物。", "because 引出原因，enjoy 后接动词的 ing 形式。"],
        ["My sister finds history interesting.", "我姐姐觉得历史很有趣。", "find 加宾语和形容词，表示觉得某物怎么样。"]
      ],
      tasks: {
        forms: [
          ["写出 science 中表示“科学家”的同根名词。", "scientist", "science 表示科学，scientist 表示科学家。"],
          ["写出 teach 的第三人称单数形式。", "teaches", "teach 以 ch 结尾，第三人称单数加 es。"],
          ["写出 study 的第三人称单数形式。", "studies", "study 去 y 加 ies。"]
        ],
        grammar: [
          ["I like music ___ I can try different instruments.",["because", "but", "or"],"because", "后半句给出喜欢音乐的理由。"],
          ["Why ___ Kai enjoy history?",["do", "is", "does"],"does", "主语 Kai 是第三人称单数，实义动词前用 does 提问。"],
          ["The map is hard to read, ___ Lin still likes geography.",["or", "but", "because"],"but", "前后意思转折，用 but。"]
        ],
        listening: ["Is history your favourite subject, Bo? I like it, but geography is my favourite. Why? I love using maps to plan trips.","Bo 最喜欢地理的原因是什么？",["他喜欢用地图规划旅行。","他喜欢研究古桥。","他想记录植物生长。","他想制作乐器。"],"他喜欢用地图规划旅行。","他解释说 I love using maps to plan trips。"],
        reading: ["Mina thinks biology is all about long words. Then her teacher gives each pair a seed. Mina draws hers every morning. When a tiny leaf appears, she wants to find out what will happen next.","What makes Mina interested in biology?",["Watching the seed change.","Copying long words.","Winning a drawing prize.","Reading a map with her partner."],"Watching the seed change.","她观察种子发芽，看到小叶片后想继续探究。"],
      },
    }),
    makeUnit({
      id: "g7a-u5", label: "Unit 5", title: "Fun Clubs", zh: "有趣的社团",
      topic: "说明能做的事，从时间、兴趣和能力选择社团。", color: "orange",
      words: [
        ["club", "俱乐部；社团", "Our book club meets near the library.", "我们的读书社在图书馆附近聚会。"],
        ["join", "加入（组织）", "Can I join the chess club this term?", "这学期我可以加入国际象棋社吗？"],
        ["choose", "选择（动词原形，ch 开头）", "We choose one club for Friday afternoons.", "我们为星期五下午选一个社团。"],
        ["drama", "戏剧（d 开头）", "Our drama group needs a new actor.", "我们的戏剧小组需要一名新演员。"],
        ["violin", "小提琴", "My violin fits in this black case.", "我的小提琴能放进这个黑盒子。"],
        ["drum", "鼓", "The big drum makes a deep sound.", "那面大鼓发出低沉的声音。"],
        ["ability", "能力（a 开头的名词）", "Her ability to tell stories makes us smile.", "她讲故事的本领带给我们欢笑。"],
        ["paint", "用颜料画", "We paint birds on old boxes.", "我们在旧盒子上画鸟。"],
        ["collect", "收集（c 开头的动词）", "They collect fallen leaves for their project.", "他们为项目收集落叶。"],
        ["insect", "昆虫", "Can you name the insect on this leaf?", "你能说出这片叶子上的昆虫叫什么吗？"]
      ],
      patterns: [
        ["Which club would you like to join?", "你想加入哪个社团？", "would like 后接带 to 的不定式。"],
        ["She can play the violin very well.", "她小提琴拉得很好。", "can 后接动词原形 play。"],
        ["We are interested in watching birds.", "我们对观察鸟类感兴趣。", "be interested in 后可接动名词。"]
      ],
      tasks: {
        forms: [
          ["写出 swim 的 ing 形式。", "swimming", "重读闭音节结尾，双写 m 加 ing。"],
          ["写出 ability 的复数。", "abilities", "以辅音字母加 y 结尾，去 y 加 ies。"],
          ["把 cannot 缩写成一个词。", "can't", "cannot 的缩写用撇号写成 can't。"]
        ],
        grammar: [
          ["Kai can ___ insects in the garden.",["find", "finds", "finding"],"find", "情态动词 can 后用动词原形。"],
          ["Would you like ___ our reading club?",["joining", "joins", "to join"],"to join", "would like to do 表示想做某事。"],
          ["The twins are interested ___ drama.",["on", "in", "for"],"in", "be interested in 是固定搭配。"]
        ],
        listening: ["Do you want to join the music club, Flo? I play the drums, but it meets on my busiest day. I'll join the nature club on Sunday instead.","Flo 最后选了哪个社团？",["自然社","音乐社","戏剧社","读书社"],"自然社","她会打鼓，但因为时间冲突改选周日的自然社。"],
        reading: ["The art club meets on Mondays. The drama club meets on Fridays. Nell plays a tree in the school show on Friday, so she cannot attend a club that day. She wants to learn to paint scenery for the next show.","Which club fits Nell's plan?",["The Monday art club.","The Friday drama club.","A daily running club.","A Friday music club."],"The Monday art club.","她周五要演出，而周一的美术社能让她学习画舞台布景。"],
      },
    }),
    makeUnit({
      id: "g7a-u6", label: "Unit 6", title: "A Day in the Life", zh: "生活中的一天",
      topic: "读作息表，用时间和频度表达说明日常活动。", color: "teal",
      words: [
        ["quarter", "一刻钟；四分之一", "A quarter of an hour is enough for a short walk.", "一刻钟够散一会儿步。"],
        ["shower", "淋浴（sh 开头）", "I take a shower after basketball practice.", "篮球训练后我洗淋浴。"],
        ["brush", "刷；用刷子清洁", "I brush my teeth before breakfast.", "我早饭前刷牙。"],
        ["tooth", "牙齿（单数）", "My little brother has lost a tooth.", "我弟弟掉了一颗牙。"],
        ["usually", "通常（u 开头）", "I usually leave home at seven.", "我通常七点出门。"],
        ["reporter", "记者（r 开头）", "A school reporter asks about our lunchtime activities.", "一名校园记者询问我们的午间活动。"],
        ["homework", "家庭作业（不可数）", "Ari finishes his homework before dinner.", "阿里晚饭前做完家庭作业。"],
        ["routine", "常规；例行事务", "Making the bed is part of my morning routine.", "整理床铺是我早晨的例行事务之一。"],
        ["housework", "家务劳动（一个不可数名词）", "We share the housework on Saturdays.", "我们星期六分担家务。"],
        ["break", "课间休息（b 开头）", "I take a short walk during the morning break.", "上午课间我会散一小会儿步。"]
      ],
      patterns: [
        ["What time does the first lesson start?", "第一节课几点开始？", "what time 询问具体时刻，单数主语用 does。"],
        ["Our train leaves at a quarter past eight.", "我们的火车八点一刻开。", "a quarter past eight 是 8:15。"],
        ["She usually brushes her teeth before breakfast.", "她通常在早饭前刷牙。", "usually 放在实义动词前，she 对应 brushes。"]
      ],
      tasks: {
        forms: [
          ["写出 tooth 的复数。", "teeth", "tooth 的复数改变内部元音，变成 teeth。"],
          ["写出 brush 的第三人称单数形式。", "brushes", "以 sh 结尾，单三加 es。"],
          ["写出 finish 的第三人称单数形式。", "finishes", "以 sh 结尾，单三加 es。"]
        ],
        grammar: [
          ["The bus leaves ___ ten past six.",["at", "in", "on"],"at", "表示具体钟点用 at。"],
          ["My brother usually ___ his homework at five.",["do", "doing", "does"],"does", "主语 brother 为第三人称单数，do 变 does。"],
          ["A quarter to eight means ___.",["8:45", "7:45", "8:15"],"7:45", "to 表示离下一个整点还差多久，离八点差十五分钟是七点四十五。"]
        ],
        listening: ["When do we meet, Wen? At a quarter past seven. But the first bus leaves at seven ten! That's fine. We're taking the one at seven twenty.","他们计划乘哪班车？",["7:20","7:10","7:15","7:45"],"7:20","约见时间是七点一刻，实际要乘的是七点二十的车。"],
        reading: ["Jun used to look for his books every morning. Now he packs his bag before he goes to bed. In the morning he has an extra ten minutes, so he walks his little sister to her classroom.","How does Jun save time in the morning?",["He packs his bag the night before.","His sister carries his books.","He skips breakfast.","His school starts later."],"He packs his bag the night before.","他把收书包改在前一晚，第二天早晨便空出十分钟。"],
      },
    }),
    makeUnit({
      id: "g7a-u7", label: "Unit 7", title: "Happy Birthday!", zh: "生日快乐",
      topic: "谈论生日日期、庆祝安排和购物价格。", color: "pink",
      words: [
        ["celebrate", "庆祝（c 开头的动词）", "We celebrate Mum's birthday with a picnic.", "我们用野餐庆祝妈妈的生日。"],
        ["surprise", "惊喜（s 开头的名词）", "The hand-painted card was a lovely surprise.", "那张手绘贺卡是个美好的惊喜。"],
        ["sale", "特价销售", "There is a sale on balloons today.", "今天气球特价销售。"],
        ["total", "总数；总额（t 开头）", "The total on our bill is thirty yuan.", "我们账单的总额是三十元。"],
        ["price", "价格", "The price of the small cake is on the card.", "小蛋糕的价格写在卡片上。"],
        ["balloon", "气球", "A yellow balloon hangs above the chairs.", "一只黄色气球挂在椅子上方。"],
        ["chocolate", "巧克力", "We put a little chocolate on each cake.", "我们在每个蛋糕上放了一点巧克力。"],
        ["list", "清单", "I add candles to the shopping list.", "我把蜡烛加到购物清单上。"],
        ["meaningful", "有意义的（m 开头）", "Helping at the garden made her birthday meaningful.", "在花园帮忙让她的生日过得很有意义。"],
        ["blow", "吹（动词原形）", "Take a deep breath before you blow out the candles.", "吹灭蜡烛前先深吸一口气。"]
      ],
      patterns: [
        ["When is your father's birthday?", "你父亲的生日是哪天？", "when 问日期或时间；father's 表示父亲的。"],
        ["Her birthday is on the twelfth of May.", "她的生日是五月十二日。", "具体日期前用 on，日用序数词。"],
        ["How much are these balloons?", "这些气球多少钱？", "how much 问价格，these balloons 用 are。"]
      ],
      tasks: {
        forms: [
          ["写出 twelve 对应的序数词。", "twelfth", "twelve 去掉 ve，加 fth 得 twelfth。"],
          ["写出 twenty 对应的序数词。", "twentieth", "整十数的序数词把 y 改成 ie，再加 th。"],
          ["写出 nine 对应的序数词。", "ninth", "nine 去掉 e 再加 th。"]
        ],
        grammar: [
          ["My birthday is ___ October, just before winter.",["in", "on", "at"],"in", "月份前用 in。"],
          ["Her party is ___ the third of June.",["in", "at", "on"],"on", "具体某一天前用 on。"],
          ["This is his ___ birthday. He is thirteen today.",["thirty", "thirteenth", "thirteen"],"thirteenth", "“第十三个生日”使用序数词 thirteenth。"]
        ],
        listening: ["Is the birthday picnic on June the ninth, Nan? That's my actual birthday. We'll have the picnic on the tenth because it's Saturday.","野餐安排在几月几日？",["六月十日","六月九日","七月十日","七月九日"],"六月十日","生日当天是九日，野餐改在十日星期六。"],
        reading: ["Liu has twenty yuan for a birthday surprise. A small plant costs twelve yuan and a card costs ten. He buys the plant and makes a card at home. On it he writes how to look after the plant.","Why does Liu make his own card?",["Buying both things would cost too much.","The shop has no cards.","The plant costs twenty yuan.","The card needs a photograph."],"Buying both things would cost too much.","两样买下要二十二元，高于二十元预算，他便自己做卡片。"],
      },
    }),
  ];
  register("7A", units, [
    { label: "人民教育出版社 · 七年级上册单元目录与配套音频", url: "https://www.pep.com.cn/zslth/yyptypzj/czyy/7s/" },
    { label: "分单元词汇参考 · 精选词与主题复习", url: "https://julebu.co/learn/textbook/renjiao/7a/" },
  ]);
})();
