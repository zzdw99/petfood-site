export type ArticleCategory = '选购指南' | '营养知识' | '喂养技巧' | '健康安全'
export type PetType = '通用' | '狗狗' | '猫咪'

export interface Section {
  /** 小标题；省略则视为引言段落，不进入目录 */
  heading?: string
  paragraphs: string[]
}

export interface Article {
  id: string
  title: string
  excerpt: string
  category: ArticleCategory
  petType: PetType
  readMinutes: number
  emoji: string
  author: string
  date: string
  content: Section[]
}

export const articles: Article[] = [
  {
    id: 'read-dog-food-label',
    title: '如何看懂狗粮成分表',
    excerpt: '配料表的排序藏着大学问。学会这几招，一眼分辨出粮食的好坏。',
    category: '选购指南',
    petType: '狗狗',
    readMinutes: 6,
    emoji: '🏷️',
    author: '宠物营养编辑部',
    date: '2026-05-28',
    content: [
      {
        paragraphs: [
          '挑选狗粮时，配料表（成分表）是最值得信赖的信息来源。根据规定，配料必须按照重量从高到低排序，因此排在最前面的成分，往往决定了这袋粮食的基本品质。',
        ],
      },
      {
        heading: '先看配料表前三位',
        paragraphs: [
          '优质狗粮的前几位通常是明确标注的肉类，例如「鸡肉」「去骨牛肉」「三文鱼」。如果排在最前面的是「玉米」「小麦」等谷物，或是笼统的「肉类副产品」，就要多留个心眼。',
        ],
      },
      {
        heading: '警惕「拆分谷物」的把戏',
        paragraphs: [
          '有的产品会把谷物拆成「碎玉米」「玉米蛋白粉」「玉米麸」分别列出，单看每一项排名都不靠前，但加起来可能才是真正的主料。',
        ],
      },
      {
        heading: '关注动物蛋白比例',
        paragraphs: [
          '狗是以肉食为主的杂食动物，充足的动物蛋白比植物蛋白更易吸收。粗蛋白含量一般建议在 25% 以上（成犬），幼犬和运动犬需求更高。',
        ],
      },
      {
        heading: '避开不必要的添加',
        paragraphs: [
          '尽量选择不含人工色素、香精和 BHA/BHT 等争议防腐剂的产品。用「迷迭香提取物」等天然抗氧化剂保鲜的粮食更让人安心。',
        ],
      },
    ],
  },
  {
    id: 'cat-nutrition-basics',
    title: '猫咪到底需要哪些营养？',
    excerpt: '猫是严格的肉食动物，它们的营养需求和狗有本质区别。',
    category: '营养知识',
    petType: '猫咪',
    readMinutes: 7,
    emoji: '🐟',
    author: '宠物营养编辑部',
    date: '2026-05-22',
    content: [
      {
        paragraphs: [
          '很多人不知道，猫是「严格肉食动物」（obligate carnivore）。这意味着它们必须从动物性食物中获取某些关键营养，无法像人或狗那样靠植物合成。',
        ],
      },
      {
        heading: '牛磺酸不可或缺',
        paragraphs: [
          '牛磺酸是一种氨基酸，缺乏会导致猫咪失明甚至心脏病。它几乎只存在于动物组织中，所以合格的猫粮都会额外强化牛磺酸。',
        ],
      },
      {
        heading: '高蛋白、适量脂肪、低碳水',
        paragraphs: [
          '猫对碳水化合物的利用能力很弱，理想的猫粮应以动物蛋白为主，谷物含量低。脂肪则是它们重要的能量来源。',
        ],
      },
      {
        heading: '维生素 A 必须来自动物',
        paragraphs: [
          '猫无法把植物中的 β-胡萝卜素有效转化为维生素 A，因此饮食中需要直接含有这些成分，花生四烯酸同理。',
        ],
      },
      {
        heading: '别忘了「水」',
        paragraphs: [
          '猫天生饮水少，长期吃干粮容易缺水，增加泌尿系统疾病风险。适当搭配湿粮，或鼓励多喝水，对猫的健康非常重要。',
        ],
      },
    ],
  },
  {
    id: 'wet-vs-dry',
    title: '干粮还是湿粮？一文说清优缺点',
    excerpt: '不是非此即彼。了解两者差异，给毛孩子搭配最合适的饮食。',
    category: '喂养技巧',
    petType: '通用',
    readMinutes: 5,
    emoji: '🥫',
    author: '王医生',
    date: '2026-05-15',
    content: [
      {
        paragraphs: ['干粮和湿粮各有所长，没有绝对的好坏，关键看你家宠物的具体情况。'],
      },
      {
        heading: '干粮的优缺点',
        paragraphs: [
          '优点：性价比高、便于保存、可自由采食，颗粒的摩擦还有一定的清洁牙齿作用。缺点是含水量低（通常约 10%），对饮水少的猫咪不够友好。',
        ],
      },
      {
        heading: '湿粮的优缺点',
        paragraphs: [
          '优点：含水量高达 75% 以上，适口性好、有助补水，对挑食、年老或需要控制体重的宠物很有帮助。缺点是开封后不易保存、单位成本更高。',
        ],
      },
      {
        heading: '混合喂养更省心',
        paragraphs: [
          '以干粮为主、湿粮为辅，既兼顾经济与便利，又能提升适口性和水分摄入。无论哪种，换粮都要循序渐进，给肠胃一个适应过程。',
        ],
      },
    ],
  },
  {
    id: 'foods-toxic-to-pets',
    title: '这些「人类食物」对宠物有毒，千万别喂',
    excerpt: '巧克力、洋葱、葡萄……餐桌上的常见食物，可能是致命威胁。',
    category: '健康安全',
    petType: '通用',
    readMinutes: 5,
    emoji: '⚠️',
    author: '王医生',
    date: '2026-05-10',
    content: [
      {
        paragraphs: [
          '出于爱，我们常想和宠物分享食物，但有些对人无害的东西，对猫狗却可能致命。下面这份清单请务必牢记。',
        ],
      },
      {
        heading: '巧克力与咖啡',
        paragraphs: ['含可可碱和咖啡因，会引起呕吐、心律失常甚至死亡，黑巧克力毒性更强。'],
      },
      {
        heading: '洋葱、大蒜、韭菜',
        paragraphs: ['会破坏红细胞，导致溶血性贫血，且不论生熟都有害。'],
      },
      {
        heading: '葡萄与葡萄干',
        paragraphs: ['即使少量也可能引起犬类急性肾衰竭，机制尚不完全清楚，绝对禁止。'],
      },
      {
        heading: '木糖醇及其他',
        paragraphs: [
          '木糖醇（常见于无糖口香糖、部分花生酱）会让狗血糖骤降、损伤肝脏。此外，酒精、夏威夷果、生面团等也都在黑名单上。',
          '一旦误食，请立即联系兽医并说明食物种类和大概份量，不要自行催吐，以免造成二次伤害。',
        ],
      },
    ],
  },
  {
    id: 'puppy-feeding-guide',
    title: '幼犬喂养：分阶段的进食指南',
    excerpt: '从断奶到成年，幼犬每个阶段的喂养重点都不一样。',
    category: '喂养技巧',
    petType: '狗狗',
    readMinutes: 6,
    emoji: '🐶',
    author: '李训导师',
    date: '2026-05-04',
    content: [
      {
        paragraphs: [
          '幼犬生长迅速，对能量和营养的需求远高于成犬，科学喂养能为它打下一生的健康基础。',
        ],
      },
      {
        heading: '断奶期（3–8 周）',
        paragraphs: ['用温水或羊奶把幼犬粮泡软，方便尚未长齐牙齿的小狗进食，少量多次。'],
      },
      {
        heading: '快速生长期（2–6 月）',
        paragraphs: [
          '每天分 3–4 餐，选择专门的「幼犬粮」，它的蛋白质、钙磷比例都针对发育做了优化。',
        ],
      },
      {
        heading: '青少年期（6–12 月）',
        paragraphs: [
          '可逐渐减少到每天 2 餐。大型犬发育更慢，建议吃幼犬粮到 12–18 个月再转成犬粮。注意控制体重，过快生长反而会增加大型犬的关节风险。',
        ],
      },
    ],
  },
  {
    id: 'grain-free-truth',
    title: '「无谷物」狗粮真的更好吗？',
    excerpt: '无谷物是营销噱头还是科学选择？理性看待这个热门标签。',
    category: '选购指南',
    petType: '通用',
    readMinutes: 6,
    emoji: '🌾',
    author: '宠物营养编辑部',
    date: '2026-04-26',
    content: [
      {
        paragraphs: [
          '近年来「无谷物（Grain-Free）」成了高端粮的标配卖点，但它真的适合所有宠物吗？答案是：不一定。',
        ],
      },
      {
        heading: '无谷物的初衷',
        paragraphs: [
          '用豌豆、土豆等替代玉米小麦，理论上更接近肉食天性、也方便对谷物过敏的个体。但真正对谷物过敏的宠物其实很少，更常见的过敏原反而是某些动物蛋白。',
        ],
      },
      {
        heading: '需要留意的争议',
        paragraphs: [
          '部分研究提示某些无谷物配方（大量豆类/土豆）可能与犬类扩张型心肌病（DCM）存在关联，目前学界仍在研究中。',
        ],
      },
      {
        heading: '怎么选才稳妥',
        paragraphs: [
          '无谷物本身没有错，但它不等于「更高级」。挑粮时更应关注整体配方的均衡。如果宠物没有明确的谷物过敏，一款配方科学、口碑可靠的常规粮往往就是稳妥之选。',
        ],
      },
    ],
  },
  {
    id: 'how-to-switch-food',
    title: '换粮不踩坑：7 天过渡法',
    excerpt: '突然换粮会让肠胃闹脾气。掌握循序渐进的过渡节奏。',
    category: '喂养技巧',
    petType: '通用',
    readMinutes: 4,
    emoji: '🔄',
    author: '王医生',
    date: '2026-04-18',
    content: [
      {
        paragraphs: [
          '无论是升级粮食还是更换品牌，突然换粮都可能引起呕吐、腹泻。正确的做法是用一周左右逐步过渡。',
        ],
      },
      {
        heading: '七天过渡比例',
        paragraphs: [
          '第 1–2 天：新粮 25% + 旧粮 75%。',
          '第 3–4 天：新粮 50% + 旧粮 50%。',
          '第 5–6 天：新粮 75% + 旧粮 25%。',
          '第 7 天起：100% 新粮。',
        ],
      },
      {
        heading: '出现软便怎么办',
        paragraphs: [
          '期间留意便便状态，若出现软便，就放慢节奏、维持当前比例多喂两天。肠胃特别敏感的宠物，可以把过渡期延长到 10–14 天。',
        ],
      },
    ],
  },
  {
    id: 'senior-pet-diet',
    title: '老年宠物的饮食该怎么调整？',
    excerpt: '步入老年，代谢和消化都在变。饮食也要跟着升级。',
    category: '营养知识',
    petType: '通用',
    readMinutes: 5,
    emoji: '🧓',
    author: '李训导师',
    date: '2026-04-09',
    content: [
      {
        paragraphs: [
          '猫狗一般 7 岁左右进入老年期，活动量下降、代谢变慢，消化吸收能力也不如从前，饮食需要相应调整。',
        ],
      },
      {
        heading: '控制热量、防止肥胖',
        paragraphs: [
          '老年宠物更易发胖，可选择热量略低、纤维适中的老年粮，帮助维持理想体重。',
        ],
      },
      {
        heading: '保证优质蛋白',
        paragraphs: [
          '现在更主张「保量提质」——用易消化的优质蛋白维持肌肉量，除非有肾脏问题需遵医嘱限蛋白。',
        ],
      },
      {
        heading: '关注关节与适口性',
        paragraphs: [
          '含葡萄糖胺、软骨素、Omega-3 的配方有助关节健康。牙口变差的老年宠物，可改用湿粮或把干粮泡软，少食多餐。',
        ],
      },
    ],
  },
  {
    id: 'cat-weight-management',
    title: '猫咪太胖了？科学减重指南',
    excerpt: '肥胖是猫咪健康的隐形杀手。别靠饿，要靠科学。',
    category: '健康安全',
    petType: '猫咪',
    readMinutes: 6,
    emoji: '⚖️',
    author: '王医生',
    date: '2026-03-30',
    content: [
      {
        paragraphs: [
          '据统计，相当比例的家猫超重或肥胖，这会显著增加糖尿病、关节炎和泌尿问题的风险。减重要科学，绝不能粗暴断食。',
        ],
      },
      {
        heading: '先判断胖瘦',
        paragraphs: [
          '用「体况评分（BCS）」自查：从上方看应有腰线，轻触能摸到肋骨但不明显凸出，就比较理想。',
        ],
      },
      {
        heading: '切忌快速减重',
        paragraphs: [
          '猫咪短期内大幅节食可能引发危险的「脂肪肝」。理想速度是每周减少体重的 0.5%–1%。',
        ],
      },
      {
        heading: '调整结构 + 增加运动',
        paragraphs: [
          '增加高蛋白、适量增加水分（湿粮）有助于减脂保肌、增强饱腹感。再用逗猫棒、漏食玩具让猫咪「为食物而动」。减重期间务必定期称重、必要时咨询兽医。',
        ],
      },
    ],
  },
  {
    id: 'reading-guaranteed-analysis',
    title: '保证成分分析（GA）怎么读？',
    excerpt: '粗蛋白、粗脂肪、粗纤维……包装上这串数字到底什么意思。',
    category: '选购指南',
    petType: '通用',
    readMinutes: 5,
    emoji: '🔬',
    author: '宠物营养编辑部',
    date: '2026-03-21',
    content: [
      {
        paragraphs: [
          '除了配料表，包装上的「保证成分分析（Guaranteed Analysis）」是另一组关键信息，它给出各营养素的最低/最高百分比。',
        ],
      },
      {
        heading: '粗蛋白与粗脂肪',
        paragraphs: [
          '粗蛋白（最低）反映蛋白质含量，但「粗」指化学测出的总量，不区分来源好坏，要结合配料表看。粗脂肪（最低）是能量与必需脂肪酸来源，运动量大的宠物需求更高。',
        ],
      },
      {
        heading: '粗纤维与水分',
        paragraphs: [
          '粗纤维（最高）有助肠道蠕动，但过高会稀释营养。水分（最高）干粮通常 ≤10%、湿粮可达 75% 以上。',
        ],
      },
      {
        heading: '为什么要换算「干物质基础」',
        paragraphs: [
          '正因为含水量差异巨大，干湿粮的数值不能直接横向比较，需要换算成「干物质基础（DM）」后再对比才公平。',
        ],
      },
    ],
  },
]

export function getArticle(id: string): Article | undefined {
  return articles.find((a) => a.id === id)
}

/** 同分类的其它文章，用于「相关阅读」。 */
export function getRelated(article: Article, limit = 3): Article[] {
  return articles
    .filter((a) => a.id !== article.id && a.category === article.category)
    .slice(0, limit)
}
