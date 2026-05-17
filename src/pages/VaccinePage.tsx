import { Header } from "../components/Header";
import { Card } from "../components/Card";
import { vaccines } from "../data/mock";

function statusLabel(s: (typeof vaccines)[0]["status"]) {
  if (s === "done") return { text: "已接种", className: "bg-macaron-mint text-ink" };
  if (s === "soon") return { text: "临近", className: "bg-macaron-cream text-ink" };
  return { text: "待接种", className: "bg-macaron-pink/90 text-ink" };
}

export function VaccinePage() {
  return (
    <div className="px-4 pb-2">
      <Header
        title="疫苗接种"
        subtitle="国家免疫规划 · 出生～6 岁（演示数据）"
        right={
          <button
            type="button"
            className="rounded-2xl bg-macaron-lavender px-3 py-2 text-xs font-extrabold text-ink tap-scale"
          >
            提醒设置
          </button>
        }
      />

      <Card tone="cream" className="mt-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🔔</span>
          <div>
            <p className="font-extrabold text-ink">临近接种</p>
            <p className="text-sm font-semibold text-ink-muted">脊灰 IPV 建议日期 2026-04-05 · 可开启推送</p>
          </div>
        </div>
      </Card>

      <ul className="mt-4 space-y-3">
        {vaccines.map((v, idx) => {
          const st = statusLabel(v.status);
          return (
            <li key={`${v.name}-${v.dose}-${idx}`}>
              <Card tone="white" className="flex flex-col gap-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-extrabold text-ink">
                      {v.name}
                      <span className="ml-2 text-sm font-bold text-ink-muted">第 {v.dose} 剂</span>
                    </p>
                    <p className="mt-1 text-xs font-semibold text-ink-muted">
                      应打：{v.due}
                      {v.done ? ` · 实打：${v.done}` : ""}
                    </p>
                  </div>
                  <span className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-extrabold ${st.className}`}>
                    {st.text}
                  </span>
                </div>
                {v.status !== "done" ? (
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="rounded-2xl bg-ink px-4 py-2 text-xs font-extrabold text-white tap-scale active:animate-bounceSoft"
                    >
                      标记已接种
                    </button>
                    <button
                      type="button"
                      className="rounded-2xl bg-macaron-mint px-4 py-2 text-xs font-extrabold text-ink tap-scale"
                    >
                      记录批号 / 地点
                    </button>
                  </div>
                ) : (
                  <p className="text-xs font-semibold text-ink-muted">接种地点：社区卫生服务中心 · 批号 2025****（演示）</p>
                )}
              </Card>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
