import { useState } from 'react';
import { Save, Plus, Trash2 } from 'lucide-react';
import Modal from '../components/Modal';

const initialGpuSpecs = [
  { id: 'spec-1', name: '入门版', gpu: 'RTX 4090', vram: 24, vcpu: 8, mem: 32, priceHour: 1.80, status: true },
  { id: 'spec-2', name: '标准版', gpu: 'A10', vram: 24, vcpu: 12, mem: 48, priceHour: 2.50, status: true },
  { id: 'spec-3', name: '专业版', gpu: 'A100-40', vram: 40, vcpu: 16, mem: 64, priceHour: 6.00, status: true },
  { id: 'spec-4', name: '旗舰版', gpu: 'A100-80', vram: 80, vcpu: 32, mem: 128, priceHour: 10.00, status: true },
  { id: 'spec-5', name: '算力怪兽', gpu: 'H100', vram: 80, vcpu: 48, mem: 256, priceHour: 25.00, status: false },
];

export default function Settings() {
  const [gpuSpecs, setGpuSpecs] = useState(initialGpuSpecs);
  const [isNewSpecModalOpen, setIsNewSpecModalOpen] = useState(false);

  const toggleSpecStatus = (id: string) => {
    setGpuSpecs(specs => specs.map(spec => 
      spec.id === id ? { ...spec, status: !spec.status } : spec
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">系统设置</h1>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          <div className="glass-panel rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">GPU 规格与定价管理</h2>
              <button onClick={() => setIsNewSpecModalOpen(true)} className="bg-cyan-500 hover:bg-cyan-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                <Plus className="w-4 h-4" />
                新增规格
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-400 uppercase bg-white/5 border-b border-white/10">
                  <tr>
                    <th className="px-4 py-3 font-medium">套餐名称</th>
                    <th className="px-4 py-3 font-medium">GPU 型号</th>
                    <th className="px-4 py-3 font-medium">配置 (显存/vCPU/内存)</th>
                    <th className="px-4 py-3 font-medium text-right">每小时价格</th>
                    <th className="px-4 py-3 font-medium text-center">状态</th>
                    <th className="px-4 py-3 font-medium text-right">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {gpuSpecs.map((spec) => (
                    <tr key={spec.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="px-4 py-4 font-medium text-slate-200">{spec.name}</td>
                      <td className="px-4 py-4 text-slate-300">{spec.gpu}</td>
                      <td className="px-4 py-4 text-slate-400 text-xs">
                        {spec.vram}GB / {spec.vcpu}核 / {spec.mem}GB
                      </td>
                      <td className="px-4 py-4 text-right font-mono text-cyan-400">¥{spec.priceHour.toFixed(2)}</td>
                      <td className="px-4 py-4 text-center">
                        <div 
                          onClick={() => toggleSpecStatus(spec.id)}
                          className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${spec.status ? 'bg-cyan-500' : 'bg-slate-600'}`}
                        >
                          <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${spec.status ? 'left-[22px]' : 'left-0.5'}`}></div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <button className="p-1.5 rounded hover:bg-white/10 text-slate-300 hover:text-red-400 transition-colors" title="删除">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-panel rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">全局参数配置</h2>
            </div>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm text-slate-400">新用户体验金 (元)</label>
                <input type="number" defaultValue={10} className="glass-input w-full px-4 py-2 rounded-lg text-sm" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm text-slate-400">体验金有效期 (天)</label>
                <input type="number" defaultValue={30} className="glass-input w-full px-4 py-2 rounded-lg text-sm" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm text-slate-400">余额预警阈值 (元)</label>
                <input type="number" defaultValue={5} className="glass-input w-full px-4 py-2 rounded-lg text-sm" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm text-slate-400">欠费数据保留天数</label>
                <input type="number" defaultValue={7} className="glass-input w-full px-4 py-2 rounded-lg text-sm" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm text-slate-400">免费存储配额 (GB/实例)</label>
                <input type="number" defaultValue={20} className="glass-input w-full px-4 py-2 rounded-lg text-sm" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm text-slate-400">最大存储配额 (GB/用户)</label>
                <input type="number" defaultValue={200} className="glass-input w-full px-4 py-2 rounded-lg text-sm" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm text-slate-400">每用户最大 API Key 数</label>
                <input type="number" defaultValue={10} className="glass-input w-full px-4 py-2 rounded-lg text-sm" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm text-slate-400">每用户最大同时运行实例数</label>
                <input type="number" defaultValue={5} className="glass-input w-full px-4 py-2 rounded-lg text-sm" />
              </div>
              <div className="pt-4">
                <button className="w-full bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                  <Save className="w-4 h-4" />
                  保存配置
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal isOpen={isNewSpecModalOpen} onClose={() => setIsNewSpecModalOpen(false)} title="新增 GPU 规格">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm text-slate-400">套餐名称 <span className="text-red-400">*</span></label>
              <input type="text" placeholder="如：入门版" className="glass-input w-full px-4 py-2 rounded-lg text-sm" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm text-slate-400">GPU 型号 <span className="text-red-400">*</span></label>
              <input type="text" placeholder="如：RTX 4090" className="glass-input w-full px-4 py-2 rounded-lg text-sm" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm text-slate-400">显存 (GB) <span className="text-red-400">*</span></label>
              <input type="number" placeholder="24" className="glass-input w-full px-4 py-2 rounded-lg text-sm" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm text-slate-400">vCPU (核) <span className="text-red-400">*</span></label>
              <input type="number" placeholder="8" className="glass-input w-full px-4 py-2 rounded-lg text-sm" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm text-slate-400">内存 (GB) <span className="text-red-400">*</span></label>
              <input type="number" placeholder="32" className="glass-input w-full px-4 py-2 rounded-lg text-sm" />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-sm text-slate-400">每小时价格 (元) <span className="text-red-400">*</span></label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">¥</span>
              <input type="number" step="0.01" placeholder="0.00" className="glass-input pl-8 pr-4 py-2 rounded-lg text-sm w-full" />
            </div>
          </div>
          <div className="pt-4 flex justify-end gap-3">
            <button onClick={() => setIsNewSpecModalOpen(false)} className="glass-button px-4 py-2 rounded-lg text-sm">取消</button>
            <button onClick={() => setIsNewSpecModalOpen(false)} className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-[0_0_15px_rgba(6,182,212,0.3)]">
              保存规格
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
