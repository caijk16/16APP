import { Header } from "../components/Header";
import { Card } from "../components/Card";
import { babyProfile } from "../data/mock";

export function ProfilePage() {
  return (
    <div className="px-4 pb-2">
      <Header title="我的" subtitle="家庭共享 · 备份导出 · 设置" />

      <Card tone="pink" className="mt-4">
        <div className="flex items-center gap-4">
          <div
            className={`flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br ${babyProfile.avatarColor} text-3xl shadow-card`}
          >
            👶
          </div>
          <div>
            <p className="text-lg font-extrabold text-ink">{babyProfile.name}</p>
            <p className="text-sm font-semibold text-ink-muted">切换宝宝档案 · 多胎支持（后续）</p>
          </div>
        </div>
      </Card>

      <section className="mt-4 space-y-3">
        <Card tone="mint">
          <p className="text-xs font-extrabold uppercase tracking-wider text-ink-muted">家庭共享</p>
          <p className="mt-1 font-extrabold text-ink">邀请家人一起记录</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-full bg-white px-3 py-1.5 text-xs font-extrabold">妈妈 · 可写</span>
            <span className="rounded-full bg-white/70 px-3 py-1.5 text-xs font-extrabold">爸爸 · 可写</span>
            <span className="rounded-full bg-white/70 px-3 py-1.5 text-xs font-extrabold">奶奶 · 只读</span>
          </div>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              className="flex-1 rounded-2xl bg-ink py-3 text-sm font-extrabold text-white tap-scale"
            >
              生成邀请码
            </button>
            <button
              type="button"
              className="flex-1 rounded-2xl bg-white py-3 text-sm font-extrabold text-ink tap-scale"
            >
              邀请链接
            </button>
          </div>
        </Card>

        <Card tone="lavender">
          <p className="font-extrabold text-ink">权限管理</p>
          <p className="mt-1 text-xs font-semibold text-ink-muted">每位成员可设为只读或可写；敏感模块可单独关闭</p>
          <ul className="mt-3 space-y-2 text-sm font-bold text-ink-muted">
            <li className="flex justify-between rounded-xl bg-white/60 px-3 py-2">
              <span>爷爷</span>
              <span className="text-ink">只读</span>
            </li>
            <li className="flex justify-between rounded-xl bg-white/60 px-3 py-2">
              <span>育儿嫂</span>
              <span className="text-ink">可写（不含删除）</span>
            </li>
          </ul>
        </Card>

        <Card tone="cream">
          <p className="font-extrabold text-ink">本地备份 / 导出</p>
          <p className="mt-1 text-xs font-semibold text-ink-muted">导出全部照片与记录为 PDF / CSV（演示按钮）</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button type="button" className="rounded-2xl bg-white py-3 text-xs font-extrabold tap-scale">
              导出 PDF 回顾册
            </button>
            <button type="button" className="rounded-2xl bg-macaron-mint/80 py-3 text-xs font-extrabold tap-scale">
              导出 CSV 数据
            </button>
          </div>
        </Card>

        <Card tone="white">
          <p className="font-extrabold text-ink">关于演示</p>
          <p className="mt-2 text-sm font-semibold leading-relaxed text-ink-muted">
            本页为「萌宝手记」前端界面原型，用于确认视觉与信息架构。确认后可在 iOS（SwiftUI）与微信小程序端按相同设计系统分别实现；相册 AI、推送、云端同步等将对接后端与原生能力。
          </p>
        </Card>
      </section>
    </div>
  );
}
