export type ProductPet = '狗狗' | '猫咪'
export type FoodType = '干粮' | '湿粮' | '冻干' | '零食'

export interface Product {
  id: string
  name: string
  brand: string
  petType: ProductPet
  foodType: FoodType
  priceRange: string
  /** 用于排序的参考价（元） */
  price: number
  rating: number // 0–5
  emoji: string
  highlights: string[]
  bestFor: string
  description: string
  feedingTip: string
}

export const products: Product[] = [
  {
    id: 'p1',
    name: '鲜鸡肉无谷成犬粮',
    brand: '悦宠',
    petType: '狗狗',
    foodType: '干粮',
    priceRange: '¥120–180 / 2kg',
    price: 150,
    rating: 4.6,
    emoji: '🍗',
    highlights: ['鲜鸡肉为第一主料', '粗蛋白 ≥ 30%', '添加益生菌护肠胃'],
    bestFor: '挑食、肠胃敏感的成年犬',
    description:
      '以新鲜鸡肉为第一主料，搭配南瓜、蓝莓等天然食材，蛋白质含量高且易吸收。额外添加益生元与益生菌，帮助维持肠道菌群平衡，特别适合换粮后容易软便的狗狗。',
    feedingTip: '建议按体重定量，分两顿喂食；换粮请用 7 天过渡法逐步替换。',
  },
  {
    id: 'p2',
    name: '深海鱼油全期猫粮',
    brand: '喵满分',
    petType: '猫咪',
    foodType: '干粮',
    priceRange: '¥95–150 / 1.5kg',
    price: 120,
    rating: 4.8,
    emoji: '🐟',
    highlights: ['强化牛磺酸', 'Omega-3 亮毛', '低碳水配方'],
    bestFor: '全年龄段、注重毛发的猫咪',
    description:
      '采用深海鱼为主要蛋白来源，富含 Omega-3 脂肪酸，长期食用有助于毛发顺滑、皮肤健康。强化牛磺酸保护心脏与视力，低碳水配方更贴合猫咪的肉食天性。',
    feedingTip: '干粮喂食请保证充足饮水，或搭配湿粮提升水分摄入。',
  },
  {
    id: 'p3',
    name: '鸡肉南瓜主食罐',
    brand: '汪喵厨房',
    petType: '猫咪',
    foodType: '湿粮',
    priceRange: '¥9–13 / 罐',
    price: 11,
    rating: 4.5,
    emoji: '🥫',
    highlights: ['含水量 78%', '无胶无诱食剂', '可作主食'],
    bestFor: '需要补水、年老或挑嘴的猫',
    description:
      '高含水量主食罐，肉块清晰可见，不添加卡拉胶和诱食剂。适口性出色，既能作为日常主食，也能拌入干粮提升进食欲望，尤其适合饮水少、易患泌尿问题的猫咪。',
    feedingTip: '开罐后冷藏并尽快食用；可微微加热提升香气与适口性。',
  },
  {
    id: 'p4',
    name: '冻干鸡心生骨肉拌粮',
    brand: '原野',
    petType: '狗狗',
    foodType: '冻干',
    priceRange: '¥60–90 / 100g',
    price: 75,
    rating: 4.4,
    emoji: '❄️',
    highlights: ['98% 鲜肉冻干', '低温锁住营养', '可拌粮可当零食'],
    bestFor: '想给狗狗加餐提鲜的主人',
    description:
      '98% 鲜肉低温冻干而成，最大程度保留营养与原始风味。可作为拌粮提鲜，也能当作训练奖励。质地酥脆、复水快，是给狗狗加餐的高品质选择。',
    feedingTip: '作为加餐时注意控制总热量，避免与主粮叠加导致摄入过量。',
  },
  {
    id: 'p5',
    name: '幼猫奶糕粮',
    brand: '喵满分',
    petType: '猫咪',
    foodType: '干粮',
    priceRange: '¥110–160 / 1.5kg',
    price: 135,
    rating: 4.7,
    emoji: '🍼',
    highlights: ['高蛋白助发育', '小颗粒易咀嚼', '可泡软喂食'],
    bestFor: '断奶至 12 月龄的幼猫',
    description:
      '专为幼猫设计的高能量奶糕粮，蛋白质与钙磷比例针对快速发育优化。小颗粒易咀嚼，也可用温水泡软给刚断奶的小猫食用，助力骨骼与免疫系统发育。',
    feedingTip: '幼猫建议每天 3–4 餐少量多次；12 月龄后逐步转为成猫粮。',
  },
  {
    id: 'p6',
    name: '磨牙洁齿肉条',
    brand: '悦宠',
    petType: '狗狗',
    foodType: '零食',
    priceRange: '¥25–40 / 袋',
    price: 32,
    rating: 4.3,
    emoji: '🦴',
    highlights: ['训练奖励好帮手', '低脂不上火', '撕咬清洁齿垢'],
    bestFor: '日常训练与奖励',
    description:
      '柔韧有嚼劲的肉条零食，低脂配方不易上火。可手撕成小块用于训练奖励，撕咬过程还有助于减少牙齿表面的食物残渣，是日常互动的好帮手。',
    feedingTip: '零食每日不超过总热量的 10%，吃完记得提供清水。',
  },
  {
    id: 'p7',
    name: '三文鱼冻干猫零食',
    brand: '原野',
    petType: '猫咪',
    foodType: '冻干',
    priceRange: '¥35–55 / 50g',
    price: 45,
    rating: 4.6,
    emoji: '🍤',
    highlights: ['单一成分三文鱼', '富含 Omega-3', '挑嘴猫也爱吃'],
    bestFor: '挑食猫的开胃加餐',
    description:
      '单一成分纯三文鱼冻干，不含任何添加剂，香气浓郁，连挑嘴的猫咪也难以抗拒。富含 Omega-3，可作为奖励零食或拌粮诱食使用。',
    feedingTip: '作为零食适量喂食；用于诱食时可碾碎撒在主粮上。',
  },
  {
    id: 'p8',
    name: '低敏羊肉小型犬粮',
    brand: '悦宠',
    petType: '狗狗',
    foodType: '干粮',
    priceRange: '¥130–200 / 2kg',
    price: 165,
    rating: 4.5,
    emoji: '🐑',
    highlights: ['单一动物蛋白', '小颗粒易吞咽', '适合易过敏体质'],
    bestFor: '皮肤敏感的小型犬',
    description:
      '采用单一动物蛋白（羊肉）配方，降低食物过敏的风险，适合容易出现皮肤瘙痒、泪痕的敏感体质犬。颗粒小巧，专为小型犬的口腔尺寸设计。',
    feedingTip: '怀疑食物过敏时，可在兽医指导下进行排除饮食试验。',
  },
  {
    id: 'p9',
    name: '牛肉蔬菜主食湿粮',
    brand: '汪喵厨房',
    petType: '狗狗',
    foodType: '湿粮',
    priceRange: '¥12–18 / 包',
    price: 15,
    rating: 4.4,
    emoji: '🍖',
    highlights: ['真材实料看得见', '高含水补水分', '适口性极佳'],
    bestFor: '不爱喝水、需要增重的狗狗',
    description:
      '大块牛肉搭配胡萝卜、豌豆等蔬菜，真材实料看得见。高含水量有助补充水分，浓郁香气和软嫩口感对食欲不振或偏瘦的狗狗尤其友好。',
    feedingTip: '可单独喂食，也可拌入干粮；开封后冷藏并尽快吃完。',
  },
]

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

/** 同类宠物的其它产品，用于「相关推荐」。 */
export function getRelatedProducts(product: Product, limit = 3): Product[] {
  return products
    .filter((p) => p.id !== product.id && p.petType === product.petType)
    .slice(0, limit)
}
