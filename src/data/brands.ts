import { products, type Product } from './products'

export interface Brand {
  name: string
  emoji: string
  tagline: string
  description: string
}

export const brands: Brand[] = [
  {
    name: '悦宠',
    emoji: '🐕',
    tagline: '专注犬类全阶段营养',
    description:
      '悦宠主打高动物蛋白的犬粮与功能性零食，配方注重肠胃与皮肤健康，是性价比之选。',
  },
  {
    name: '喵满分',
    emoji: '😺',
    tagline: '懂猫的营养专家',
    description:
      '喵满分围绕猫咪的肉食天性打造产品，强化牛磺酸与 Omega-3，覆盖幼猫到成猫的全周期。',
  },
  {
    name: '汪喵厨房',
    emoji: '🍲',
    tagline: '真材实料的鲜食湿粮',
    description:
      '汪喵厨房专注主食罐与湿粮，无胶无诱食剂，高含水、看得见的肉块，适口性出色。',
  },
  {
    name: '原野',
    emoji: '🌿',
    tagline: '回归自然的冻干工艺',
    description:
      '原野以低温冻干技术见长，最大限度保留鲜肉的营养与风味，提供高品质的加餐选择。',
  },
]

export function getBrand(name: string): Brand | undefined {
  return brands.find((b) => b.name === name)
}

export function productsByBrand(name: string): Product[] {
  return products.filter((p) => p.brand === name)
}
