import { Link } from 'react-router-dom';
import { HardDrive, Cpu, Activity, ServerCrash, AlertTriangle } from 'lucide-react';

const mockNodes = [
  { id: 'node-01', ip: '192.168.1.101', gpu: 'RTX 4090', total: 8, allocated: 6, util: 85, mem: 70, status: 'online', instances: 6 },
  { id: 'node-02', ip: '192.168.1.102', gpu: 'A100-80', total: 4, allocated: 4, util: 95, mem: 90, status: 'online', instances: 8 },
  { id: 'node-03', ip: '192.168.1.103', gpu: 'RTX 4090', total: 8, allocated: 0, util: 0, mem: 0, status: 'offline', instances: 0 },
  { id: 'node-04', ip: '192.168.1.104', gpu: 'A10', total: 8, allocated: 2, util: 20, mem: 15, status: 'maintenance', instances: 2 },
];

export default function Resources() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">GPU 资源管理</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-panel rounded-2xl p-6">
          <div className="text-sm text-slate-400 mb-2">总 GPU 卡数</div>
          <div className="text-3xl font-bold text-white">28</div>
        </div>
        <div className="glass-panel rounded-2xl p-6">
          <div className="text-sm text-slate-400 mb-2">已分配</div>
          <div className="text-3xl font-bold text-cyan-400">12</div>
        </div>
        <div className="glass-panel rounded-2xl p-6">
          <div className="text-sm text-slate-400 mb-2">空闲可用</div>
          <div className="text-3xl font-bold text-emerald-400">8</div>
        </div>
        <div className="glass-panel rounded-2xl p-6">
          <div className="text-sm text-slate-400 mb-2">整体分配率</div>
          <div className="text-3xl font-bold text-white">42.8%</div>
        </div>
      </div>

      <div className="glass-panel rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">节点列表</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-400 uppercase bg-white/5 border-b border-white/10">
              <tr>
                <th className="px-4 py-3 font-medium">节点名称 / IP</th>
                <th className="px-4 py-3 font-medium">GPU 型号</th>
                <th className="px-4 py-3 font-medium text-center">分配情况</th>
                <th className="px-4 py-3 font-medium w-32">资源使用</th>
                <th className="px-4 py-3 font-medium">状态</th>
                <th className="px-4 py-3 font-medium text-center">运行实例</th>
                <th className="px-4 py-3 font-medium text-right">操作</th>
              </tr>
            </thead>
            <tbody>
              {mockNodes.map((node) => (
                <tr key={node.id} className={`border-b border-white/5 hover:bg-white/5 transition-colors ${node.status === 'offline' ? 'bg-red-500/5' : ''}`}>
                  <td className="px-4 py-4">
                    <div className="font-medium text-slate-200 flex items-center gap-2">
                      <HardDrive className="w-4 h-4 text-slate-400" />
                      {node.id}
                    </div>
                    <div className="text-xs text-slate-400 font-mono mt-1">{node.ip}</div>
                  </td>
                  <td className="px-4 py-4 text-slate-300">{node.gpu}</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-cyan-400 font-mono">{node.allocated}</span>
                      <span className="text-slate-500">/</span>
                      <span className="text-slate-300 font-mono">{node.total}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    {node.status === 'online' ? (
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="w-8 text-slate-400">GPU</span>
                          <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${node.util > 80 ? 'bg-red-500' : 'bg-cyan-500'}`} style={{ width: `${node.util}%` }}></div>
                          </div>
                          <span className="w-8 text-right font-mono">{node.util}%</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="w-8 text-slate-400">MEM</span>
                          <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full bg-purple-500 rounded-full" style={{ width: `${node.mem}%` }}></div>
                          </div>
                          <span className="w-8 text-right font-mono">{node.mem}%</span>
                        </div>
                      </div>
                    ) : <span className="text-slate-500">-</span>}
                  </td>
                  <td className="px-4 py-4">
                    {node.status === 'online' && <span className="px-2 py-1 rounded text-xs font-medium bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">在线</span>}
                    {node.status === 'offline' && <span className="px-2 py-1 rounded text-xs font-medium bg-red-500/20 text-red-400 border border-red-500/30 flex items-center gap-1 w-fit"><ServerCrash className="w-3 h-3"/> 离线</span>}
                    {node.status === 'maintenance' && <span className="px-2 py-1 rounded text-xs font-medium bg-amber-500/20 text-amber-400 border border-amber-500/30">维护</span>}
                  </td>
                  <td className="px-4 py-4 text-center">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-xs font-medium">
                      {node.instances}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link to={`/resources/${node.id}`} className="p-1.5 rounded hover:bg-white/10 text-slate-300 hover:text-white transition-colors" title="查看详情">
                        <Activity className="w-4 h-4" />
                      </Link>
                      {node.status === 'online' && (
                        <button className="p-1.5 rounded hover:bg-white/10 text-slate-300 hover:text-amber-400 transition-colors" title="标记维护">
                          <AlertTriangle className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
