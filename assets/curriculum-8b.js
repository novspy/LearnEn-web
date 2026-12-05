(() => {
  "use strict";

  const { makeUnit, register } = window.primaryPractice;
  // Selected textbook vocabulary with original examples, activities and explanations.
  const units = [
    makeUnit({
      id: "g8b-u1", title: "Time to Relax", zh: "放松时间",
      topic: "谈论休闲活动和爱好，用不定式表达目的或补充说明宾语。", color: "mint",
      words: [
        ["calligraphy", "书法", "My aunt leads a calligraphy class on Saturday afternoons.", "我姨妈每周六下午教一堂书法课。"],
        ["ski", "滑雪", "They learned to ski on a small hill near the village.", "他们在村子旁的小山坡上学会了滑雪。"],
        ["express", "表达", "Eva uses music to express feelings that are hard to put into words.", "Eva 用音乐表达难以说出口的感情。"],
        ["instructor", "教练；指导老师", "The climbing instructor showed us how to check our helmets.", "攀岩教练给我们示范了如何检查头盔。", "教练；指导老师（i 开头）"],
        ["fear", "害怕；恐惧", "My fear of making mistakes kept me from joining the club.", "我怕出错，所以一直没加入那个社团。"],
        ["poem", "一首诗", "Nora wrote a short poem about the sound of rain.", "Nora 写了一首关于雨声的短诗。"],
        ["stroke", "笔画（书写中）", "Try to make the last stroke a little longer.", "试着把最后一笔写长一点。"],
        ["ink", "墨水；墨汁", "We used blue ink for the invitations.", "我们用蓝色墨水写请柬。"],
        ["manage", "设法做到；管理", "I managed to finish a picture before the workshop ended.", "活动结束前，我设法画完了一幅画。"],
        ["outing", "短途外出；郊游", "Each month our art group goes on a short outing.", "我们的绘画小组每月都会短途外出一次。"],
        ["reduce", "减少；降低", "A short walk helps me reduce stress after exams.", "考试结束后，短暂散步让我减压。"],
        ["achievement", "成就；成绩", "Learning the whole piece was a real achievement for me.", "学会整首曲子对我而言是了不起的成就。"],
      ],
      patterns: [
        ["I went outside to take some photos.", "我去外面拍了些照片。", "to take some photos 是目的状语，回答为什么出去。"],
        ["The teacher asked us to slow down.", "老师请我们放慢速度。", "ask + 人 + to do 表示请某人做某事。"],
        ["This class helped me to express my feelings.", "这堂课帮助我表达自己的感受。", "help 的宾语 me 后可加 to do 来说明帮做什么。"],
      ],
      tasks: {
        forms: [
          ["用 to do 形式填空（practise）。The instructor told us ___ two strokes every day.", "to practise", "tell sb to do sth 表示告诉某人做某事；这里给出的动词是 practise。"],
          ["写出 achieve 的名词形式（表示一项成就）。Finishing the dance was a great ___.", "achievement", "achieve 加 -ment 构成表示成就的名词 achievement。"],
          ["用 to do 形式填空（rest）。We walked back to the camp ___ for a few minutes.", "to rest", "to rest 作目的状语，说明回营地是为了休息。"],
        ],
        grammar: [
          ["Kai joined the music club ___ new friends.", ["to make", "made", "make", "makes"], "to make", "不定式 to make new friends 说明加入社团的目的。"],
          ["The instructor advised Maya ___ a short break.", ["to take", "take", "takes", "took"], "to take", "advise sb to do sth 是建议某人做某事的结构。"],
          ["Which sentence uses an infinitive to show purpose?", ["I collect postcards to remember each trip.", "I collected three postcards in June.", "The postcards are on the shelf.", "Do you collect postcards on holiday?"], "I collect postcards to remember each trip.", "to remember each trip 表示收集明信片的目的。"],
        ],
        listening: [
          "Ivy: Why are you taking a calligraphy class? Min: At first, I wanted to write cards more neatly. Now I enjoy it because it helps me relax. Ivy: What did the instructor suggest? Min: To practise one stroke at a time, before I copy a whole character.",
          "What did the instructor ask Min to practise first?", ["One stroke at a time.", "A full page of characters.", "A whole character at once.", "Writing a postcard without looking."], "One stroke at a time.", "指导老师建议先一次练一个笔画，再临写整个字。",
        ],
        reading: [
          "Alia enjoyed seeing other people's drawings but rarely showed her own. She started a lunch-hour art group to meet students who felt the same way. In the first week nobody had to share. By the end of the month, every member had put one picture on the wall. They still met to relax, even after the show ended.",
          "How did the group make sharing easier?", ["It gave members time before they showed their work.", "It asked everyone to show work on the first day.", "It selected only students with drawing prizes.", "It stopped meeting after its first week."], "It gave members time before they showed their work.", "首周没有人被要求展示，到了月底每个人才自愿贴上作品。先给成员适应的时间能帮助他们分享。",
        ],
      },
    }),
    makeUnit({
      id: "g8b-u2", title: "Stay Healthy", zh: "保持健康",
      topic: "描述身体不适和安全情境，用 should、could 表达建议，并辨析反身代词。", color: "pink",
      words: [
        ["ourselves", "我们自己", "We introduced ourselves to the new school nurse.", "我们向新来的校医介绍了自己。"],
        ["sore", "疼痛的；酸痛的", "My legs were sore after the long walk.", "走了很长一段路后，我的腿酸痛。"],
        ["throat", "喉咙", "He told the nurse that his throat hurt.", "他告诉校医他喉咙痛。"],
        ["stomachache", "胃痛；肚子痛", "Arlo sat down when he felt a stomachache coming on.", "Arlo 感觉肚子开始疼，就坐了下来。", "胃痛（一个合写的词）", ["stomach ache"]],
        ["headache", "头痛", "I had a headache during the afternoon lesson.", "上下午的课时我头疼。"],
        ["toothache", "牙痛", "Jo told her dad about the toothache after dinner.", "晚饭后 Jo 告诉爸爸她牙痛。"],
        ["dentist", "牙科医生", "Our dentist explains each step before starting work.", "牙医会在开始前解释每一步。"],
        ["fever", "发热；发烧", "The school nurse checked whether I had a fever.", "校医检查我有没有发烧。"],
        ["avoid", "避免", "Avoid sharing water bottles at sports practice.", "运动训练时避免共用水壶。"],
        ["medicine", "药；药物", "Dina put the medicine away after reading its label.", "读完标签后，Dina 把药收好了。"],
        ["injury", "损伤；受伤", "She missed one game because of a knee injury.", "她因膝盖受伤缺席了一场比赛。"],
        ["safety", "安全", "The school checked the safety of the new sports equipment.", "学校检查了新体育器材的安全性。"],
      ],
      patterns: [
        ["You should tell an adult about the injury.", "你应该把受伤的事告诉一位成年人。", "should 加动词原形表示建议。"],
        ["We could ask the nurse for help.", "我们可以去找校医帮忙。", "could 可用于提出一种可行的办法。"],
        ["Leo reminded himself to bring his water bottle.", "Leo 提醒自己带上水壶。", "Leo 提醒的人是他自己，故用反身代词 himself。"],
      ],
      tasks: {
        forms: [
          ["写出 we 对应的反身代词。We taught ___ the new safety routine.", "ourselves", "主语和宾语都指我们，we 对应的反身代词是 ourselves。"],
          ["写出 injure 的名词形式。A knee ___ kept Yu from running that week.", "injury", "a knee 后需要名词伤势，injure 对应的名词是 injury。"],
          ["用 tell 的正确形式填空。You should ___ the coach about the problem.", "tell", "should 后直接接动词原形。"],
        ],
        grammar: [
          ["You should ___ a trusted adult if you feel ill at school.", ["tell", "telling", "told", "tells"], "tell", "should 给出建议，后面接动词原形。"],
          ["The two players checked ___ in the mirror before the match.", ["themselves", "ourselves", "himself", "itself"], "themselves", "看镜子的是两位选手；复数第三人称主语搭配 themselves。"],
          ["Which response offers a possible next step?", ["We could ask the school nurse.", "We saw the school nurse yesterday.", "The school nurse has a blue bag.", "I don't know what a nurse is."], "We could ask the school nurse.", "could ask 提供了可考虑采取的办法。"],
        ],
        listening: [
          "Lin: I have a sore wrist after basketball practice. Sam: Did you fall? Lin: No, but the pain started while I was catching the ball. Sam: We could talk to the school nurse together. Lin: Good idea. My coach is in a meeting now.",
          "Who do Lin and Sam decide to talk to first?", ["The school nurse.", "The basketball coach.", "A classmate who fell.", "The team captain."], "The school nurse.", "Sam 建议两人一起找校医，Lin 同意；教练此时在开会。",
        ],
        reading: [
          "Several runners in Class Eight forgot their water bottles on hot days. At first the team captain reminded them after practice, when it was too late to help. The class then added a check before leaving the classroom: shoes, shirts and bottles. Two students helped tick the list. In the next week everyone arrived with water.",
          "Why was the new check useful?", ["It happened before the students left for practice.", "It asked everyone to buy a new set of shoes.", "It let runners leave their bottles in the classroom.", "It replaced the team's practice with a lesson."], "It happened before the students left for practice.", "检查改到离开教室之前，学生来得及带上忘记的水壶。",
        ],
      },
    }),
    makeUnit({
      id: "g8b-u3", title: "Growing Up", zh: "学会成长",
      topic: "理解成长中的情绪和沟通问题，用 although、until、so that 连接句子。", color: "purple",
      words: [
        ["emotion", "情绪；情感", "Drawing helps me understand an emotion before I talk about it.", "绘画让我在谈某种情绪前先理解它。"],
        ["upset", "心烦的；不高兴的", "Bea felt upset when her teammate laughed at her idea.", "队友笑她的点子时，Bea 感到很难过。", "心烦的（u 开头）"],
        ["lonely", "孤独的；寂寞的", "The new student felt lonely during the first lunch break.", "新同学在第一次午休时感到孤单。"],
        ["advise", "建议；劝告", "Our teacher advised us to speak one at a time.", "老师建议我们一个一个说。"],
        ["hurtful", "伤害感情的", "A hurtful comment can be hard to forget.", "一句伤人的话可能很难忘掉。"],
        ["control", "控制；克制", "I counted slowly to control my anger.", "我慢慢数数来控制自己的怒气。"],
        ["forgive", "原谅", "My friend was ready to forgive me after we talked.", "谈过以后，我朋友愿意原谅我。"],
        ["pressure", "压力", "Anya felt pressure to answer before she understood the question.", "Anya 感到有压力，仿佛还没理解问题就得作答。"],
        ["decision", "决定", "They made a decision after hearing both sides.", "听完双方的说法后，他们作出了决定。"],
        ["proud", "骄傲的；自豪的", "I'm proud of my friend for admitting his mistake.", "我为朋友肯承认错误而感到自豪。"],
        ["solution", "解决办法", "Sharing the room at different times was a simple solution.", "错开时间使用房间是个简单的解决办法。"],
        ["apologize", "道歉", "I should apologize to her for speaking so sharply.", "我语气太冲，应该向她道歉。", "道歉（a 开头）", ["apologise"]],
      ],
      patterns: [
        ["Although I felt shy, I told her how I felt.", "虽然我害羞，但我还是告诉了她自己的感受。", "Although 表示让步，主句通常不再加 but。"],
        ["We waited until everyone felt calmer.", "我们一直等到每个人都平静了些。", "until 引出动作持续到的时间点。"],
        ["I wrote a note so that he could read it later.", "我写下留言，让他稍后可以看。", "so that 在这里说明写便条的目的。"],
      ],
      tasks: {
        forms: [
          ["写出 decide 对应的名词。We understood the reason for Nina's ___.", "decision", "物主形式 Nina's 后接名词 decision。"],
          ["写出 hurt 对应的形容词（伤感情的，-ful 结尾）。That was a ___ thing to say.", "hurtful", "hurtful 由 hurt 加 -ful 构成，描述会让人伤心的话。"],
          ["用 feel 的过去式。Although I ___ nervous yesterday, I started the conversation.", "felt", "yesterday 表过去；feel 的过去式是 felt。"],
        ],
        grammar: [
          ["___ he felt nervous, he explained what had happened.", ["Although", "Until", "So that", "Or"], "Although", "有些紧张但仍解释清楚，前后是让步关系，用 Although。"],
          ["We didn't start the talk ___ both players were ready.", ["until", "so that", "although", "or"], "until", "not ... until 表示直到两位选手都准备好才开始交谈。"],
          ["选词构成目的状语从句。I spoke more slowly ___ the new student could follow the instructions.", ["so that", "although", "instead of", "unless"], "so that", "放慢语速是为了让新同学能听懂，使用 so that 说明目的。"],
        ],
        listening: [
          "Chen: Did you talk to Imani after the match? Tom: Not right away. We were both upset. I waited until the next morning. Chen: Did that help? Tom: Yes. We worked out a plan so that we wouldn't argue about turns again.",
          "When did Tom talk to Imani?", ["The next morning.", "During the match.", "As soon as the match ended.", "A week later."], "The next morning.", "Tom 没有马上去聊，而是等到第二天早上。",
        ],
        reading: [
          "Lian and Asha planned a class project together. Lian changed the date in their notebook without asking. Asha thought her friend did not care about her ideas. When they talked after class, Lian explained why she had changed the date but also apologized for not asking. They agreed to discuss big changes first.",
          "Which new rule could prevent the same problem?", ["Talk before making important changes.", "Hide the shared notebook after class.", "Put both students in separate projects.", "Change every date without telling anyone."], "Talk before making important changes.", "误会源于一方先改日期、后沟通；两人最终约定大改动之前先讨论。",
        ],
      },
    }),
    makeUnit({
      id: "g8b-u4", title: "The Wonders of Nature", zh: "大自然的奇观",
      topic: "用距离、深度和海拔等信息描述自然奇观，复习比较级和最高级。", color: "blue",
      words: [
        ["wonder", "奇观；奇迹", "The waterfall is a natural wonder near our town.", "那道瀑布是我们镇附近的一处自然奇观。"],
        ["desert", "沙漠", "The desert air was warm even after sunset.", "即使日落以后，沙漠里的空气还是暖和的。"],
        ["measurement", "测量；测量所得的数值", "We wrote down each measurement in a notebook.", "我们把每个测量数值都记在笔记本里。"],
        ["surface", "表面", "The surface of the pool became still after the wind stopped.", "风停后，水池表面渐渐平静了。"],
        ["depth", "深度", "The sign gives the depth of the lake at this point.", "标牌写着湖泊在这里的水深。"],
        ["submersible", "潜水器", "The submersible carried a camera into deeper water.", "潜水器把摄像机带到了更深的水域。"],
        ["waterfall", "瀑布", "We heard the waterfall long before we saw it.", "还没看见瀑布，我们就早已听见了水声。"],
        ["distance", "距离", "The distance between the two viewing points is two kilometres.", "这两个观景点之间的距离是两公里。"],
        ["survive", "幸存；生存", "Some plants survive with very little water.", "一些植物只需要很少的水就能生存。"],
        ["cliff", "悬崖；陡壁", "The path ends well back from the edge of the cliff.", "小路的终点离悬崖边有一段安全距离。"],
        ["freshwater", "淡水的；生长于淡水的", "We saw several freshwater fish in the clear river.", "我们在清澈的河里看到了几条淡水鱼。"],
        ["reef", "礁；礁脉", "Our class model shows where the reef lies beneath the water.", "我们班做的模型标出了礁脉在水下的位置。"],
      ],
      patterns: [
        ["This pool is deeper than the one beside it.", "这个水池比旁边那个更深。", "deeper than 表示两个对象之间的深度比较。"],
        ["Which route is the shortest of the three?", "三条路线里哪一条最短？", "the shortest 和 of the three 一起表明在三条路线中比较。"],
        ["The cliff rises about sixty metres above sea level.", "这面悬崖高出海平面约六十米。", "数字加单位说明高度，above sea level 是海拔参照。"],
      ],
      tasks: {
        forms: [
          ["写出 deep 的名词形式。What is the ___ of the pool?", "depth", "deep 表示深的；表示深度的名词是 depth。"],
          ["写出 high 的最高级。This path reaches the ___ point on the island.", "highest", "high 直接加 -est 构成最高级 highest。"],
          ["写出 wide 的比较级。The river looks ___ here than by the village.", "wider", "wide 以 e 结尾，构成比较级直接加 -r。"],
        ],
        grammar: [
          ["Of the four lakes on the map, Lake Wen is the ___.", ["largest", "larger", "large", "more large"], "largest", "在四个湖中比较面积，应用最高级 largest。"],
          ["The eastern trail is ___ than the trail by the river.", ["more difficult", "most difficult", "difficult", "the most difficult"], "more difficult", "than 引出比较对象；difficult 的比较级用 more difficult。"],
          ["Our town is 600 metres ___ sea level; it is on a hill, not below the coast.", ["above", "inside", "along", "below"], "above", "山上的位置高于海平面，用 above sea level。"],
        ],
        listening: [
          "Guide: The pond ahead is two metres deep. The lake to our right is ten metres deep. But the pool behind the waterfall is even deeper: twelve metres. Nan: Is the lake still the largest? Guide: Yes, it has the largest surface area.",
          "Which body of water is the deepest?", ["The pool behind the waterfall.", "The lake to the right.", "The pond ahead.", "All three are equally deep."], "The pool behind the waterfall.", "瀑布后的水池深十二米，比十米深的湖和两米深的池塘都深。",
        ],
        reading: [
          "For their exhibition, students made a model of a mountain and a sea trench. At first, visitors thought the trench was a short hill turned upside down. The students added a blue line to show sea level and put labels on both ends. Now visitors could tell which measurements meant above sea level and which meant below it.",
          "What problem did the line and labels solve?", ["They made the height and depth measurements easier to distinguish.", "They made the scales of the two models identical in reality.", "They showed the trench stood above the mountain.", "They removed all measurements from the exhibition."], "They made the height and depth measurements easier to distinguish.", "蓝线给出海平面参照，标注帮助参观者区分高度和深度对应的是海平面以上还是以下。",
        ],
      },
    }),
    makeUnit({
      id: "g8b-u5", title: "Nature's Temper", zh: "变化多端的大自然",
      topic: "理解极端天气和自然灾害叙述，用过去进行时描述某个过去时刻正在发生的事。", color: "blue",
      words: [
        ["earthquake", "地震", "The class read a local report about last year's earthquake.", "全班读了一篇关于去年地震的当地报道。"],
        ["typhoon", "台风", "The ferry service stopped before the typhoon reached the coast.", "台风到达海岸前，轮渡停航了。"],
        ["wildfire", "野火；林野火灾", "The road remained closed after a wildfire in the hills.", "山里发生野火后，道路仍处于关闭状态。"],
        ["snowstorm", "暴风雪", "Heavy traffic slowed down further as the snowstorm arrived.", "暴风雪来临时，拥挤的车流变得更慢。"],
        ["flood", "洪水；水灾", "The town library kept a photo record of the flood.", "镇图书馆保留了洪水的照片记录。"],
        ["drought", "干旱", "Many farms used less water during the long drought.", "在长期干旱期间，许多农场减少了用水。"],
        ["warn", "提醒留意；警告", "The signs warn visitors about falling rocks.", "标牌提醒游客留意落石。"],
        ["neighbourhood", "街区；邻里", "The lights went out across the neighbourhood.", "整个街区的灯都熄灭了。", "街区；邻里", ["neighborhood"]],
        ["supply", "供应；供应量", "The village had a supply of clean water after the storm.", "暴风雨后村里仍有清洁水供应。"],
        ["preparation", "准备；预备工作", "Good preparation helped the team respond more quickly.", "充分的准备帮助团队更快地作出反应。"],
        ["landslide", "山体滑坡", "A landslide blocked the road to the mountain school.", "一次山体滑坡堵住了去山里学校的道路。"],
        ["rescue", "营救；救援", "A rescue team reached the village the next morning.", "救援队第二天早晨到达村庄。"],
      ],
      patterns: [
        ["We were eating dinner when the lights went out.", "灯熄灭时我们正在吃晚饭。", "were eating 是正在发生的背景动作，went out 是随后出现的事件。"],
        ["I was checking the weather at eight last night.", "昨晚八点我正在查看天气。", "用 was + -ing 说明过去某个时刻正在做什么。"],
        ["While Nia was reading, Dad was packing the bags.", "Nia 在读书的时候，爸爸在收拾包。", "While 可连接过去同时进行的两个动作。"],
      ],
      tasks: {
        forms: [
          ["用 prepare 的 -ing 形式。The workers were ___ ropes when the call came.", "preparing", "过去进行时用 were 加现在分词；prepare 去掉末尾不发音的 e 加 -ing。"],
          ["选用 was 或 were。At nine, the students ___ waiting for news in the hall.", "were", "主语 students 是复数，过去进行时用 were waiting。"],
          ["写出 warn 的过去式。The radio ___ drivers about the storm yesterday.", "warned", "yesterday 表示过去；warn 的过去式规则地加 -ed。"],
        ],
        grammar: [
          ["At that moment yesterday, I ___ for news in the school library.", ["was waiting", "am waiting", "wait", "will wait"], "was waiting", "at that moment yesterday 指过去的特定时刻，当时正在等待，用 was waiting。"],
          ["We ___ the weather report when the power went out.", ["were watching", "are watching", "watch", "will watch"], "were watching", "电停时已经在看天气预报，用过去进行时描述背景。"],
          ["While Mia was speaking, her brother ___ checking the time.", ["was", "were", "are", "will"], "was", "过去同时进行的动作使用 was checking，主语 her brother 是单数。"],
        ],
        listening: [
          "Reporter: What were you doing when the rain suddenly got heavier? Lin: I was waiting inside the library. My brother was walking back from football practice. Reporter: When did he reach you? Lin: A few minutes after the coach called me.",
          "Where was Lin when the rain got heavier?", ["Inside the library.", "On the football field.", "In the coach's car.", "At home with her brother."], "Inside the library.", "Lin 明确表示自己当时在图书馆里等人，从球场往回走的是哥哥。",
        ],
        reading: [
          "On Monday morning, the bridge near the school was closed after a storm. A teacher checked the official notice and sent families a map of a different route. Some families had already left home, so two adults waited at the safe side of the old crossing to direct them. By the next morning, signs had been put up at both ends of the closed road.",
          "Why did the adults wait near the crossing on Monday?", ["Some families had left before seeing the map.", "They wanted families to cross the closed bridge.", "There was no official notice about the closure.", "They were counting the number of students in school."], "Some families had left before seeing the map.", "地图通知发出时部分家庭已经出门，成人在安全一侧等候是为了告知这些家庭改道。",
        ],
      },
    }),
    makeUnit({
      id: "g8b-u6", title: "Crossing Cultures", zh: "跨文化交流",
      topic: "观察并礼貌理解不同场合的习俗，用 so ... that、unless、as soon as 连接语义。", color: "teal",
      words: [
        ["shake", "摇；握（手）", "Two players shook hands before their first game.", "两位选手第一次比赛前握了握手。"],
        ["bow", "鞠躬；低头致意", "The dancers bowed to thank the audience.", "舞者鞠躬，向观众致谢。"],
        ["fist", "拳头", "A gentle fist bump was their usual greeting.", "轻轻碰拳是他们惯用的问候方式。"],
        ["cheek", "面颊；脸颊", "The little boy kissed his grandmother on the cheek.", "小男孩亲了奶奶的脸颊。"],
        ["embarrassed", "感到尴尬的", "I felt embarrassed after getting the host's name wrong.", "叫错主人的名字后我感觉很尴尬。"],
        ["confused", "感到困惑的", "I was confused by the signs near the ticket machine.", "售票机附近的标识让我感到困惑。"],
        ["formal", "正式的", "The invitation says the dinner is a formal event.", "请柬说这顿晚饭是一个正式场合。"],
        ["rude", "粗鲁的；不礼貌的", "It is rude to laugh at someone learning a new custom.", "嘲笑正在适应新习俗的人很不礼貌。"],
        ["manner", "方式；举止", "His calm manner made it easy to ask more questions.", "他平和的举止让我很容易继续提问。"],
        ["custom", "习俗", "Our guests asked about the custom of bringing fruit.", "客人问起了带水果来的习俗。"],
        ["occasion", "场合；时机", "A graduation party is a special occasion for the whole family.", "毕业聚会对全家来说都是个特别的场合。"],
        ["private", "私人的；不公开的", "She preferred to keep her family photos private.", "她更愿意把家庭照片留作私人收藏。"],
      ],
      patterns: [
        ["I was so confused that I asked our host for help.", "我困惑极了，只好向主人求助。", "so + 形容词 + that 从句表示程度和随后的结果。"],
        ["Do not take photos unless your host agrees.", "除非主人同意，否则不要拍照片。", "unless 表示除非某条件成立。"],
        ["I will send a message as soon as we arrive.", "我们一到，我就会发消息。", "as soon as 表示一……就；谈未来时，从句用一般现在时。"],
      ],
      tasks: {
        forms: [
          ["选用 embarrass 的 -ed 形容词。I felt ___ when I forgot our host's name.", "embarrassed", "这里描述人的感受，使用 embarrassed。"],
          ["写出 proper 的反义词（加前缀 im-）。It would be ___ to publish the private letter.", "improper", "正确合适的 proper 加 im- 得到 improper。"],
          ["用 arrive 的一般现在时。I'll call you as soon as Mia ___.", "arrives", "as soon as 时间从句使用一般现在时，单数主语 Mia 用 arrives。"],
        ],
        grammar: [
          ["The room was so quiet ___ I could hear rain on the roof.", ["that", "than", "as", "unless"], "that", "so quiet that ... 表示安静到能听见雨打在屋顶上的程度。"],
          ["只有照片中的人同意时才能分享。Don't share the photo ___ the person in it says yes.", ["unless", "so that", "because", "although"], "unless", "默认不发照片，得到当事人同意才可分享；unless 表示除非。"],
          ["We will greet the visitors as soon as they ___ at the gate.", ["arrive", "will arrive", "arrived", "arriving"], "arrive", "as soon as 引导的时间从句用一般现在时表示未来；they 后用 arrive。"],
        ],
        listening: [
          "Sofia: Shall we bring a gift for our host? Amir: Yes, but I don't know whether to open it at the table. Sofia: We can ask. My uncle says he waits unless the host invites him to open it. Amir: Good idea. I'll ask as soon as we get there.",
          "What will Amir do when they arrive?", ["Ask the host about opening the gift.", "Open the gift before meeting the host.", "Leave without bringing the gift.", "Ask his own uncle to open it."], "Ask the host about opening the gift.", "Amir 说到达后马上问主人；他们想先了解这个场合的做法。",
        ],
        reading: [
          "Before a visit abroad, Wen read a list of greetings and thought every family would follow the list. His first host shook his hand. The next family greeted him with a wave because their youngest child was ill. Wen realised that a custom can be helpful to know, but the people and situation also matter.",
          "What did Wen learn from the two visits?", ["The right greeting can depend on the people and the situation.", "Both families had to use the same greeting.", "Reading about greetings is never helpful.", "Every family abroad avoids shaking hands."], "The right greeting can depend on the people and the situation.", "文章列出两家的不同问候方式，最后说习俗是参考，还要考虑具体的人和场合。",
        ],
      },
    }),
    makeUnit({
      id: "g8b-u7", title: "A Good Read", zh: "一本好书",
      topic: "讨论阅读经历和书籍类型，用现在完成时搭配 ever、never、just、already、yet。", color: "orange",
      words: [
        ["adventure", "冒险；冒险经历", "Their adventure began with a map inside a library book.", "他们的冒险故事从图书馆一本书里的地图开始。"],
        ["fantasy", "奇幻作品；幻想", "The story is a fantasy about a city that floats in the air.", "这是一个关于漂浮在空中的城市的奇幻故事。"],
        ["mystery", "谜团；悬疑故事", "The lost key is the first mystery in the book.", "丢失的钥匙是书中的第一个谜团。"],
        ["fiction", "虚构文学；小说（总称）", "I read fiction on weekends to take a break from schoolwork.", "周末我读小说，暂时从功课中放松一下。"],
        ["detective", "侦探", "The detective compared the notes from two witnesses.", "侦探比较了两位目击者提供的记录。"],
        ["kingdom", "王国", "The queen in the story travels to a neighbouring kingdom.", "故事里的女王前去邻国。"],
        ["historical", "历史上的；有关历史的", "The film is a historical story set in an old port.", "这部电影是一个发生在旧港口的历史故事。"],
        ["recently", "最近", "I've recently started reading a book by a local writer.", "我最近开始看一位当地作家的书。"],
        ["recommend", "推荐", "Can you recommend a mystery with a surprising ending?", "你能推荐一部结局出人意料的悬疑小说吗？"],
        ["summary", "概要；摘要", "A short summary tells the main story without every detail.", "简短的概要介绍主线，不罗列全部细节。"],
        ["selfish", "自私的", "The main character seems selfish at first.", "故事的主人公起初显得很自私。"],
        ["librarian", "图书馆管理员", "The librarian helped me find a book at my reading level.", "图书馆管理员帮我找了一本适合我阅读水平的书。"],
      ],
      patterns: [
        ["Have you ever read a story set under the sea?", "你曾读过以海底为背景的故事吗？", "Have you ever + 过去分词询问截至现在是否有过某种经历。"],
        ["I have just finished the final chapter.", "我刚刚读完最后一章。", "just 常放在 have 和过去分词之间，说明事情刚发生。"],
        ["She has not returned the novel yet.", "她还没有归还那本小说。", "yet 常放在现在完成时否定句末尾，表示还没有。"],
      ],
      tasks: {
        forms: [
          ["写出 read 的过去分词。I have already ___ both stories.", "read", "read 的过去分词仍拼作 read，但读音与原形不同。"],
          ["写出 write 的过去分词。The author has just ___ another book.", "written", "has 后用过去分词；write 的过去分词是 written。"],
          ["用 has 或 have 填空。Our librarian ___ already ordered a new copy.", "has", "主语 Our librarian 是第三人称单数，搭配 has。"],
        ],
        grammar: [
          ["Have you ever ___ a play by this writer?", ["seen", "saw", "see", "sees"], "seen", "现在完成时用 have 加过去分词，see 的过去分词是 seen。"],
          ["I haven't finished my book report ___. I still need to write the last part.", ["yet", "never", "sometimes", "yesterday"], "yet", "yet 放在否定句末尾表示尚未完成，后一句也说还缺最后一部分。"],
          ["I ___ this chapter last night. Now I want to discuss it.", ["read", "have read", "will read", "am reading"], "read", "last night 给出明确的过去时间，选一般过去时 read。"],
        ],
        listening: [
          "Ren: Have you read the new mystery for book club yet? Nia: No, I haven't started it. I've just finished a fantasy. Ren: I've already read the mystery twice. Nia: Then please don't tell me how it ends.",
          "Which book has Nia just finished?", ["A fantasy.", "The new mystery.", "A history textbook.", "A book of poems."], "A fantasy.", "Nia 还没开始读悬疑书，明确说自己刚读完一本奇幻作品。",
        ],
        reading: [
          "The first meeting of Lev's book circle was hard. Two fast readers had finished the novel, but three others had only read the first half. At the next meeting the circle discussed characters and described one scene without saying what happened at the end. Everyone could take part, and the slower readers were still excited to finish the book.",
          "Why did they avoid discussing the ending?", ["Some members had not finished the novel.", "The ending had been removed from every copy.", "They wanted to read only plays in future.", "The group had lost interest in the characters."], "Some members had not finished the novel.", "有人还没有读完整本书，避开结局既能让所有人参与，又避免提前透露情节。",
        ],
      },
    }),
    makeUnit({
      id: "g8b-u8", title: "Making a Difference", zh: "用行动带来改变",
      topic: "谈论志愿服务及其影响，用 for 和 since 表达持续到现在的活动与状态。", color: "mint",
      words: [
        ["visitor", "访客；参观者", "A visitor asked how she could help at the shelter.", "一位访客问她可以怎样为收容所帮忙。"],
        ["elderly", "年长的；上年纪的", "The centre offers reading groups for elderly neighbours.", "中心为年长的街坊开设阅读小组。"],
        ["organization", "组织；机构", "This organization collects warm clothes for winter.", "这个组织为过冬收集暖和的衣服。", "组织；机构", ["organisation"]],
        ["provide", "提供", "The project provides free reading materials for families.", "这个项目为家庭免费提供阅读材料。"],
        ["donation", "捐赠；捐赠品", "A class made a donation of books to the hospital.", "一个班级向医院捐赠了一批书。"],
        ["shelter", "庇护所；收容所", "We learned how the animal shelter finds homes for dogs.", "我们了解到动物收容所是如何给狗寻找领养家庭的。"],
        ["voluntary", "志愿的；自愿的", "Joining the Saturday clean-up is voluntary.", "周六的清扫活动可以自愿参加。"],
        ["ordinary", "普通的；平常的", "Ordinary acts of kindness can help someone have a better day.", "平常的善举可以让别人的一天过得更好。"],
        ["worth", "值得；有……价值", "The group decided the long journey was worth the effort.", "大家觉得这次长途出行值得付出努力。"],
        ["willing", "愿意的", "Two students are willing to read with children after school.", "两位学生愿意放学后陪孩子们读书。"],
        ["charity", "慈善机构；慈善事业", "A local charity runs a repair club for bicycles.", "本地一家慈善机构办了一个自行车修理社团。"],
        ["effort", "努力；尽力", "It took a team effort to collect so many books.", "收集到这么多书离不开团队的共同努力。"],
      ],
      patterns: [
        ["I have worked at the shelter for two years.", "我在收容所服务已有两年。", "for 后接一段时间；现在完成时表示这项工作延续至今。"],
        ["She has been a volunteer since last spring.", "她从去年春天起一直是志愿者。", "since 后可接具体起点，has been 表示身份延续到现在。"],
        ["How long have you been a volunteer at the centre?", "你在中心做志愿者多久了？", "How long 与现在完成时连用可询问截至现在的持续时间。"],
      ],
      tasks: {
        forms: [
          ["写出 donate 对应的名词（一次捐赠）。A small ___ paid for the paint.", "donation", "表示捐赠行为或物品的名词是 donation。"],
          ["写出 be 的过去分词。He has ___ a volunteer for years.", "been", "现在完成时 has 后用过去分词，be 的过去分词是 been。"],
          ["用 for 或 since 填空。I have taken part in the activity ___ March.", "since", "March 是开始时间点，用 since。"],
        ],
        grammar: [
          ["Our class has helped at the centre ___ six months.", ["for", "since", "ago", "until yesterday"], "for", "six months 表示时长，用 for。"],
          ["Mia joined the reading group last year and is still a member. Mia ___ a member since last year.", ["has been", "has joined", "will be", "joins"], "has been", "加入是瞬间动作；要表达持续至今的成员身份，用 has been a member。"],
          ["We have helped at the centre since 2025. Which question asks about the length of time?", ["How long have you been a volunteer at the centre?", "Which centre has two doors?", "How often does the centre open?", "Whose books are at the centre?"], "How long have you been a volunteer at the centre?", "How long 问持续时间，How often 问频率。"],
        ],
        listening: [
          "Ari: How long have you worked at the reading club, Mei? Mei: For six months. I started in June. Arun joined me in August. Ari: Do you both read to the children? Mei: Not usually. I read stories, and Arun helps children choose their books.",
          "How long has Mei worked at the reading club?", ["For six months.", "For six years.", "Just since August.", "For one week."], "For six months.", "Mei 说自己已服务六个月；八月加入的是 Arun。",
        ],
        reading: [
          "For two years, a group of students has repaired bikes at the community centre. At first they fixed only their own bikes. Then a charity offered spare parts, and the group began helping neighbours. Since September, several neighbours have stayed to learn simple repairs themselves. The group plans to start a weekly repair lesson.",
          "Which change shows that the project is teaching people a new skill?", ["Neighbours now stay to learn simple repairs.", "Students originally repaired their own bikes.", "The charity offered to take old books away.", "The community centre changed its opening time."], "Neighbours now stay to learn simple repairs.", "邻居不仅来修车，还留下学习简单维修，说明项目开始传播这项技能。",
        ],
      },
    }),
  ];

  register("8B", units, [
    { label: "人民教育出版社初中英语八年级下册配套目录", url: "https://www.pep.com.cn/zslth/yyptzy/czyy/8x/" },
    { label: "新版八下分单元词目参考", url: "https://julebu.co/learn/textbook/renjiao/8b/" },
  ]);
})();
