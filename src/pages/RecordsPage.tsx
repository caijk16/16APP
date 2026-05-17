import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Header } from "../components/Header";
import { Card } from "../components/Card";

const recordTabs = [
  { id: "feed", label: "喂养", emoji: "🍼" },
  { id: "sleep", label: "睡眠", emoji: "🌙" },
  { id: "growth", label: "生长", emoji: "📏" },
  { id: "health", label: "用药/健康", emoji: "💊" },
  { id: "diaper", label: "换尿布", emoji: "🧷" },
  { id: "teeth", label: "出牙", emoji: "🦷" },
  { id: "diary", label: "日记/语音", emoji: "🎙️" },
] as const;

type TabId = (typeof recordTabs)[number]["id"];

export function RecordsPage() {
  const location = useLocation();
  const [tab, setTab] = useState<TabId>("feed");

  useEffect(() => {
    if (location.hash === "#growth") setTab("growth");
  }, [location.hash]);

  return (
    <div className="px-4 pb-2">
      <Header title="成长记录" subtitle="喂养 · 睡眠 · 生长 · 健康" />

      <div className="scrollbar-hide -mx-1 mt-3 flex gap-2 overflow-x-auto pb-1">
        {recordTabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-extrabold tap-scale ${
              tab === t.id
                ? "bg-gradient-to-r from-macaron-cream to-macaron-pink text-ink shadow-card"
                : "bg-white/70 text-ink-muted"
            }`}
          >
            <span>{t.emoji}</span>
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-4">
        {tab === "feed" && <FeedPanel />}
        {tab === "sleep" && <SleepPanel />}
        {tab === "growth" && <GrowthPanel />}
        {tab === "health" && <HealthPanel />}
        {tab === "diaper" && <DiaperPanel />}
        {tab === "teeth" && <TeethPanel />}
        {tab === "diary" && <DiaryPanel />}
      </div>
    </div>
  );
}

function FeedPanel() {
  return (
    <div className="space-y-4">
      <Card tone="mint">
        <p className="text-xs font-extrabold uppercase tracking-wider text-ink-muted">计时器（演示）</p>
        <div className="mt-3 flex items-center justify-between gap-3">
          <div>
            <p className="text-3xl font-extrabold tabular-nums text-ink">18:32</p>
            <p className="text-xs font-semibold text-ink-muted">本次已进行</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              className="rounded-2xl bg-macaron-pink px-5 py-3 text-sm font-extrabold text-ink tap-scale"
            >
              开始喂奶
            </button>
            <button
              type="button"
              className="rounded-2xl bg-ink px-5 py-3 text-sm font-extrabold text-white tap-scale active:animate-bounceSoft"
            >
              结束
            </button>
          </div>
        </div>
      </Card>

      <Card tone="white">
        <p className="font-extrabold text-ink">快速记录</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {["母乳", "奶粉", "辅食"].map((label) => (
            <button
              key={label}
              type="button"
              className="rounded-2xl bg-macaron-cream py-3 text-sm font-extrabold text-ink tap-scale"
            >
              {label}
            </button>
          ))}
        </div>
        <div className="mt-4 grid gap-3">
          <label className="block text-xs font-extrabold text-ink-muted">
            时长（分钟）
            <input
              type="number"
              placeholder="例如 15"
              className="mt-1 w-full rounded-2xl border-2 border-macaron-mint/50 bg-white px-4 py-3 text-sm font-semibold text-ink outline-none focus:border-macaron-lavender"
            />
          </label>
          <label className="block text-xs font-extrabold text-ink-muted">
            奶量（ml）/ 辅食内容
            <input
              type="text"
              placeholder="120 或 南瓜泥两勺"
              className="mt-1 w-full rounded-2xl border-2 border-macaron-mint/50 bg-white px-4 py-3 text-sm font-semibold text-ink outline-none focus:border-macaron-lavender"
            />
          </label>
        </div>
        <button
          type="button"
          className="mt-4 w-full rounded-3xl bg-gradient-to-r from-macaron-mint to-macaron-lavender py-4 text-sm font-extrabold text-ink shadow-sm tap-scale"
        >
          保存记录 ✓
        </button>
      </Card>

      <Card tone="lavender">
        <p className="font-extrabold text-ink">今日 / 本周统计（演示图表位）</p>
        <div className="mt-4 flex h-36 items-end justify-between gap-2 rounded-2xl bg-white/70 px-3 pb-2 pt-4">
          {[40, 65, 35, 80, 55, 70, 45].map((h, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <div
                className="w-full max-w-[28px] rounded-t-xl bg-gradient-to-t from-macaron-pink to-macaron-cream"
                style={{ height: `${h}%` }}
              />
              <span className="text-[10px] font-bold text-ink-muted">{i + 1}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-center text-xs font-semibold text-ink-muted">7 日喂养次数 · 点击可切换总量</p>
      </Card>
    </div>
  );
}

function SleepPanel() {
  return (
    <div className="space-y-4">
      <Card tone="pink">
        <div className="flex flex-wrap gap-2">
          <button type="button" className="flex-1 rounded-2xl bg-white py-4 text-sm font-extrabold text-ink tap-scale">
            入睡
          </button>
          <button type="button" className="flex-1 rounded-2xl bg-ink py-4 text-sm font-extrabold text-white tap-scale">
            醒来
          </button>
        </div>
        <p className="mt-3 text-center text-sm font-bold text-ink-muted">单次时长将自动计算 · 支持夜间连续睡眠分段</p>
      </Card>

      <Card tone="white">
        <p className="font-extrabold text-ink">睡眠质量标签</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {["安稳", "易醒", "哭闹", "哼唧", "夜奶多"].map((tag) => (
            <button
              key={tag}
              type="button"
              className="rounded-full bg-macaron-mint/60 px-4 py-2 text-xs font-extrabold text-ink tap-scale"
            >
              {tag}
            </button>
          ))}
        </div>
        <p className="mt-4 text-sm font-semibold text-ink-muted">昨夜总睡眠（演示）：<strong className="text-ink">11h 20m</strong></p>
      </Card>
    </div>
  );
}

function GrowthPanel() {
  return (
    <div className="space-y-4">
      <Card tone="cream">
        <label className="block text-xs font-extrabold text-ink-muted">
          测量日期
          <input
            type="date"
            className="mt-1 w-full rounded-2xl border-2 border-macaron-pink/40 bg-white px-4 py-3 text-sm font-semibold"
          />
        </label>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <Field label="身高 cm" placeholder="68.5" />
          <Field label="体重 kg" placeholder="8.2" />
          <Field label="头围 cm" placeholder="42.0" />
        </div>
        <button
          type="button"
          className="mt-4 w-full rounded-3xl bg-ink py-4 text-sm font-extrabold text-white tap-scale active:animate-bounceSoft"
        >
          保存并更新曲线
        </button>
      </Card>

      <Card tone="mint">
        <p className="font-extrabold text-ink">WHO 生长曲线（演示）</p>
        <p className="mt-1 text-xs font-semibold text-ink-muted">双指缩放 · 横滑查看历史 · 百分位带来源说明</p>
        <div className="mt-4 h-48 rounded-2xl border-2 border-dashed border-macaron-lavender/50 bg-white/80 p-3">
          <svg viewBox="0 0 200 120" className="h-full w-full text-macaron-pink">
            <path
              d="M10 100 Q50 80 90 70 T170 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M10 95 Q60 75 100 55 T180 35"
              fill="none"
              stroke="#D4F1F9"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
            <path
              d="M10 105 Q55 95 95 88 T175 70"
              fill="none"
              stroke="#E0D4FF"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
            <circle cx="140" cy="58" r="5" fill="#5C4B5A" />
          </svg>
        </div>
        <p className="mt-2 text-center text-[11px] font-bold text-ink-muted">实线：宝宝体重 · 虚线：P50 / P15 参考带</p>
      </Card>
    </div>
  );
}

function Field({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="block text-[10px] font-extrabold text-ink-muted">
      {label}
      <input
        type="text"
        placeholder={placeholder}
        className="mt-1 w-full rounded-xl border border-macaron-mint/50 bg-white px-2 py-2 text-sm font-bold text-ink"
      />
    </label>
  );
}

function HealthPanel() {
  return (
    <div className="space-y-4">
      <Card tone="white">
        <p className="font-extrabold text-ink">用药记录</p>
        <div className="mt-3 space-y-3">
          <input
            placeholder="药品名称"
            className="w-full rounded-2xl border-2 border-macaron-cream bg-macaron-cream/30 px-4 py-3 text-sm font-semibold"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              placeholder="剂量"
              className="rounded-2xl border-2 border-macaron-mint/40 px-3 py-3 text-sm font-semibold"
            />
            <input
              type="time"
              className="rounded-2xl border-2 border-macaron-mint/40 px-3 py-3 text-sm font-semibold"
            />
          </div>
          <input
            placeholder="原因 / 医嘱备注"
            className="w-full rounded-2xl border-2 border-macaron-lavender/40 px-4 py-3 text-sm font-semibold"
          />
        </div>
        <label className="mt-3 flex items-center gap-2 text-xs font-bold text-ink-muted">
          <input type="checkbox" className="h-4 w-4 rounded border-macaron-pink" />
          开启重复提醒 / 复诊提醒
        </label>
      </Card>

      <Card tone="pink">
        <p className="font-extrabold text-ink">体温与症状</p>
        <div className="mt-3 flex items-end gap-2">
          <div className="flex-1">
            <p className="text-xs font-extrabold text-ink-muted">体温 ℃</p>
            <input
              type="number"
              step="0.1"
              placeholder="37.2"
              className="mt-1 w-full rounded-2xl border-2 border-white bg-white px-4 py-3 text-lg font-extrabold"
            />
          </div>
          <button type="button" className="rounded-2xl bg-white px-4 py-3 text-sm font-extrabold tap-scale">
            记录症状
          </button>
        </div>
        <textarea
          placeholder="症状描述：流涕、咳嗽..."
          rows={3}
          className="mt-3 w-full resize-none rounded-2xl border-2 border-white/80 bg-white/90 p-3 text-sm font-semibold"
        />
      </Card>
    </div>
  );
}

function DiaperPanel() {
  return (
    <Card tone="mint">
      <p className="font-extrabold text-ink">换尿布</p>
      <div className="mt-3 flex gap-2">
        <button type="button" className="flex-1 rounded-2xl bg-white py-3 text-sm font-extrabold tap-scale">
          尿尿
        </button>
        <button type="button" className="flex-1 rounded-2xl bg-macaron-pink/80 py-3 text-sm font-extrabold tap-scale">
          便便
        </button>
      </div>
      <p className="mt-3 text-xs font-extrabold text-ink-muted">颜色 / 性状备注</p>
      <input
        placeholder="随意记录，如「金黄糊状」"
        className="mt-1 w-full rounded-2xl border-2 border-macaron-lavender/30 bg-white px-4 py-3 text-sm font-semibold"
      />
      <button
        type="button"
        className="mt-4 w-full rounded-3xl bg-ink py-3 text-sm font-extrabold text-white tap-scale"
      >
        保存
      </button>
    </Card>
  );
}

function TeethPanel() {
  return (
    <Card tone="lavender">
      <p className="font-extrabold text-ink">出牙记录</p>
      <p className="mt-1 text-xs font-semibold text-ink-muted">牙位图可后续接交互组件 · 此处为布局演示</p>
      <div className="mt-4 grid grid-cols-4 gap-2">
        {["A", "B", "C", "D", "E", "F", "G", "H"].map((x) => (
          <button
            key={x}
            type="button"
            className="rounded-2xl bg-white/80 py-4 text-sm font-extrabold text-ink-muted tap-scale"
          >
            {x}
          </button>
        ))}
      </div>
      <label className="mt-4 block text-xs font-extrabold text-ink-muted">
        萌出日期
        <input type="date" className="mt-1 w-full rounded-2xl border-2 border-white bg-white px-4 py-3 text-sm font-bold" />
      </label>
      <p className="mt-3 text-xs font-bold text-ink-muted">附上小牙照片（占位）</p>
      <div className="mt-2 flex h-24 items-center justify-center rounded-2xl border-2 border-dashed border-white bg-white/50 text-2xl">
        📷
      </div>
    </Card>
  );
}

function DiaryPanel() {
  return (
    <div className="space-y-4">
      <Card tone="pink">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-extrabold text-ink">语音备忘录</p>
            <p className="text-xs font-semibold text-ink-muted">单次最多 30 秒 · 时间轴回放</p>
          </div>
          <button
            type="button"
            className="h-14 w-14 rounded-full bg-macaron-cream text-2xl shadow-card tap-scale active:animate-bounceSoft"
          >
            ●
          </button>
        </div>
      </Card>

      <Card tone="white">
        <p className="font-extrabold text-ink">文字日记</p>
        <textarea
          rows={4}
          placeholder="今天宝宝会扶站了..."
          className="mt-3 w-full resize-none rounded-2xl border-2 border-macaron-cream bg-macaron-cream/20 p-3 text-sm font-semibold"
        />
        <button type="button" className="mt-3 w-full rounded-3xl bg-macaron-mint py-3 text-sm font-extrabold tap-scale">
          保存到时间线
        </button>
      </Card>

      <Card tone="cream">
        <p className="font-extrabold text-ink">周报 / 月报（演示）</p>
        <p className="mt-1 text-xs font-semibold text-ink-muted">每周日 / 每月推送 · 可分享到微信</p>
        <div className="mt-3 flex gap-2">
          <button type="button" className="flex-1 rounded-2xl bg-white py-3 text-xs font-extrabold tap-scale">
            生成本周简报
          </button>
          <button type="button" className="flex-1 rounded-2xl bg-macaron-lavender py-3 text-xs font-extrabold tap-scale">
            预览分享卡片
          </button>
        </div>
      </Card>
    </div>
  );
}
