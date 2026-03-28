import { Users, Server, Activity, DollarSign, Cpu, AlertTriangle, Info, Bell } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const resourceData = [
  { time: '00:00', rtx4090: 45, a100: 60, h100: 30 },
  { time: '04:00', rtx4090: 30, a100: 40, h100: 20 },
  { time: '08:00', rtx4090: 65, a100: 75, h100: 50 },
  { time: '12:00', rtx4090: 85, a100: 90, h100: 70 },
  { time: '16:00', rtx4090: 95, a100: 95, h100: 85 },
  { time: '20:00', rtx4090: 80, a100: 85, h100: 60 },
  { time: '24:00', rtx4090: 50, a100: 65, h100: 40 },
];

const alerts = [
  { id: 1, level: 'critical', message: 'GPU 节点 node-03 离线', time: '10:23:45' },
  { id: 2, level: 'warning', message: '用户 user_abc123 实例异常重启 3 次', time: '09:45:12' },
  { id: 3, level: 'info', message: '系统自动备份完成', time: '03:00:00' },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">运营大盘</h1>
        <div className="text-sm text-slate-400">最后更新: 刚刚</div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard title="总注册用户" value="5,518" change="+250" changeType="positive" icon={Users} />
        <StatCard title="今日新增注册" value="250" change="+19%" changeType="positive" icon={Users} />
        <StatCard title="当前运行中实例" value="1,245" change="-" changeType="neutral" icon={Server} />
        <StatCard title="今日 API 调用总量" value="1.2M" change="+5%" changeType="positive" icon={Activity} />
        <StatCard title="今日平台总收入" value="¥45,230.00" change="+12%" changeType="positive" icon={DollarSign} />
        <StatCard title="GPU 总利用率" value="82%" change="+3%" changeType="warning" icon={Cpu} highlight={true} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Charts Area */}
        <div className="lg:col-span-2 glass-panel rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">资源利用率趋势 (近24小时)</h2>
            <div className="flex gap-2">
              <button className="px-3 py-1 text-xs rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">24小时</button>
              <button className="px-3 py-1 text-xs rounded-full glass-button text-slate-300">7天</button>
              <button className="px-3 py-1 text-xs rounded-full glass-button text-slate-300">30天</button>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={resourceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="color4090" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorA100" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#e2e8f0' }}
                />
                <Area type="monotone" dataKey="rtx4090" name="RTX 4090" stroke="#06b6d4" strokeWidth={2} fillOpacity={1} fill="url(#color4090)" />
                <Area type="monotone" dataKey="a100" name="A100" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorA100)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Alerts Area */}
        <div className="glass-panel rounded-2xl p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Bell className="w-5 h-5 text-cyan-400" />
              实时告警
            </h2>
            <span className="px-2 py-0.5 rounded text-xs font-medium bg-red-500/20 text-red-400 border border-red-500/30">
              1 严重
            </span>
          </div>
          <div className="flex-1 space-y-4 overflow-y-auto pr-2">
            {alerts.map((alert) => (
              <div key={alert.id} className="p-4 rounded-xl bg-white/5 border border-white/10 relative overflow-hidden group">
                <div className={`absolute left-0 top-0 bottom-0 w-1 ${
                  alert.level === 'critical' ? 'bg-red-500' : 
                  alert.level === 'warning' ? 'bg-amber-500' : 'bg-blue-500'
                }`}></div>
                <div className="flex items-start gap-3">
                  {alert.level === 'critical' ? <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" /> :
                   alert.level === 'warning' ? <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" /> :
                   <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />}
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-200 leading-snug">{alert.message}</p>
                    <p className="text-xs text-slate-400 mt-1">{alert.time}</p>
                  </div>
                </div>
                <div className="mt-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="text-xs px-2 py-1 rounded bg-white/10 hover:bg-white/20 transition-colors">查看详情</button>
                  <button className="text-xs px-2 py-1 rounded bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 transition-colors">标记已处理</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, change, changeType, icon: Icon, highlight = false }: any) {
  return (
    <div className={`glass-panel rounded-2xl p-6 relative overflow-hidden ${highlight ? 'ring-1 ring-cyan-500/50 shadow-[0_0_20px_rgba(6,182,212,0.2)]' : ''}`}>
      {highlight && <div className="absolute -top-10 -right-10 w-32 h-32 bg-cyan-500/20 rounded-full blur-2xl"></div>}
      <div className="flex justify-between items-start mb-4 relative z-10">
        <h3 className="text-sm font-medium text-slate-400">{title}</h3>
        <div className="p-2 rounded-lg bg-white/5">
          <Icon className="w-5 h-5 text-cyan-400" />
        </div>
      </div>
      <div className="flex items-baseline gap-3 relative z-10">
        <div className="text-3xl font-bold tracking-tight text-white">{value}</div>
        {change !== '-' && (
          <div className={`text-xs font-medium px-2 py-0.5 rounded-full ${
            changeType === 'positive' ? 'bg-emerald-500/20 text-emerald-400' :
            changeType === 'warning' ? 'bg-amber-500/20 text-amber-400' :
            'bg-slate-500/20 text-slate-400'
          }`}>
            {change}
          </div>
        )}
      </div>
    </div>
  );
}
