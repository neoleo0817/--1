import { Search, Download, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const mockRecharges = [
  { id: 'rch-1', time: '2026-03-26 14:20', user: 'zhangsan@example.com', amount: 500.00, bonus: 50.00, method: '支付宝', txId: '20260326220014' },
  { id: 'rch-2', time: '2026-03-25 10:15', user: 'corp@example.com', amount: 10000.00, bonus: 1500.00, method: '手动充值', txId: 'MANUAL-20260325-01', admin: 'Admin User', note: '对公转账 2026-03-25' },
];

const mockConsumptions = [
  { id: 'cns-1', time: '2026-03-26 15:00', user: 'zhangsan@example.com', type: '实例', desc: '实例 sd-webui-test 运行 2小时', amount: 5.60 },
  { id: 'cns-2', time: '2026-03-26 14:55', user: 'wangwu@example.com', type: 'API', desc: '调用 Qwen-72b 1.5M tokens', amount: 0.06 },
];

export default function Finance() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">财务管理</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl"></div>
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-400">
              <ArrowDownRight className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm text-slate-400">本月总充值</div>
              <div className="text-3xl font-bold tracking-tight text-white">¥125,430.00</div>
            </div>
          </div>
        </div>
        <div className="glass-panel rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl"></div>
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 rounded-xl bg-amber-500/20 text-amber-400">
              <ArrowUpRight className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm text-slate-400">本月总消费</div>
              <div className="text-3xl font-bold tracking-tight text-white">¥84,210.50</div>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-panel rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">充值记录</h2>
          <div className="flex gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input type="text" placeholder="搜索用户邮箱..." className="glass-input pl-9 pr-4 py-1.5 rounded-lg text-sm w-48" />
            </div>
            <button className="glass-button px-3 py-1.5 rounded-lg text-sm flex items-center gap-2">
              <Download className="w-4 h-4" /> 导出
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-400 uppercase bg-white/5 border-b border-white/10">
              <tr>
                <th className="px-4 py-3 font-medium">交易时间</th>
                <th className="px-4 py-3 font-medium">用户 (邮箱)</th>
                <th className="px-4 py-3 font-medium text-right">充值金额</th>
                <th className="px-4 py-3 font-medium text-right">赠送金额</th>
                <th className="px-4 py-3 font-medium">支付方式</th>
                <th className="px-4 py-3 font-medium">交易单号</th>
                <th className="px-4 py-3 font-medium">备注/操作人</th>
              </tr>
            </thead>
            <tbody>
              {mockRecharges.map((r) => (
                <tr key={r.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3 text-slate-300">{r.time}</td>
                  <td className="px-4 py-3 text-cyan-400 hover:underline cursor-pointer">{r.user}</td>
                  <td className="px-4 py-3 text-right font-mono text-emerald-400">+¥{r.amount.toFixed(2)}</td>
                  <td className="px-4 py-3 text-right font-mono text-slate-300">¥{r.bonus.toFixed(2)}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${r.method === '手动充值' ? 'bg-amber-500/20 text-amber-400' : 'bg-blue-500/20 text-blue-400'}`}>
                      {r.method}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-400">{r.txId}</td>
                  <td className="px-4 py-3 text-xs text-slate-400">
                    {r.admin && <div>操作人: {r.admin}</div>}
                    {r.note && <div>备注: {r.note}</div>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="glass-panel rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">消费记录</h2>
          <div className="flex gap-4">
            <select className="glass-input px-3 py-1.5 rounded-lg text-sm appearance-none bg-transparent">
              <option value="">全部类型</option>
              <option value="instance">实例</option>
              <option value="api">API</option>
            </select>
            <button className="glass-button px-3 py-1.5 rounded-lg text-sm flex items-center gap-2">
              <Download className="w-4 h-4" /> 导出
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-400 uppercase bg-white/5 border-b border-white/10">
              <tr>
                <th className="px-4 py-3 font-medium">时间</th>
                <th className="px-4 py-3 font-medium">用户 (邮箱)</th>
                <th className="px-4 py-3 font-medium">消费类型</th>
                <th className="px-4 py-3 font-medium">描述</th>
                <th className="px-4 py-3 font-medium text-right">金额</th>
              </tr>
            </thead>
            <tbody>
              {mockConsumptions.map((c) => (
                <tr key={c.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3 text-slate-300">{c.time}</td>
                  <td className="px-4 py-3 text-cyan-400 hover:underline cursor-pointer">{c.user}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 rounded text-xs font-medium bg-white/10 text-slate-300">{c.type}</span>
                  </td>
                  <td className="px-4 py-3 text-slate-300">{c.desc}</td>
                  <td className="px-4 py-3 text-right font-mono text-amber-400">-¥{c.amount.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
