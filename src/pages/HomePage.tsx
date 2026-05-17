import { Link } from "react-router-dom";
import { Header } from "../components/Header";
import { Card } from "../components/Card";
import { babyProfile, milestoneSamples } from "../data/mock";

export function HomePage() {
  return (
    <div className="px-4 pb-2">
      <Header
        title={`你好，${babyProfile.name}的家人们`}
        subtitle={`${babyProfile.birthDate} · 成长第 286 天`}
        right={
          <div
            className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${babyProfile.avatarColor} text-2xl shadow-card`}
          >
            🧸
          </div>
        }
      />

      <section className="mt-4 space-y-4">
        <Card tone="cream" className="relative overflow-hidden">
          <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-macaron-mint/40" />
          <p className="relative text-xs font-extrabold uppercase tracking-wider text-ink-muted">今日摘要</p>
          <h2 className="relative mt-1 text-lg font-extrabold text-ink">2026年3月31日</h2>
          <ul className="relative mt-3 space-y-2 text-sm font-semibold text-ink">
            <li className="flex items-center gap-2">
              <span className="rounded-full bg-macaron-mint px-2 py-0.5 text-xs text-ink">相册</span>
              新增 6 张照片 · 收藏 1 张
            </li>
            <li className="flex items-center gap-2">
              <span className="rounded-full bg-macaron-pink px-2 py-0.5 text-xs text-ink">喂养</span>
              母乳 5 次 · 奶粉 120ml
            </li>
            <li className="flex items-center gap-2">
              <span className="rounded-full bg-macaron-lavender px-2 py-0.5 text-xs text-ink">睡眠</span>
              共 13.5h · 标记「易醒」
            </li>
            <li className="flex items-center gap-2">
              <span className="rounded-full bg-white/80 px-2 py-0.5 text-xs text-ink">疫苗</span>
              脊灰 IPV 临近（5 天内）
            </li>
          </ul>
          <Link
            to="/records"
            className="relative mt-4 inline-flex items-center gap-1 rounded-2xl bg-ink px-4 py-2.5 text-sm font-bold text-white tap-scale"
          >
            查看详细记录 →
          </Link>
        </Card>

        <div className="grid grid-cols-2 gap-3">
          <Link to="/album" className="tap-scale">
            <Card tone="mint" className="h-full min-h-[120px]">
              <span className="text-2xl">📷</span>
              <p className="mt-2 font-extrabold text-ink">宝宝相册</p>
              <p className="mt-1 text-xs font-semibold text-ink-muted">时间轴 · 地点 · AI 归类</p>
            </Card>
          </Link>
          <Link to="/records" className="tap-scale">
            <Card tone="pink" className="h-full min-h-[120px]">
              <span className="text-2xl">🍼</span>
              <p className="mt-2 font-extrabold text-ink">喂养睡眠</p>
              <p className="mt-1 text-xs font-semibold text-ink-muted">计时器与统计图表</p>
            </Card>
          </Link>
          <Link to="/records#growth" className="tap-scale">
            <Card tone="lavender" className="h-full min-h-[120px]">
              <span className="text-2xl">📏</span>
              <p className="mt-2 font-extrabold text-ink">生长曲线</p>
              <p className="mt-1 text-xs font-semibold text-ink-muted">WHO 百分位</p>
            </Card>
          </Link>
          <Link to="/vaccine" className="tap-scale">
            <Card tone="cream" className="h-full min-h-[120px]">
              <span className="text-2xl">💉</span>
              <p className="mt-2 font-extrabold text-ink">疫苗计划</p>
              <p className="mt-1 text-xs font-semibold text-ink-muted">提醒与接种记录</p>
            </Card>
          </Link>
        </div>

        <Card tone="white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-ink-muted">成长里程碑</p>
              <p className="mt-1 font-extrabold text-ink">时间线</p>
            </div>
            <button
              type="button"
              className="rounded-2xl bg-macaron-mint px-3 py-1.5 text-xs font-extrabold text-ink tap-scale active:animate-bounceSoft"
            >
              + 添加
            </button>
          </div>
          <ul className="mt-4 space-y-3">
            {milestoneSamples.map((m) => (
              <li
                key={m.id}
                className="flex items-center gap-3 rounded-2xl border border-macaron-lavender/40 bg-macaron-lilac/50 px-3 py-3"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
                  {m.hasPhoto ? "🖼️" : "✨"}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-extrabold text-ink">{m.title}</p>
                  <p className="text-xs font-semibold text-ink-muted">{m.date}</p>
                </div>
                <span className="text-ink-soft">›</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card tone="mint" className="flex flex-wrap items-center gap-3">
          <div className="flex-1">
            <p className="text-xs font-extrabold text-ink-muted">纪念日倒计时</p>
            <p className="mt-1 text-sm font-extrabold text-ink">距离百天还剩 12 天（演示）</p>
          </div>
          <div className="rounded-2xl bg-white/80 px-4 py-2 text-center shadow-sm">
            <p className="text-2xl font-extrabold text-ink">12</p>
            <p className="text-[10px] font-bold text-ink-muted">天</p>
          </div>
        </Card>
      </section>
    </div>
  );
}
