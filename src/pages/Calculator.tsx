import { useMemo, useState } from 'react'

type Pet = 'dog' | 'cat'
type Stage = 'puppy' | 'adult' | 'senior'
type Activity = 'low' | 'normal' | 'high'

const STAGE_LABEL: Record<Stage, string> = {
  puppy: '幼年（生长期）',
  adult: '成年',
  senior: '老年',
}

const ACTIVITY_LABEL: Record<Activity, string> = {
  low: '偏少（绝育/室内为主）',
  normal: '正常',
  high: '活跃（运动量大）',
}

/**
 * 估算每日喂食量（克）。
 * 基于静息能量需求 RER = 70 × 体重^0.75，
 * 再乘以阶段/活动系数得到每日能量需求 DER，
 * 最后按粮食热量密度（约 3.5 kcal/g 干粮）换算成克数。
 */
function estimate(pet: Pet, stage: Stage, activity: Activity, weight: number) {
  if (!weight || weight <= 0) return null

  const rer = 70 * Math.pow(weight, 0.75)

  // 阶段系数
  let factor = 1
  if (stage === 'puppy') factor = pet === 'dog' ? 2.0 : 2.5
  else if (stage === 'senior') factor = pet === 'dog' ? 1.4 : 1.1
  else factor = pet === 'dog' ? 1.6 : 1.2

  // 活动微调
  if (activity === 'low') factor -= 0.2
  else if (activity === 'high') factor += 0.2

  const der = rer * Math.max(factor, 0.8)
  const kcalPerGram = 3.5 // 典型干粮能量密度
  const grams = der / kcalPerGram

  return {
    kcal: Math.round(der),
    grams: Math.round(grams),
  }
}

export function Calculator() {
  const [pet, setPet] = useState<Pet>('dog')
  const [stage, setStage] = useState<Stage>('adult')
  const [activity, setActivity] = useState<Activity>('normal')
  const [weight, setWeight] = useState('')

  const result = useMemo(
    () => estimate(pet, stage, activity, parseFloat(weight)),
    [pet, stage, activity, weight],
  )

  return (
    <div className="page">
      <header className="page-head">
        <h1>🧮 每日喂养量计算器</h1>
        <p>输入宠物信息，估算每天大致的喂食克数与热量需求。</p>
      </header>

      <div className="calc-grid">
        <form className="calc-form" onSubmit={(e) => e.preventDefault()}>
          <div className="calc-field">
            <label>宠物类型</label>
            <div className="seg">
              <button type="button" className={pet === 'dog' ? 'on' : ''} onClick={() => setPet('dog')}>
                🐶 狗狗
              </button>
              <button type="button" className={pet === 'cat' ? 'on' : ''} onClick={() => setPet('cat')}>
                🐱 猫咪
              </button>
            </div>
          </div>

          <div className="calc-field">
            <label htmlFor="weight">体重（公斤）</label>
            <input
              id="weight"
              type="number"
              min="0"
              step="0.1"
              placeholder="例如 5"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>

          <div className="calc-field">
            <label>生命阶段</label>
            <select value={stage} onChange={(e) => setStage(e.target.value as Stage)}>
              {(Object.keys(STAGE_LABEL) as Stage[]).map((s) => (
                <option key={s} value={s}>
                  {STAGE_LABEL[s]}
                </option>
              ))}
            </select>
          </div>

          <div className="calc-field">
            <label>活动量</label>
            <select value={activity} onChange={(e) => setActivity(e.target.value as Activity)}>
              {(Object.keys(ACTIVITY_LABEL) as Activity[]).map((a) => (
                <option key={a} value={a}>
                  {ACTIVITY_LABEL[a]}
                </option>
              ))}
            </select>
          </div>
        </form>

        <div className="calc-result">
          {result ? (
            <>
              <p className="calc-result-label">建议每日喂食量约</p>
              <p className="calc-grams">{result.grams} 克</p>
              <p className="calc-kcal">≈ {result.kcal} 大卡 / 天</p>
              <p className="calc-tip">
                建议分 {stage === 'puppy' ? '3–4' : '2'} 顿喂食。
              </p>
            </>
          ) : (
            <p className="calc-empty">👈 填写体重后，这里会显示结果</p>
          )}
        </div>
      </div>

      <div className="detail-note">
        ⚠️ 该结果基于通用公式（RER = 70 × 体重^0.75）估算，按干粮约 3.5 大卡/克换算，仅供参考。
        实际需求受品种、绝育、健康状况和粮食热量密度影响，请以粮袋说明和兽医建议为准。
      </div>
    </div>
  )
}
