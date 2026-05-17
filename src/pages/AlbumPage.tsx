import { useState } from "react";
import { Header } from "../components/Header";
import { Card } from "../components/Card";
import { albumByMonth, locations } from "../data/mock";

type ViewMode = "timeline" | "place";

const timeGranularity = ["年", "月", "日"] as const;

export function AlbumPage() {
  const [view, setView] = useState<ViewMode>("timeline");
  const [granularity, setGranularity] = useState<(typeof timeGranularity)[number]>("月");

  return (
    <div className="px-4 pb-2">
      <Header title="宝宝相册" subtitle="AI 识别 · 时间轴 · 地点分组" />

      <Card tone="pink" className="mt-4">
        <div className="flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm">👶</div>
          <div className="flex-1">
            <p className="text-sm font-extrabold text-ink">人脸标记（演示）</p>
            <p className="mt-0.5 text-xs font-semibold text-ink-muted">首次可手动圈选宝宝，后续相册自动筛选</p>
          </div>
          <button
            type="button"
            className="rounded-2xl bg-ink px-4 py-2 text-xs font-extrabold text-white tap-scale"
          >
            去设置
          </button>
        </div>
      </Card>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setView("timeline")}
          className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-extrabold tap-scale ${
            view === "timeline"
              ? "bg-macaron-lavender text-ink shadow-sm"
              : "bg-white/80 text-ink-muted"
          }`}
        >
          时间轴
        </button>
        <button
          type="button"
          onClick={() => setView("place")}
          className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-extrabold tap-scale ${
            view === "place"
              ? "bg-macaron-lavender text-ink shadow-sm"
              : "bg-white/80 text-ink-muted"
          }`}
        >
          按地点
        </button>
        <button
          type="button"
          className="shrink-0 rounded-full bg-macaron-mint/80 px-5 py-2.5 text-sm font-extrabold text-ink tap-scale"
        >
          批量导入
        </button>
        <button
          type="button"
          className="shrink-0 rounded-full bg-macaron-cream px-5 py-2.5 text-sm font-extrabold text-ink tap-scale"
        >
          生成视频
        </button>
      </div>

      {view === "timeline" ? (
        <>
          <div className="mt-3 flex gap-2">
            {timeGranularity.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGranularity(g)}
                className={`flex-1 rounded-2xl py-2 text-center text-sm font-extrabold tap-scale ${
                  granularity === g
                    ? "bg-white text-ink shadow-card ring-2 ring-macaron-pink/50"
                    : "bg-white/50 text-ink-muted"
                }`}
              >
                {g}视图
              </button>
            ))}
          </div>

          <ul className="mt-4 space-y-4">
            {albumByMonth.map((block) => (
              <li key={block.month}>
                <div className="mb-2 flex items-center justify-between px-1">
                  <span className="text-sm font-extrabold text-ink">{block.month}</span>
                  <span className="text-xs font-bold text-ink-muted">{block.count} 张</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className={`aspect-square rounded-2xl bg-gradient-to-br ${
                        block.cover === "mint"
                          ? "from-macaron-mint to-macaron-mint/40"
                          : block.cover === "pink"
                            ? "from-macaron-pink to-macaron-pink/40"
                            : "from-macaron-lavender to-macaron-lavender/40"
                      } flex items-center justify-center text-2xl opacity-90 tap-scale active:animate-bounceSoft`}
                    >
                      {i % 3 === 0 ? "⭐" : "🐰"}
                    </div>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <ul className="mt-4 space-y-3">
          {locations.map((loc) => (
            <li key={loc.name}>
              <Card tone="mint" className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <span className="text-xl">📍</span>
                  <div>
                    <p className="font-extrabold text-ink">{loc.name}</p>
                    <p className="text-xs font-semibold text-ink-muted">{loc.count} 张照片</p>
                  </div>
                </div>
                <span className="text-ink-soft">›</span>
              </Card>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 flex gap-3">
        <button
          type="button"
          className="flex-1 rounded-3xl border-2 border-dashed border-macaron-pink/60 bg-white/60 py-4 text-sm font-extrabold text-ink-muted tap-scale"
        >
          选择多张删除
        </button>
        <button
          type="button"
          className="flex-1 rounded-3xl bg-gradient-to-r from-macaron-cream to-macaron-pink py-4 text-sm font-extrabold text-ink shadow-sm tap-scale"
        >
          ♥ 收藏夹
        </button>
      </div>

      <Card tone="lavender" className="mt-4">
        <p className="text-xs font-extrabold uppercase tracking-wider text-ink-muted">幻灯片 / 成长视频</p>
        <p className="mt-1 font-bold text-ink">可选背景音乐 · 时长模板 · 导出分享</p>
        <div className="mt-3 flex gap-2">
          <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-ink-muted">轻快</span>
          <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-ink-muted">摇篮曲</span>
          <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-ink-muted">自定义</span>
        </div>
      </Card>
    </div>
  );
}
