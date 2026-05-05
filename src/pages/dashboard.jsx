const stats = [
  {
    label: "Revenue pulse",
    value: "$84.2K",
    change: "+12.4%",
    tone: "from-amber-300 via-orange-300 to-rose-300",
  },
  {
    label: "New users",
    value: "1,248",
    change: "+18.1%",
    tone: "from-cyan-300 via-sky-300 to-indigo-300",
  },
  {
    label: "Course completion",
    value: "76%",
    change: "+6.8%",
    tone: "from-emerald-300 via-lime-300 to-teal-300",
  },
];

const activity = [
  { title: "Design system refresh", detail: "Top bar and sidebar polish shipped", time: "8 min ago" },
  { title: "User onboarding burst", detail: "42 new signups in the last hour", time: "14 min ago" },
  { title: "Course drop updated", detail: "Advanced React module published", time: "29 min ago" },
];

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <section className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div className="overflow-hidden rounded-[32px] bg-[radial-gradient(circle_at_top_left,_rgba(34,197,94,0.24),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(59,130,246,0.2),_transparent_24%),linear-gradient(135deg,_#0f172a,_#172554_55%,_#0f766e)] p-8 text-white shadow-[0_40px_100px_-48px_rgba(15,23,42,0.95)]">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-cyan-100/80">
            Growth cockpit
          </p>
          <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Build momentum with a dashboard that reads like a control room.
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-200">
                Keep user growth, notification health, and LMS performance in one place with a layout that favors scan speed and visual hierarchy.
              </p>
            </div>
            <div className="rounded-[28px] border border-white/15 bg-white/10 p-5 backdrop-blur">
              <p className="text-sm text-cyan-100/80">Conversion signal</p>
              <p className="mt-2 text-4xl font-semibold">94.8%</p>
              <p className="mt-2 text-sm text-emerald-200">
                +9.3% from last week
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_24px_70px_-40px_rgba(15,23,42,0.45)]">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
            Focus today
          </p>
          <div className="mt-5 space-y-4">
            <div className="rounded-3xl bg-slate-950 p-5 text-white">
              <p className="text-sm text-slate-300">Critical queue</p>
              <p className="mt-2 text-3xl font-semibold">12 items</p>
              <p className="mt-2 text-sm text-emerald-300">5 resolved this morning</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl bg-amber-50 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-amber-600">
                  Messages
                </p>
                <p className="mt-2 text-2xl font-semibold text-slate-900">328</p>
              </div>
              <div className="rounded-3xl bg-cyan-50 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-cyan-600">
                  Active LMS
                </p>
                <p className="mt-2 text-2xl font-semibold text-slate-900">21</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        {stats.map((item) => (
          <article
            key={item.label}
            className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.35)]"
          >
            <div className={`h-2 w-24 rounded-full bg-gradient-to-r ${item.tone}`} />
            <p className="mt-5 text-sm text-slate-500">{item.label}</p>
            <div className="mt-2 flex items-end justify-between">
              <p className="text-3xl font-semibold tracking-tight text-slate-950">
                {item.value}
              </p>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                {item.change}
              </span>
            </div>
          </article>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_24px_70px_-40px_rgba(15,23,42,0.45)]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
                Performance stream
              </p>
              <h3 className="mt-2 text-xl font-semibold text-slate-950">
                Weekly platform energy
              </h3>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
              Updated live
            </span>
          </div>
          <div className="mt-8 grid h-64 grid-cols-7 items-end gap-3">
            {[48, 76, 62, 88, 71, 94, 83].map((height, index) => (
              <div key={index} className="flex flex-col items-center gap-3">
                <div className="w-full rounded-t-[22px] bg-slate-100 p-1">
                  <div
                    className="rounded-[18px] bg-[linear-gradient(180deg,_#0f172a,_#14b8a6)]"
                    style={{ height: `${height * 2}px` }}
                  />
                </div>
                <span className="text-xs font-medium text-slate-400">
                  {["M", "T", "W", "T", "F", "S", "S"][index]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_24px_70px_-40px_rgba(15,23,42,0.45)]">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
            Recent moves
          </p>
          <div className="mt-5 space-y-4">
            {activity.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-slate-200/80 bg-slate-50 p-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {item.detail}
                    </p>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-slate-500">
                    {item.time}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
