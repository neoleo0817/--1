import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, HardDrive, Cpu, ServerCrash, AlertTriangle, Activity } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const resourceData = [
  { time: '00:00', util: 45, mem: 60 },
  { time: '04:00', util: 30, mem: 40 },
  { time: '08:00', util: 65, mem: 75 },
  { time: '12:00', util: 85, mem: 90 },
  { time: '16:00', util: 95, mem: 95 },
  { time: '20:00', util: 80, mem: 85 },
  { time: '24:00', util: 50, mem: 65 },
];

const mockGPUs = [
  { id: 'gpu-0', model: 'RTX 4090', util: 95, mem: 22, temp: 82, instance: 'sd-webui-test' },
  { id: 'gpu-1', model: 'RTX 4090', util: 85, mem: 20, temp: 78, instance: 'comfyui-dev' },
  { id: 'gpu-2', model: 'RTX 4090', util: 100, mem: 24, temp: 88, instance: 'llama-3-infer' },
  { id: 'gpu-3', model: 'RTX 4090', util: 0, mem: 0, temp: 45, instance: '-' },
];

export default function NodeDetail() {
  const { id } = useParams();
  const nodeId = id || 'node-01';

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/resources" className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-bold tracking-tight">节点详情: {nodeId}</h1>
        <span className="px-2 py-1 rounded text-xs font-medium bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">在线</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-semibold border-b border-white/10 pb-4">基本信息</h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-slate-400">IP 地址</span>
              <span className="font-mono text-slate-200">192.168.1.101</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">操作系统</span>
              <span className="text-slate-200">Ubuntu 22.04 LTS</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">CUDA 版本</span>
              <span className="font-mono text-slate-200">12.2</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">驱动版本</span>
              <span className="font-mono text-slate-200">535.104.05</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">GPU 型号</span>
              <span className="text-slate-200">RTX 4090 (8卡)</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 glass-panel rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">历史利用率 (近24小时)</h2>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={resourceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorUtil" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorMem" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#e2e8f0' }}
                />
                <Area type="monotone" dataKey="util" name="GPU 利用率" stroke="#06b6d4" strokeWidth={2} fillOpacity={1} fill="url(#colorUtil)" />
                <Area type="monotone" dataKey="mem" name="显存使用率" stroke="#a855f7" strokeWidth={2} fillOpacity={1} fill="url(#colorMem)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="glass-panel rounded-2xl p-6">
        <h2 className="text-lg font-semibold mb-6">GPU 卡列表</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {mockGPUs.map((gpu) => (
            <div key={gpu.id} className={`p-4 rounded-xl border ${gpu.temp > 85 ? 'bg-red-500/10 border-red-500/30' : 'bg-white/5 border-white/10'}`}>
              <div className="flex items-center justify-between mb-3">
                <div className="font-mono text-sm text-slate-300">{gpu.id}</div>
                <div className={`text-xs font-medium px-2 py-0.5 rounded ${gpu.temp > 85 ? 'bg-red-500/20 text-red-400' : 'bg-white/10 text-slate-300'}`}>
                  {gpu.temp}°C
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400">利用率</span>
                    <span className="font-mono">{gpu.util}%</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${gpu.util > 90 ? 'bg-red-500' : 'bg-cyan-500'}`} style={{ width: `${gpu.util}%` }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400">显存 ({gpu.mem}/24GB)</span>
                    <span className="font-mono">{Math.round((gpu.mem/24)*100)}%</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 rounded-full" style={{ width: `${(gpu.mem/24)*100}%` }}></div>
                  </div>
                </div>
                <div className="pt-2 border-t border-white/10">
                  <div className="text-xs text-slate-400">运行实例</div>
                  <div className="text-sm text-slate-200 truncate mt-0.5" title={gpu.instance}>{gpu.instance}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
