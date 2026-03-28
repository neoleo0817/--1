import { useState } from 'react';
import { Search, Terminal, Activity, Square, Trash2 } from 'lucide-react';
import Modal from '../components/Modal';

const mockInstances = [
  { id: 'inst-1', name: 'sd-webui-test', user: 'zhangsan@example.com', image: 'Stable Diffusion WebUI', gpu: 'RTX 4090', node: 'node-01', status: 'running', util: 85, mem: 60, uptime: '2d 4h', created: '2026-03-24 10:00' },
  { id: 'inst-2', name: 'llama-3-infer', user: 'wangwu@example.com', image: 'vLLM', gpu: 'A100-80', node: 'node-02', status: 'running', util: 15, mem: 90, uptime: '5h 20m', created: '2026-03-26 15:00' },
  { id: 'inst-3', name: 'comfyui-dev', user: 'lisi@example.com', image: 'ComfyUI', gpu: 'A10', node: 'node-01', status: 'error', util: 0, mem: 0, uptime: '-', created: '2026-03-26 18:30' },
  { id: 'inst-4', name: 'jupyter-env', user: 'zhangsan@example.com', image: 'JupyterLab', gpu: 'RTX 4090', node: 'node-03', status: 'stopped', util: 0, mem: 0, uptime: '-', created: '2026-03-20 09:00' },
];

export default function Instances() {
  const [isStopModalOpen, setIsStopModalOpen] = useState(false);
  const [isDestroyModalOpen, setIsDestroyModalOpen] = useState(false);
  const [selectedInstance, setSelectedInstance] = useState<any>(null);

  const handleStop = (inst: any) => {
    setSelectedInstance(inst);
    setIsStopModalOpen(true);
  };

  const handleDestroy = (inst: any) => {
    setSelectedInstance(inst);
    setIsDestroyModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">全局实例管理</h1>
      </div>

      <div className="glass-panel rounded-2xl p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6 justify-between">
          <div className="flex gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="搜索实例名称/用户邮箱..." 
                className="glass-input pl-9 pr-4 py-2 rounded-lg text-sm w-64"
              />
            </div>
            <select className="glass-input px-4 py-2 rounded-lg text-sm appearance-none bg-transparent">
              <option value="">全部状态</option>
              <option value="running">运行中</option>
              <option value="stopped">已停止</option>
              <option value="error">异常</option>
            </select>
            <select className="glass-input px-4 py-2 rounded-lg text-sm appearance-none bg-transparent">
              <option value="">全部 GPU</option>
              <option value="4090">RTX 4090</option>
              <option value="a100">A100-80</option>
            </select>
          </div>
          <div className="flex gap-2">
            <button className="glass-button px-4 py-2 rounded-lg text-sm text-red-400 hover:bg-red-500/10 hover:border-red-500/30">
              批量停止
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-400 uppercase bg-white/5 border-b border-white/10">
              <tr>
                <th className="px-4 py-3 font-medium w-8"><input type="checkbox" className="rounded border-white/20 bg-transparent" /></th>
                <th className="px-4 py-3 font-medium">实例名称 / 用户</th>
                <th className="px-4 py-3 font-medium">镜像 / 规格</th>
                <th className="px-4 py-3 font-medium">所在节点</th>
                <th className="px-4 py-3 font-medium">状态</th>
                <th className="px-4 py-3 font-medium w-32">资源使用</th>
                <th className="px-4 py-3 font-medium">运行时长</th>
                <th className="px-4 py-3 font-medium text-right">操作</th>
              </tr>
            </thead>
            <tbody>
              {mockInstances.map((inst) => (
                <tr key={inst.id} className={`border-b border-white/5 hover:bg-white/5 transition-colors ${inst.status === 'error' ? 'bg-red-500/5' : ''}`}>
                  <td className="px-4 py-4"><input type="checkbox" className="rounded border-white/20 bg-transparent" /></td>
                  <td className="px-4 py-4">
                    <div className="font-medium text-slate-200">{inst.name}</div>
                    <div className="text-xs text-cyan-400 hover:underline cursor-pointer">{inst.user}</div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="text-slate-200">{inst.image}</div>
                    <div className="text-xs text-slate-400">{inst.gpu}</div>
                  </td>
                  <td className="px-4 py-4 text-slate-300 font-mono text-xs">{inst.node}</td>
                  <td className="px-4 py-4">
                    {inst.status === 'running' && <span className="px-2 py-1 rounded text-xs font-medium bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">运行中</span>}
                    {inst.status === 'stopped' && <span className="px-2 py-1 rounded text-xs font-medium bg-slate-500/20 text-slate-400 border border-slate-500/30">已停止</span>}
                    {inst.status === 'error' && <span className="px-2 py-1 rounded text-xs font-medium bg-red-500/20 text-red-400 border border-red-500/30">异常</span>}
                  </td>
                  <td className="px-4 py-4">
                    {inst.status === 'running' ? (
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="w-8 text-slate-400">GPU</span>
                          <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${inst.util > 80 ? 'bg-red-500' : 'bg-cyan-500'}`} style={{ width: `${inst.util}%` }}></div>
                          </div>
                          <span className="w-8 text-right font-mono">{inst.util}%</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="w-8 text-slate-400">MEM</span>
                          <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full bg-purple-500 rounded-full" style={{ width: `${inst.mem}%` }}></div>
                          </div>
                          <span className="w-8 text-right font-mono">{inst.mem}%</span>
                        </div>
                      </div>
                    ) : <span className="text-slate-500">-</span>}
                  </td>
                  <td className="px-4 py-4 text-slate-300">{inst.uptime}</td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-1.5 rounded hover:bg-white/10 text-slate-300 hover:text-white transition-colors" title="查看日志">
                        <Terminal className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 rounded hover:bg-white/10 text-slate-300 hover:text-white transition-colors" title="查看监控">
                        <Activity className="w-4 h-4" />
                      </button>
                      {inst.status === 'running' && (
                        <button onClick={() => handleStop(inst)} className="p-1.5 rounded hover:bg-white/10 text-slate-300 hover:text-amber-400 transition-colors" title="强制停止">
                          <Square className="w-4 h-4" />
                        </button>
                      )}
                      <button onClick={() => handleDestroy(inst)} className="p-1.5 rounded hover:bg-white/10 text-slate-300 hover:text-red-400 transition-colors" title="强制销毁">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={isStopModalOpen} onClose={() => setIsStopModalOpen(false)} title="强制停止实例">
        {selectedInstance && (
          <div className="space-y-4">
            <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-sm text-amber-400 mb-4">
              确认强制停止实例 <strong>{selectedInstance.name}</strong>？未保存的数据可能会丢失。
            </div>
            <div className="pt-4 flex justify-end gap-3">
              <button onClick={() => setIsStopModalOpen(false)} className="glass-button px-4 py-2 rounded-lg text-sm">取消</button>
              <button onClick={() => setIsStopModalOpen(false)} className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-[0_0_15px_rgba(245,158,11,0.3)]">
                确认停止
              </button>
            </div>
          </div>
        )}
      </Modal>

      <Modal isOpen={isDestroyModalOpen} onClose={() => setIsDestroyModalOpen(false)} title="强制销毁实例">
        {selectedInstance && (
          <div className="space-y-4">
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-sm text-red-400 mb-4">
              确认强制销毁实例 <strong>{selectedInstance.name}</strong>？此操作不可逆，实例及其数据将被永久删除。
            </div>
            <div className="pt-4 flex justify-end gap-3">
              <button onClick={() => setIsDestroyModalOpen(false)} className="glass-button px-4 py-2 rounded-lg text-sm">取消</button>
              <button onClick={() => setIsDestroyModalOpen(false)} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-[0_0_15px_rgba(239,68,68,0.3)]">
                确认销毁
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
