'use strict';

window.islandPapers = (() => {
  const { buildEntries, normalize } = window.islandPractice;
  const grading = window.islandPaperGrading;
  const durationMinutes = 60;
  const plan = [
    { id: 'listening', label: '听力与听写', groups: [['listening', 5, 2], ['dictation', 5, 2]] },
    { id: 'vocabulary', label: '词义与拼写', groups: [['meaning', 6, 1], ['spell', 6, 1]] },
    { id: 'grammar', label: '语法与情景选择', groups: [['grammar', 8, 2]] },
    { id: 'forms', label: '词形与填空', groups: [['forms', 5, 2]] },
    { id: 'order', label: '连词成句', groups: [['order', 5, 3]] },
    { id: 'writing', label: '句型填空与改写', groups: [['writing', 2, 3]] },
    { id: 'reading', label: '阅读理解与完形', groups: [['reading', 7, 3]] },
  ];
  const sections = plan.map(({ id, label, groups }) => ({
    id, label, count: groups.reduce((sum, [, count]) => sum + count, 0),
    points: groups.reduce((sum, [, count, points]) => sum + count * points, 0),
  }));
  const questionCount = sections.reduce((sum, section) => sum + section.count, 0);
  const totalPoints = sections.reduce((sum, section) => sum + section.points, 0);
  const levels = {
    easy: { label: '简单', note: '侧重基础词义、常见词形和直接信息。听读材料与句型优先选较短的表达。' },
    medium: { label: '中等', note: '均衡考查本册词汇、情景语法、句型、听力和阅读，既有直接信息也有综合应用。' },
    hard: { label: '困难', note: '提高较长表达、短语拼写、句型应用和听读细节的比重。难度按本册内容估计。' },
  };
  // Original short texts designed for this module. Each pair shares one passage.
  // The first choice is the keyed answer. The same option-ordering rule is used for every choice.
  const originalReading = {
    g1a: [
      [0, 'school-gate', 'Hello! I am Bo. This is my friend Lin. We see Miss Li. We say, “Good morning!”', [
        ['Who is Bo’s friend?', ['Lin.', 'Miss Li.', 'Bo.'], 'This is my friend Lin. 表示“这是我的朋友 Lin”。'],
        ['Bo and Lin say “Good morning”.', ['正确', '错误'], '最后一句给出了他们的问候语 Good morning!'],
      ]],
      [3, 'bag', 'This is my schoolbag. A book is in it. Two pencils are in it, too. My ruler is on the desk.', [
        ['What is on the desk?', ['A ruler.', 'A book.', 'Two pencils.'], '最后一句说尺子在桌上，书和铅笔都在书包里。'],
        ['How many pencils are in the bag?', ['Two.', 'One.', 'Three.'], 'Two pencils are in it, too. 说明书包里有两支铅笔。'],
      ]],
    ],
    g1b: [
      [2, 'lunch-box', 'I have rice and an egg. May has a banana. We drink water at lunch. The water is in two cups.', [
        ['What fruit does May have?', ['A banana.', 'An apple.', 'An orange.'], '第二句说 May 有一根香蕉。'],
        ['We drink milk at lunch.', ['错误', '正确'], '第三句说午饭时喝水，water 表示水。'],
      ]],
      [3, 'pet-rabbit', 'This is my rabbit. Its name is Snow. It is small and white. It likes carrots. It can hop.', [
        ['What colour is Snow?', ['White.', 'Black.', 'Brown.'], '第三句中的 white 说的是兔子 Snow 的颜色。'],
        ['Snow can hop.', ['正确', '错误'], '最后一句 It can hop. 说明 Snow 会跳。'],
      ]],
    ],
    g2a: [
      [1, 'picture', 'Look at my picture. The sun is yellow. The tree is green. I draw two birds in the tree.', [
        ['What colour is the tree?', ['Green.', 'Yellow.', 'Blue.'], 'The tree is green. 表示树是绿色的。'],
        ['Where are the two birds in the picture?', ['In the tree.', 'Under the sun.', 'On the table.'], '最后一句说明两只鸟画在树上。'],
      ]],
      [2, 'desk', 'Mum has many books. I put the books on the desk. Tom puts the bags by the door. Mum says, “Thank you!”', [
        ['What does Tom put by the door?', ['The bags.', 'The books.', 'His shoes.'], 'Tom puts the bags by the door. 写的是 Tom 帮忙放包。'],
        ['I put the books on the desk.', ['正确', '错误'], '第二句描述了说话者帮忙把书放在桌上。'],
      ]],
    ],
    g2b: [
      [0, 'weather', 'It is cold today. I put on my blue coat. Dad puts on his hat. We walk to the park.', [
        ['Why do I put on a coat?', ['It is cold.', 'It is hot.', 'The park is closed.'], '第一句 It is cold today. 交代了穿外套的原因。'],
        ['What colour is my coat?', ['Blue.', 'Red.', 'Green.'], '第二句 blue coat 表示蓝色的外套。'],
      ]],
      [1, 'playground', 'At the park, Ming wants to run. Anna says, “Wait! The ground is wet.” They walk to the bench. They play a quiet game there.', [
        ['Why does Anna say “Wait!”?', ['The ground is wet.', 'The game is too long.', 'Anna cannot find the park.'], 'Anna 说 The ground is wet. 地面湿了，所以她提醒 Ming 等一下。'],
        ['What do they do at the end?', ['They play a quiet game.', 'They run in the rain.', 'They go back home.'], '最后一句 They play a quiet game there. 说明他们在长椅旁玩安静的游戏。'],
      ]],
    ],
    g3a: [
      [2, 'zoo', 'At the zoo I see a panda and two monkeys. The panda sits under a tree. The monkeys climb the tree. My brother takes a photo of the monkeys.', [
        ['Who takes a photo?', ['My brother.', 'My friend.', 'My sister.', 'The teacher.'], '最后一句的主语是 My brother。'],
        ['The panda climbs the tree.', ['错误', '正确'], '熊猫坐在树下，爬树的是猴子。'],
      ]],
      [5, 'cards', 'There are eight cards on the desk. Ben gives two cards to his friend. He puts the other cards in a box. The red box is by the window.', [
        ['How many cards does Ben put in the box?', ['Six.', 'Two.', 'Eight.', 'Ten.'], '桌上原有八张，送给朋友两张，余下六张放进盒里。'],
        ['Where is the red box?', ['By the window.', 'Under the desk.', 'By the door.', 'In his bag.'], '最后一句说红盒子在窗边。'],
      ]],
    ],
    g3b: [
      [3, 'picnic', 'Mum and I have lunch in the park. She brings two apples and some bread. I bring water and a banana. We put the food on a clean mat.', [
        ['Who brings the bread?', ['Mum.', 'I do.', 'Dad.', 'A friend.'], '第二句的 She 指 Mum，面包是她带来的。'],
        ['What do we put on the mat?', ['The food.', 'Our schoolbags.', 'Old toys.', 'Books.'], '最后一句说他们把食物放在干净的垫子上。'],
      ]],
      [6, 'school-fair', 'At the school fair, a book is five yuan and a toy car is six yuan. Nina has ten yuan. She buys one book. Her friend lends her one yuan so she can buy a toy car, too.', [
        ['How much does Nina have after buying the book and before borrowing?', ['Five yuan.', 'One yuan.', 'Six yuan.', 'Ten yuan.'], '她原有十元，买书花五元，借钱前还剩五元。'],
        ['Why does Nina borrow one yuan?', ['To have enough for the toy car.', 'To buy a second book.', 'To lend money to a friend.', 'To go into the fair.'], '玩具车六元，剩五元，所以需要再借一元。'],
      ]],
    ],
    g4a: [
      [0, 'help-at-home', 'On Saturday morning, Lin makes her bed and puts away her toys. Her brother washes the cups. Dad cooks breakfast. After breakfast they all clean the table.', [
        ['Who washes the cups?', ['Lin’s brother.', 'Lin.', 'Dad.', 'All of them.'], '第二句主语 Her brother 指 Lin 的哥哥或弟弟。'],
        ['When do they clean the table?', ['After breakfast.', 'Before breakfast.', 'On Friday night.', 'After dinner.'], '末句以 After breakfast 开头。'],
      ]],
      [4, 'weather-plan', 'It is sunny in the morning. Jia and her aunt walk to the library. After lunch, dark clouds come and it starts to rain. Her aunt has an umbrella, so they can walk home. They plan to have their picnic on Sunday instead.', [
        ['Why can Jia and her aunt walk home in the rain?', ['They have an umbrella.', 'They stay at the library.', 'They ask a friend to drive.', 'It stops raining before lunch.'], '伞帮助她们在下雨时走回家，句中的 so 引出结果。'],
        ['Which activity do they put off until Sunday?', ['A picnic.', 'A walk home.', 'A library visit.', 'Lunch.'], '末句说明她们改为星期日野餐。'],
      ]],
    ],
    g4b: [
      [2, 'school-time', 'The first class begins at eight. Yu gets to school at seven forty. She puts her bag away and reads a story. At eight, she closes the book and gets ready for class.', [
        ['What does Yu do before class?', ['She reads a story.', 'She eats lunch.', 'She plays outside.', 'She goes home.'], 'Yu 在七点四十到校后读了故事，八点才开始上课。'],
        ['Yu gets to school after the first class begins.', ['错误', '正确'], '七点四十比八点早，after表示在某事之后。'],
      ]],
      [5, 'farm-table', 'On Friday the school buys tomatoes from a farm near town. The school cook washes them and makes soup that morning. Students eat the soup at lunch. Mei asks why it tastes fresh, and the cook tells her when the tomatoes were picked: early Friday.', [
        ['Which step comes before making the soup?', ['Washing the tomatoes.', 'Eating lunch.', 'Asking the cook a question.', 'Taking the soup to the farm.'], '厨师先洗西红柿，再做汤。'],
        ['Why might the soup taste fresh?', ['The tomatoes were picked the same day.', 'The cook waited a week to use the tomatoes.', 'The students brought it from home.', 'The cook did not use tomatoes.'], '西红柿周五早晨采摘，周五上午做汤，采摘和食用在同一天。'],
      ]],
    ],
    g5a: [
      [1, 'school-week', 'I have music on Tuesdays and art on Thursdays. On Fridays, my class reads together in the library. This week the library closes on Friday. Our teacher says we can read in the classroom instead.', [
        ['Which lesson does the writer have on Thursday?', ['Art.', 'Music.', 'Maths.', 'Science.'], '第一句中 on Thursdays 紧接在 art 后面。'],
        ['Where will the class read this Friday?', ['In the classroom.', 'In the library.', 'At home.', 'In the music room.'], '本周五图书馆关闭，instead 说明老师安排教室作为替代地点。'],
      ]],
      [5, 'park-map', 'On the park map, a lake is beside the picnic area. A path goes around the lake and over a bridge to a quiet garden. On Saturday the bridge is closed for repair. Visitors who want to reach the garden can take a second path from the south gate.', [
        ['Why is the bridge closed on Saturday?', ['It needs repair.', 'The picnic area is full.', 'The garden is closed.', 'The south gate is too far away.'], 'closed for repair 表示为了维修而关闭。'],
        ['Which route can visitors use on Saturday to reach the garden?', ['The path from the south gate.', 'The bridge over the lake.', 'The route through the picnic area and over the bridge.', 'A path across the water.'], '最后一句说明还有一条从南门通往花园的路。'],
      ]],
    ],
    g5b: [
      [1, 'autumn-walk', 'My favourite season is autumn. In September, the air is cool and the leaves begin to change. My brother likes winter best because he likes snow. We both enjoy walking in the park in autumn.', [
        ['Which season does the writer like best?', ['Autumn.', 'Winter.', 'Summer.', 'Spring.'], '第一句 My favourite season is autumn. 直接说明作者最喜欢秋天。'],
        ['Why does the writer’s brother prefer winter?', ['He likes snow.', 'He likes yellow leaves.', 'He can pick fruit.', 'He likes hot weather.'], 'because he likes snow 直接说明他喜欢冬天的原因。'],
      ]],
      [3, 'art-show', 'The art show is on May 12. Groups must bring their pictures to the hall by May 10. Mei’s group is ready, but the hall is used for a concert on May 9, so they cannot leave their work there that day. Their teacher suggests bringing it before lunch on May 10.', [
        ['When should Mei’s group bring its pictures?', ['Before lunch on May 10.', 'On May 9.', 'During the art show.', 'After May 12.'], '最后一句写明老师建议在 5 月 10 日午饭前送到。'],
        ['Why can they not leave the pictures in the hall on May 9?', ['There is a concert in the hall.', 'The art show is already over.', 'Their pictures are not ready.', 'The teacher is away.'], 'the hall is used for a concert 说明当天礼堂另有用途。'],
      ]],
    ],
    upper: [
      [2, 'healthy-week', 'For a week, Wen kept a note of his sleep and exercise. On days when he went to bed early, he had more energy in class. He found that a short walk after dinner helped him relax. Next week he plans to keep the earlier bedtime and walk three times.', [
        ['What helped Wen relax after dinner?', ['A short walk.', 'Staying up late.', 'A longer lesson.', 'Reading his notes in class.'], '第三句说明饭后散个短步能帮助他放松。'],
        ['What does Wen plan to do next week?', ['He plans three walks and will keep going to bed early.', 'He will stop writing and go to bed later.', 'He will walk only before breakfast.', 'He will sleep in class.'], '末句的 keep 和 walk three times 说明要维持早睡，并安排三次散步。'],
      ]],
      [3, 'market-budget', 'Jun has thirty yuan to buy supplies for a class activity. Paper costs twelve yuan and a set of pens costs fifteen. He also wants a six-yuan sticker pack. His group needs the paper and pens. A friend offers to lend him money, but Jun decides to keep the remaining money for another day.', [
        ['How much will Jun keep after buying the supplies his group needs?', ['Three yuan.', 'Six yuan.', 'Twelve yuan.', 'Fifteen yuan.'], '必要用品一共 27 元，用 30 元减去 27 元，余 3 元。'],
        ['What does Jun decide to do about the stickers?', ['Wait and save the money he has left.', 'Borrow money and buy them now.', 'Buy stickers instead of paper.', 'Ask the group to stop its activity.'], '他打算把余钱留到以后，说明这一次放弃了购买贴纸。'],
      ]],
    ],
    lower: [
      [1, 'lanterns', 'Before the festival, Yi asks Grandad how to make a paper lantern. They fold the paper and cut it carefully. Grandad puts a small electric light inside. In the evening, Yi carries the lantern to the community show.', [
        ['What do Yi and Grandad do before putting in the light?', ['They fold and cut the paper.', 'They go to the show.', 'They carry the lantern home.', 'They buy food for the festival.'], '文中先叙述折纸和剪纸，再写爷爷把灯放进去。'],
        ['Where does Yi take the lantern?', ['To the community show.', 'To school in the morning.', 'To Grandad’s shop.', 'To the train station.'], '末句的 to the community show 说明 Yi 带灯笼去社区活动。'],
      ]],
      [2, 'photos', 'Lan compares two photographs of the same street. In the old photograph, people cross a small wooden bridge. In the new photograph, the bridge has been replaced and there is a bus stop nearby. Lan’s grandmother says the old bridge was easy to walk across but too narrow for cars. The new bridge has a lane for people on foot.', [
        ['What difficulty did cars have with the old bridge?', ['It was too narrow for them.', 'It had no road on either side.', 'There was no place to buy a bus ticket.', 'People could never cross it on foot.'], '奶奶说 too narrow for cars，意思是旧桥过窄，汽车难以通过。'],
        ['What do the two bridges have in common?', ['People can cross them on foot.', 'Both were shown next to the bus stop.', 'Both were too narrow for cars.', 'Both were made of wood.'], '旧桥上有人步行通过，新桥也设有人行通道。'],
      ]],
    ],
  };
  // Keep the original exercise keys when clarifying a question for automated grading.
  const clarifiedQuestions = {
    'g5a-u6:1': { options: ['any', 'much', 'an', 'a'] },
    'g5a-u4:1': { options: ['any', 'many', 'an', 'a'] },
    'exam:g5a-u2-grammar-3': { prompt: '把 You often read books in this park. 改为一般疑问句。___ you often read books in this park?' },
    'exam:g5a-u3-grammar-4': { prompt: '选择表示转折的连词：I like ice cream because it is sweet, ___ I don’t eat too much.' },
    'exam:g5a-u4-grammar-3': { prompt: '选择冠词，泛指一封电子邮件：Please send me ___ email.' },
    'exam:g5a-u2-sentence-1': { prompt: '用 you 向对方提问，只写横线部分。I often watch TV on the weekend. → ___ often watch TV on the weekend?' },
    'exam:g5a-u4-forms-3': { alternatives: [] },
    'exam:g5a-u5-forms-2': { prompt: '按 There be 的就近一致规则，用 is / are 填空：There ___ a clock and two plants on the shelf.' },
    'exam:g5b-u1-sentence-1': { prompt: '用 you 向对方提问，只写横线部分。I get up at 6:30. → ___ get up?' },
    'exam:g5b-u2-sentence-1': { alternatives: ['What season'] },
    'exam:g5b-u4-forms-2': { prompt: '写出 twelve 对应的序数词：In China, Tree Planting Day is on the ___ day of March.' },
    'exam:g5b-u4-forms-3': { prompt: '写出 twenty 对应的序数词：My mum’s birthday is on the ___ of July.' },
    'exam:g5b-u4-grammar-3': { options: ['both', 'all', 'any', 'most'] },
    'exam:g5b-u5-grammar-3': { prompt: '用介词表示“像小鸟一样”：Robin is flying ___ a bird at the zoo.' },
    'exam:g5b-u3-reading-2': { passage: 'Our school calendar shows that the winter vacation starts on January 25 and ends on February 20. Our winter vacation is in ___ and February. During the vacation, we celebrate the Spring Festival with our family.' },
    'exam:u1-extra-grammar-1': { prompt: '对距离提问：___ is the airport from our hotel? — It is eight kilometres away.' },
    'exam:u4-reading-2': { passage: 'Nina has twenty yuan. She puts ten yuan in a jar to save up for a book. She spends five yuan on a snack and keeps the last five yuan in her bag. She will go to the school shop to ___ a ruler with that money tomorrow.' },
    'exam:d3-grammar-2': { prompt: '选介词，表达“我寄了一张明信片给笔友”：I sent a postcard ___ my pen pal.' },
    'exam:d3-grammar-1': { prompt: '选出表示过去“不会”的词：When I was four, I ___ read a text message, but now I can.' },
    'exam:d4-sentence-1': { prompt: '用 heavy 的比较级写同义句，只写横线部分。The white plane is lighter than the blue plane. → The blue plane is ___ the white plane.' },
  };
  // The short passage is adapted from the openly licensed English text.
  const familyReadingCredit = '短文改编自 Letta Machoga 的《I like to read!》'
    + '（African Storybook，CC BY 3.0）。原文：https://englishstorybooks.org/stories/en/0087/ '
    + '许可：https://creativecommons.org/licenses/by/3.0/';
  const familyReading = [1, 'read-at-home',
    'At home, I want to read a book to my family. My sister is sleeping. Mum and Grandma are busy. Dad and Grandpa are busy, too. So I read the book to myself.', [
      ['What is the sister doing?', ['She is sleeping.', 'She is reading.', 'She is cooking.'],
        '第二句的 is sleeping 说明姐姐或妹妹正在睡觉。' + familyReadingCredit],
      ['Who listens to the book at the end?', ['No one else.', 'Grandma.', 'Grandpa.'],
        '结尾 to myself 说明说话人读给自己听，家里没有其他人在听。' + familyReadingCredit],
    ]];
  const townReadingCredit = ' 改编自 VOA Learning English 第 2 课及原测验：'
    + 'https://learningenglish.voanews.com/a/3146239/p3.html';
  const townReading = [0, 'meet-anna',
    'Anna is new in the city. Pete introduces her to his friend Jonathan. Jonathan asks where she comes from. Anna says she comes from a small town. Jonathan welcomes her to the city.', [
      ['Where does Anna come from?', ['A small town.', 'A big city.', 'A farm.'],
        '第四句 a small town 是 Anna 原来住的地方。' + townReadingCredit],
      ['Who welcomes Anna to the city?', ['Jonathan.', 'Pete.', 'Anna’s sister.'],
        '最后一句主语是 Jonathan，welcomes 表示欢迎。' + townReadingCredit],
    ]];
  const festivalReadingCredit = ' 改编自 VOA Learning English 第 24 课及原测验：'
    + 'https://learningenglish.voanews.com/a/3444301/p3.html';
  const festivalReading = [1, 'visit-a-festival',
    'Yesterday Anna went to a festival. She saw people from a different culture. They cooked traditional food, danced and played a game with a small ball. The players used their hands. Anna wrote a letter to tell her friend about the festival.', [
      ['What did people cook at the festival?', ['Traditional food.', 'A new kind of cake.', 'Soup for a school lunch.'],
        '第三句 cooked traditional food 表示「做了传统食物」。' + festivalReadingCredit],
      ['How did people play the ball game?', ['They used their hands.', 'They only used their feet.', 'They used long sticks.'],
        '第四句 The players used their hands. 直接说明他们用手打球。' + festivalReadingCredit],
    ]];
  const primaryCredit = (title, file) => ` 改编自木妈AIdea（vickysy）《新课标英语伴读》中的《${title}》。`
    + `原文：https://github.com/vickysy/kebiao-english/blob/470117814a09d5bdd37a95ec22acc0ee9de1e9b5/data/topics/${file}.json `
    + '许可：CC BY 4.0 https://creativecommons.org/licenses/by/4.0/';
  const afterDinnerCredit = primaryCredit('After Dinner', 'L1-05');
  const afterDinner = [0, 'share-the-chores',
    'Grandma cooks dinner for the family. After the meal, Bo wants to watch TV. Amy sees that Grandma is tired. She asks Bo to help. Bo washes the cups and Amy sweeps the floor. Then all three watch TV.', [
      ['Why does Amy ask Bo to help?', ['Grandma is tired.', 'Bo is hungry.', 'The TV is broken.'],
        'Amy 看到奶奶累了，就请 Bo 一起帮忙。' + afterDinnerCredit],
      ['What does Bo do before watching TV?', ['He washes the cups.', 'He sweeps the floor.', 'He cooks dinner.'],
        'Bo 洗杯子，Amy 扫地。题干的 before 要找看电视之前做的事。' + afterDinnerCredit],
    ]];
  const rulesCredit = primaryCredit('Class Three Rules', 'L1-08');
  const classRules = [0, 'class-rules-board',
    'Class Three makes a list of rules together. Come to school on time. Walk across the classroom. Raise your hand if you want to speak. Keep your desk tidy. Say sorry if you make a mistake.', [
      ['What should you do if you want to speak?', ['Raise your hand.', 'Run to the teacher.', 'Clean your desk first.'],
        'Raise your hand if you want to speak. 规定想发言时要举手。' + rulesCredit],
      ['Who makes the rules?', ['The students in Class Three together.', 'The teacher alone.', 'The parents.'],
        '首句的 together 表明班规由三班一起制定。' + rulesCredit],
    ]];
  const seasonsCredit = primaryCredit('Which Season Is the Best?', 'L1-18');
  const favouriteSeason = [1, 'seasons-at-grandmas',
    'Li likes winter because he can play in the snow. Amy likes summer because she can swim. Grandma brings an apple. She says apple trees flower in spring and give us apples in autumn. Now Amy sees that every season has something good.', [
      ['Why does Amy like summer?', ['She can swim.', 'She can play in the snow.', 'The apple trees flower then.'],
        '第二句 because she can swim 给出了 Amy 喜欢夏天的原因。' + seasonsCredit],
      ['What does Grandma show with the apple?', ['Different seasons give us different things.', 'All apples grow in winter.', 'Only summer is a good season.'],
        '奶奶用苹果树春天开花、秋天结果的例子说明不同季节各有好处。' + seasonsCredit],
    ]];
  const licensedReading = {
    g3a: familyReading, g3b: townReading, g4a: afterDinner, g4b: classRules, g5b: favouriteSeason, lower: festivalReading,
  };
  const index = new Map();
  const built = new Map();
  const books = Array.from({ length: 12 }, (_, slot) => {
    const grade = 1 + Math.floor(slot / 2);
    const upper = slot % 2 === 0;
    const code = grade + (upper ? 'A' : 'B');
    const id = grade === 6 ? (upper ? 'upper' : 'lower') : 'g' + code.toLowerCase();
    const prefix = grade < 6 ? '' : upper ? '' : 'LOWER_';
    const suffix = grade < 6 ? '_' + code : '';
    const curriculum = window[prefix + 'CURRICULUM' + suffix];
    const examBank = window[prefix + 'EXAM_BANK' + suffix];
    const label = '一二三四五六'[grade - 1] + '年级' + (upper ? '上册' : '下册');
    const note = grade <= 2 ? '人教版 PEP 预备级' : id === 'lower' ? '主题预习，教学顺序与词表以正式教材为准。' : '';
    if (!curriculum?.units?.length || !Array.isArray(examBank)) throw new Error('试卷教材数据缺失：' + code);
    const papers = Array.from({ length: 10 }, (_, offset) => {
      const number = offset + 1;
      const difficulty = number <= 2 ? 'easy' : number <= 8 ? 'medium' : 'hard';
      return {
        id: 'paper-' + String(number).padStart(2, '0'), number, difficulty,
        difficultyLabel: levels[difficulty].label, difficultyNote: levels[difficulty].note,
        durationMinutes, totalPoints, questionCount, sections,
      };
    });
    const book = { id, label, note, papers };
    index.set(id, { book, curriculum, examBank });
    return book;
  });

  function getBook(bookId) {
    const bookIdFor6 = bookId === 'g6a' ? 'upper' : bookId === 'g6b' ? 'lower' : bookId;
    return index.get(bookIdFor6)?.book;
  }

  // Stable FNV-1a seed, used for option order and tie breaking only.
  function hash(text) {
    let result = 2166136261;
    for (let i = 0; i < text.length; i++) result = Math.imul(result ^ text.charCodeAt(i), 16777619);
    return result >>> 0;
  }

  function stableOrder(items, seed) {
    return items.map((item, position) => ({ item, rank: hash(seed + '|' + item + '|' + position), position }))
      .sort((a, b) => a.rank - b.rank || a.position - b.position).map(({ item }) => item);
  }

  function poolGroup(question, skill) {
    if (question.type === 'listen') return 'listening';
    if (question.passage && question.type === 'choice') return 'reading';
    if (question.type === 'order') return 'order';
    if (question.type === 'choice') return skill === 'meaning' ? 'meaning' : 'grammar';
    if (question.type === 'write') {
      if (['spell', 'dictation', 'forms'].includes(skill)) return skill;
      return skill === 'sentence' ? 'writing' : 'forms';
    }
  }

  function wordCount(text = '') {
    return text.match(/[A-Za-z0-9]+(?:[-’'][A-Za-z0-9]+)*/g)?.length || 0;
  }

  function complexity(candidate) {
    const { answer, audio, passage, prompt, point } = candidate.question;
    if (candidate.group === 'dictation' || candidate.group === 'spell') {
      return Math.min(10, 2 * (wordCount(answer) - 1) + answer.length / 7);
    }
    if (candidate.group === 'reading' || candidate.group === 'listening') {
      return Math.min(10, wordCount(audio || passage) / 5 + (/推断|完形|主旨|排序/.test(point || '') ? 2 : 0));
    }
    if (candidate.group === 'order') return Math.min(10, answer.length * 0.9);
    return Math.min(10, (wordCount(prompt) + wordCount(answer)) / 3);
  }

  function candidatePool(curriculum, examBank) {
    const pools = new Map(plan.flatMap(({ groups }) => groups.map(([group]) => [group, []])));
    const sourceMaterials = new Set();
    const seenVocabChoices = new Set();
    function add(key, unit, skill, question, vocab) {
      const group = poolGroup(question, skill);
      if (!group || !unit) return;
      const material = question.type === 'order' ? question.answer.join(' ') : question.audio || question.passage;
      const fingerprint = normalize([question.prompt, group === 'spell' ? vocab : '', material || ''].join('|'));
      const candidate = { key, unit, skill, question, group, vocab, material, fingerprint };
      candidate.complexity = complexity(candidate);
      pools.get(group).push(candidate);
      if (material && question.type !== 'order') sourceMaterials.add(normalize(material));
    }
    for (const entry of buildEntries(curriculum.units, examBank)) {
      const { key, unit, skill, question, cue } = entry;
      if (!unit) continue;
      const card = skill === 'meaning' && unit.words.find(({ word }) => key === unit.id + '-meaning-' + word);
      const vocab = entry.vocab || (card ? normalize(card.word) : '');
      if (card) seenVocabChoices.add(unit.id + '|' + vocab);
      add(key, unit, skill, {
        ...question,
        ...clarifiedQuestions[key],
        ...(skill === 'spell' ? { prompt: '根据中文写出英文：' + cue } : {}),
        ...(skill === 'dictation' || skill === 'spell'
          ? { explanation: '“' + question.answer + '”表示“' + question.explanation + '”。' } : {}),
      }, vocab);
    }
    for (const unit of curriculum.units) {
      for (const card of unit.words) {
        const vocab = normalize(card.word);
        const other = unit.words.filter((word) => word.word !== card.word);
        if (!seenVocabChoices.has(unit.id + '|' + vocab)) {
          const meanings = [...new Set([card.meaning, ...other.map((word) => word.meaning)])].slice(0, 4);
          if (meanings.length >= 3) add('paper:' + unit.id + ':meaning:' + vocab, unit, 'meaning', {
            type: 'choice', prompt: '选出 ' + card.word + ' 的中文意思。', options: meanings,
            answer: card.meaning, explanation: card.word + ' 表示“' + card.meaning + '”。',
            example: card.example, exampleTranslation: card.translation,
          }, vocab);
        }
        if (!card.example || !card.translation || sourceMaterials.has(normalize(card.example))) continue;
        const translations = [...new Set([card.translation, ...other.map((word) => word.translation).filter(Boolean)])].slice(0, 4);
        if (translations.length < 3) continue;
        for (const group of ['listening', 'reading']) {
          const listen = group === 'listening';
          add('paper:' + unit.id + ':' + group + ':example:' + vocab, unit, group, {
            type: listen ? 'listen' : 'choice',
            prompt: listen ? '听句子，选择与原意相符的一项。' : '读句子，选择与原意相符的一项。',
            options: translations, answer: card.translation,
            ...(listen ? { audio: card.example } : { passage: card.example }),
            explanation: '句子中的 ' + card.word + ' 表示“' + card.meaning + '”。整句意思是“' + card.translation + '”',
          }, vocab);
        }
      }
      for (const pattern of unit.patterns) {
        const words = pattern.sentence.trim().split(/\s+/);
        const word = words.findIndex((text, position) => position > 0 && position < words.length - 1 && /^[a-z']{2,}$/i.test(text));
        if (word < 0) continue;
        const answer = words[word];
        const missing = words.map((text, position) => position === word ? '___' : text).join(' ');
        add('paper:' + unit.id + ':writing:' + normalize(pattern.sentence), unit, 'sentence', {
          type: 'write', prompt: '根据句意和本册句型补写横线部分（' + answer[0].toLowerCase()
            + ' 开头，共 ' + answer.length + ' 个字符）：' + pattern.translation + '\n' + missing,
          answer, explanation: pattern.tip || pattern.sentence, example: pattern.sentence, exampleTranslation: pattern.translation,
        });
      }
    }
    return pools;
  }

  function makeItem(section, points, seed, { key, unit, skill, question }) {
    const { type, prompt, options, answer, alternatives, passage, audio, explanation, example, exampleTranslation, point } = question;
    const item = {
      key, unitId: unit.id, unitLabel: unit.zh, section: section.id, sectionLabel: section.label, points,
      skill, point, type, prompt, answer, alternatives, passage, audio, explanation, example, exampleTranslation,
    };
    if (options) {
      item.options = stableOrder(options, seed + '|' + key);
      if (type === 'order' && grading.isCorrect(item, item.options)) item.options.reverse();
    }
    return item;
  }

  function assemble(book, curriculum, examBank) {
    const pools = candidatePool(curriculum, examBank);
    const usage = new Map();
    const difficultyUsage = new Map();
    return new Map(book.papers.map((meta) => {
      const items = [];
      const unitCounts = new Map();
      const fingerprints = new Set();
      const materials = new Set();
      const vocabulary = new Set();
      const keys = new Set();
      const seed = book.id + '|' + meta.id;
      for (const section of plan) {
        for (const [group, count, points] of section.groups) {
          let slots = count;
          const groupUnits = new Map();
          if (group === 'reading') {
            const pair = originalReading[book.id];
            const reuseOpenReading = meta.number === 3 || (book.id === 'g3a' && meta.number === 6);
            const cluster = (reuseOpenReading ? licensedReading[book.id] : null)
              || (meta.difficulty === 'easy' ? pair[0] : meta.difficulty === 'hard' ? pair[1] : pair[meta.number % 2]);
            const [unitIndex, name, passage, tasks] = cluster;
            const unit = curriculum.units[unitIndex];
            tasks.forEach(([prompt, options, explanation], i) => {
              const key = 'paper:' + unit.id + ':reading:passage-' + name + ':' + (i + 1);
              const question = {
                type: 'choice', passage, prompt, options, answer: options[0], explanation,
                point: options.length === 2 ? '阅读判断' : '短文理解',
              };
              items.push(makeItem(section, points, seed, { key, unit, skill: group, question }));
            });
            slots -= tasks.length;
            materials.add(normalize(passage));
            groupUnits.set(unit.id, tasks.length);
            unitCounts.set(unit.id, (unitCounts.get(unit.id) || 0) + tasks.length);
          }
          const ranked = pools.get(group).map((candidate) => {
            const { key, complexity: size, question } = candidate;
            const difficulty = meta.difficulty === 'easy' ? size * 1.2
              : meta.difficulty === 'hard' ? (10 - size) * 2.7 : Math.abs(size - 4.2) * 0.7;
            const entryUse = usage.get(key) || 0;
            const sameDifficultyUse = difficultyUsage.get(meta.difficulty + '|' + key) || 0;
            const teachingQuestion = group === 'reading' || group === 'listening';
            const examplePenalty = teachingQuestion && key.startsWith('paper:') ? 0.9 : 0;
            const rank = difficulty + entryUse * 1.45 + sameDifficultyUse * (meta.difficulty === 'hard' ? 7 : 1.5) + examplePenalty + hash(seed + '|' + key) / 0x100000000 * 2;
            return { candidate, rank, material: candidate.material ? normalize(candidate.material) : '',
              target: group === 'writing' && question.example ? normalize(question.example) : '' };
          });
          for (let slot = 0; slot < slots; slot++) {
            let winner;
            let best = Infinity;
            for (const item of ranked) {
              const { candidate, rank, material, target } = item;
              const { unit, key, vocab, fingerprint } = candidate;
              if (keys.has(key) || fingerprints.has(fingerprint) || (vocab && vocabulary.has(vocab))
                || (material && materials.has(material)) || (target && materials.has(target))) continue;
              const penalty = (groupUnits.get(unit.id) || 0) * 1.9 + (unitCounts.get(unit.id) || 0) * 0.23;
              if (rank + penalty < best) {
                best = rank + penalty;
                winner = item;
              }
            }
            if (!winner) throw new Error(`${book.id}/${meta.id} 的 ${group} 题目不足`);
            const { candidate, material, target } = winner;
            const { key, unit, vocab, fingerprint } = candidate;
            keys.add(key);
            fingerprints.add(fingerprint);
            if (material) materials.add(material);
            if (target) materials.add(target);
            if (vocab) vocabulary.add(vocab);
            groupUnits.set(unit.id, (groupUnits.get(unit.id) || 0) + 1);
            unitCounts.set(unit.id, (unitCounts.get(unit.id) || 0) + 1);
            usage.set(key, (usage.get(key) || 0) + 1);
            const levelKey = meta.difficulty + '|' + key;
            difficultyUsage.set(levelKey, (difficultyUsage.get(levelKey) || 0) + 1);
            items.push(makeItem(section, points, seed, candidate));
          }
        }
      }
      const revision = hash(JSON.stringify(items)).toString(16).padStart(8, '0');
      return [meta.id, { ...meta, revision, items }];
    }));
  }

  function getPaper(bookId, paperId) {
    const book = getBook(bookId);
    if (!book || !book.papers.some(({ id }) => id === paperId)) return undefined;
    if (!built.has(book.id)) {
      const { curriculum, examBank } = index.get(book.id);
      built.set(book.id, assemble(book, curriculum, examBank));
    }
    return built.get(book.id).get(paperId);
  }

  return { books, getBook, getPaper, ...grading };
})();
