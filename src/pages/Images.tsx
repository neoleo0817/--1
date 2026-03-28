import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, Edit, ArrowDownToLine, ArrowUpFromLine } from 'lucide-react';
import Modal from '../components/Modal';

const mockImages = [
  { id: 'img-1', name: 'ComfyUI', slug: 'comfyui', version: 'v0.3.8', category: 'AI绘图', status: 'published', uses: 1250, updated: '2026-03-25' },
  { id: 'img-2', name: 'Stable Diffusion WebUI', slug: 'sd-webui', version: 'v1.8.0', category: 'AI绘图', status: 'published', uses: 3420, updated: '2026-03-20' },
  { id: 'img-3', name: 'vLLM 推理环境', slug: 'vllm', version: 'v0.4.0', category: 'LLM推理', status: 'published', uses: 850, updated: '2026-03-22' },
  { id: 'img-4', name: 'JupyterLab PyTorch', slug: 'jupyter-pytorch', version: '2.2.0', category: '开发环境', status: 'draft', uses: 0, updated: '2026-03-26' },
];

export default function Images() {
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<any>(null);

  const handleStatusChange = (image: any) => {
    setSelectedImage(image);
    setIsStatusModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">镜像管理</h1>
        <Link to="/images/new" className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors shadow-[0_0_15px_rgba(6,182,212,0.3)]">
          <Plus className="w-4 h-4" />
          新增镜像
        </Link>
      </div>

      <div className="glass-panel rounded-2xl p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6 justify-between">
          <div className="flex gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="搜索镜像名称..." 
                className="glass-input pl-9 pr-4 py-2 rounded-lg text-sm w-64"
              />
            </div>
            <select className="glass-input px-4 py-2 rounded-lg text-sm appearance-none bg-transparent">
              <option value="">全部分类</option>
              <option value="ai-draw">AI绘图</option>
              <option value="llm">LLM推理</option>
              <option value="dev">开发环境</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-400 uppercase bg-white/5 border-b border-white/10">
              <tr>
                <th className="px-4 py-3 font-medium w-16">图标</th>
                <th className="px-4 py-3 font-medium">镜像名称 / 标识</th>
                <th className="px-4 py-3 font-medium">版本 / 分类</th>
                <th className="px-4 py-3 font-medium">状态</th>
                <th className="px-4 py-3 font-medium text-right">使用次数</th>
                <th className="px-4 py-3 font-medium">更新时间</th>
                <th className="px-4 py-3 font-medium text-right">操作</th>
              </tr>
            </thead>
            <tbody>
              {mockImages.map((img) => (
                <tr key={img.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-4 py-4">
                    <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-lg font-bold text-cyan-400">
                      {img.name.charAt(0)}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="font-medium text-slate-200">{img.name}</div>
                    <div className="text-xs text-slate-400 font-mono">{img.slug}</div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="text-slate-200">{img.version}</div>
                    <div className="text-xs text-slate-400">{img.category}</div>
                  </td>
                  <td className="px-4 py-4">
                    {img.status === 'published' && <span className="px-2 py-1 rounded text-xs font-medium bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">已上架</span>}
                    {img.status === 'draft' && <span className="px-2 py-1 rounded text-xs font-medium bg-amber-500/20 text-amber-400 border border-amber-500/30">草稿</span>}
                    {img.status === 'unpublished' && <span className="px-2 py-1 rounded text-xs font-medium bg-slate-500/20 text-slate-400 border border-slate-500/30">已下架</span>}
                  </td>
                  <td className="px-4 py-4 text-right font-mono text-slate-300">{img.uses.toLocaleString()}</td>
                  <td className="px-4 py-4 text-slate-300">{img.updated}</td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link to={`/images/${img.id}`} className="p-1.5 rounded hover:bg-white/10 text-slate-300 hover:text-white transition-colors" title="编辑">
                        <Edit className="w-4 h-4" />
                      </Link>
                      {img.status === 'published' ? (
                        <button onClick={() => handleStatusChange(img)} className="p-1.5 rounded hover:bg-white/10 text-slate-300 hover:text-amber-400 transition-colors" title="下架">
                          <ArrowDownToLine className="w-4 h-4" />
                        </button>
                      ) : (
                        <button onClick={() => handleStatusChange(img)} className="p-1.5 rounded hover:bg-white/10 text-slate-300 hover:text-emerald-400 transition-colors" title="上架">
                          <ArrowUpFromLine className="w-4 h-4" />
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

      <Modal isOpen={isStatusModalOpen} onClose={() => setIsStatusModalOpen(false)} title={selectedImage?.status === 'published' ? '下架镜像' : '上架镜像'}>
        {selectedImage && (
          <div className="space-y-4">
            <div className={`p-3 rounded-lg ${selectedImage.status === 'published' ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'} text-sm mb-4`}>
              {selectedImage.status === 'published' ? (
                <>确认下架镜像 <strong>{selectedImage.name}</strong>？下架后用户将无法使用此镜像创建新实例，已有实例不受影响。</>
              ) : (
                <>确认上架镜像 <strong>{selectedImage.name}</strong>？系统将自动校验 Docker 镜像地址是否可拉取。</>
              )}
            </div>
            <div className="pt-4 flex justify-end gap-3">
              <button onClick={() => setIsStatusModalOpen(false)} className="glass-button px-4 py-2 rounded-lg text-sm">取消</button>
              <button onClick={() => setIsStatusModalOpen(false)} className={`${selectedImage.status === 'published' ? 'bg-amber-500 hover:bg-amber-600 shadow-[0_0_15px_rgba(245,158,11,0.3)]' : 'bg-emerald-500 hover:bg-emerald-600 shadow-[0_0_15px_rgba(16,185,129,0.3)]'} text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors`}>
                {selectedImage.status === 'published' ? '确认下架' : '确认上架'}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
