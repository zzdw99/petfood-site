export interface Testimonial {
  name: string
  role: string
  avatar: string
  quote: string
}

export const testimonials: Testimonial[] = [
  {
    name: '小鱼干',
    role: '两只英短的铲屎官',
    avatar: '🧑‍🦰',
    quote: '以前买猫粮全看广告，现在学会看成分表了。喂养计算器特别实用，终于知道该喂多少。',
  },
  {
    name: 'Max 爸爸',
    role: '金毛 Max 的主人',
    avatar: '🧔',
    quote: '换粮过渡那篇文章救了我家狗的肠胃，按 7 天法换粮再也没拉过肚子。',
  },
  {
    name: '橘座大人',
    role: '资深养猫人',
    avatar: '👩',
    quote: '内容客观不带货，这点太难得了。把复杂的营养学讲得明明白白，强烈推荐给新手。',
  },
]
