import { useState } from 'react';
import { Edit, Power, PowerOff } from 'lucide-react';
import Modal from '../components/Modal';

const mockModels = [
  { id: 'mod-1', name: 'DeepSeek-Coder-33B', apiId: 'deepseek-coder', type: 'LLM', status: 'online', instances: 4, calls: '125K', priceIn: '0.01', priceOut: '0.02' },
  { id: 'mod-2', name: 'Qwen-1.5-72B-Chat', apiId: 'qwen-72b', type: 'LLM', status: 'online', instances: 8, calls: '340K', priceIn: '0.02', priceOut: '0.04' },
  { id: 'mod-3', name: 'Stable Diffusion XL', apiId: 'sdxl', type: '图像生成', status: 'maintenance', instances: 0, calls: '0', priceIn: '0', priceOut: '0.1' },
];

export default function Models() {
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [isPriceModalOpen, setIsPriceModalOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState<any>(null);
  const [newPriceIn, setNewPriceIn] = useState('');
  const [newPriceOut, setNewPriceOut] = useState('');

  const handleStatusChange = (model: any) => {
    setSelectedModel(model);
    setIsStatusModalOpen(true);
  };

  const handleEditPrice = (model: any) => {
    setSelectedModel(model);
    setNewPriceIn(model.priceIn);
    setNewPriceOut(model.priceOut);
    setIsPriceModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">内置模型管理</h1>
      </div>

      <div className="glass-panel rounded-2xl p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-400 uppercase bg-white/5 border-b border-white/10">
              <tr>
                <th className="px-4 py-3 font-medium">模型名称 / ID</th>
                <th className="px-4 py-3 font-medium">类型</th>
                <th className="px-4 py-3 font-medium">状态</th>
                <th className="px-4 py-3 font-medium text-center">后端实例数</th>
                <th className="px-4 py-3 font-medium text-right">今日调用量</th>
                <th className="px-4 py-3 font-medium text-right">定价 (输入/输出)</th>
                <th className="px-4 py-3 font-medium text-right">操作</th>
              </tr>
            </thead>
            <tbody>
              {mockModels.map((mod) => (
                <tr key={mod.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-4 py-4">
                    <div className="font-medium text-slate-200">{mod.name}</div>
                    <div className="text-xs text-slate-400 font-mono">{mod.apiId}</div>
                  </td>
                  <td className="px-4 py-4 text-slate-300">{mod.type}</td>
                  <td className="px-4 py-4">
                    {mod.status === 'online' && <span className="px-2 py-1 rounded text-xs font-medium bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">在线</span>}
                    {mod.status === 'offline' && <span className="px-2 py-1 rounded text-xs font-medium bg-slate-500/20 text-slate-400 border border-slate-500/30">离线</span>}
                    {mod.status === 'maintenance' && <span className="px-2 py-1 rounded text-xs font-medium bg-amber-500/20 text-amber-400 border border-amber-500/30">维护中</span>}
                  </td>
                  <td className="px-4 py-4 text-center">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-xs font-medium">
                      {mod.instances}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right font-mono text-cyan-400">{mod.calls}</td>
                  <td className="px-4 py-4 text-right font-mono text-slate-300">
                    {mod.type === 'LLM' ? `¥${mod.priceIn} / ¥${mod.priceOut}` : `¥${mod.priceOut}/张`}
                  </td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => handleEditPrice(mod)} className="p-1.5 rounded hover:bg-white/10 text-slate-300 hover:text-white transition-colors" title="编辑定价">
                        <Edit className="w-4 h-4" />
                      </button>
                      {mod.status === 'online' ? (
                        <button onClick={() => handleStatusChange(mod)} className="p-1.5 rounded hover:bg-white/10 text-slate-300 hover:text-amber-400 transition-colors" title="下线">
                          <PowerOff className="w-4 h-4" />
                        </button>
                      ) : (
                        <button onClick={() => handleStatusChange(mod)} className="p-1.5 rounded hover:bg-white/10 text-slate-300 hover:text-emerald-400 transition-colors" title="上线">
                          <Power className="w-4 h-4" />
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

      <Modal isOpen={isStatusModalOpen} onClose={() => setIsStatusModalOpen(false)} title={selectedModel?.status === 'online' ? '下线模型' : '上线模型'}>
        {selectedModel && (
          <div className="space-y-4">
            <div className={`p-3 rounded-lg ${selectedModel.status === 'online' ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'} text-sm mb-4`}>
              {selectedModel.status === 'online' ? (
                <>确认下线模型 <strong>{selectedModel.name}</strong>？下线后用户将无法在控制台看到该模型，已部署的实例将不受影响，但建议通知用户迁移。</>
              ) : (
                <>确认上线模型 <strong>{selectedModel.name}</strong>？上线后用户即可在控制台选择并部署该模型。</>
              )}
            </div>
            <div className="pt-4 flex justify-end gap-3">
              <button onClick={() => setIsStatusModalOpen(false)} className="glass-button px-4 py-2 rounded-lg text-sm">取消</button>
              <button onClick={() => setIsStatusModalOpen(false)} className={`${selectedModel.status === 'online' ? 'bg-amber-500 hover:bg-amber-600 shadow-[0_0_15px_rgba(245,158,11,0.3)]' : 'bg-emerald-500 hover:bg-emerald-600 shadow-[0_0_15px_rgba(16,185,129,0.3)]'} text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors`}>
                {selectedModel.status === 'online' ? '确认下线' : '确认上线'}
              </button>
            </div>
          </div>
        )}
      </Modal>

      <Modal isOpen={isPriceModalOpen} onClose={() => setIsPriceModalOpen(false)} title="修改模型定价">
        {selectedModel && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">模型名称</label>
              <div className="glass-input px-4 py-2 rounded-lg text-sm text-slate-400 bg-white/5 cursor-not-allowed">
                {selectedModel.name}
              </div>
            </div>
            {selectedModel.type === 'LLM' && (
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">输入价格 (元 / 千Token)</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">¥</span>
                  <input 
                    type="number" 
                    step="0.001"
                    value={newPriceIn}
                    onChange={(e) => setNewPriceIn(e.target.value)}
                    className="glass-input pl-8 pr-4 py-2 rounded-lg text-sm w-full"
                    placeholder="0.00"
                  />
                </div>
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">
                {selectedModel.type === 'LLM' ? '输出价格 (元 / 千Token)' : '单次调用价格 (元 / 张)'}
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">¥</span>
                <input 
                  type="number" 
                  step="0.001"
                  value={newPriceOut}
                  onChange={(e) => setNewPriceOut(e.target.value)}
                  className="glass-input pl-8 pr-4 py-2 rounded-lg text-sm w-full"
                  placeholder="0.00"
                />
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-2">修改价格将立即生效，请谨慎操作。</p>
            <div className="pt-4 flex justify-end gap-3">
              <button onClick={() => setIsPriceModalOpen(false)} className="glass-button px-4 py-2 rounded-lg text-sm">取消</button>
              <button onClick={() => setIsPriceModalOpen(false)} className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                保存修改
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
