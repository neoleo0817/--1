import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Save, Upload, Image as ImageIcon, Plus } from 'lucide-react';

export default function ImageEdit() {
  const { id } = useParams();
  const isEdit = Boolean(id);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/images" className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-2xl font-bold tracking-tight">{isEdit ? '编辑镜像' : '新增镜像'}</h1>
        </div>
        <div className="flex gap-3">
          <button className="glass-button px-4 py-2 rounded-lg text-sm font-medium">保存草稿</button>
          <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors shadow-[0_0_15px_rgba(6,182,212,0.3)]">
            <Save className="w-4 h-4" />
            {isEdit ? '保存并发布' : '发布上架'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel rounded-2xl p-6 space-y-6">
            <h2 className="text-lg font-semibold border-b border-white/10 pb-4">基本信息</h2>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-sm text-slate-400">镜像名称 <span className="text-red-400">*</span></label>
                <input type="text" placeholder="如：ComfyUI" className="glass-input w-full px-4 py-2 rounded-lg text-sm" defaultValue={isEdit ? "ComfyUI" : ""} />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm text-slate-400">镜像标识 (slug) <span className="text-red-400">*</span></label>
                <input type="text" placeholder="如：comfyui" className="glass-input w-full px-4 py-2 rounded-lg text-sm font-mono" defaultValue={isEdit ? "comfyui" : ""} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-sm text-slate-400">分类 <span className="text-red-400">*</span></label>
                <select className="glass-input w-full px-4 py-2 rounded-lg text-sm appearance-none bg-transparent">
                  <option value="ai-draw">AI绘图</option>
                  <option value="llm">LLM推理</option>
                  <option value="dev">开发环境</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm text-slate-400">一句话描述 <span className="text-red-400">*</span></label>
                <input type="text" placeholder="简短描述，用于卡片展示" className="glass-input w-full px-4 py-2 rounded-lg text-sm" defaultValue={isEdit ? "强大的节点式 AI 绘图工具" : ""} />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm text-slate-400">详细介绍 (Markdown) <span className="text-red-400">*</span></label>
              <textarea rows={8} placeholder="支持 Markdown 格式..." className="glass-input w-full px-4 py-2 rounded-lg text-sm font-mono resize-y" defaultValue={isEdit ? "## ComfyUI\n\n最强大的节点式 Stable Diffusion GUI..." : ""}></textarea>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6 space-y-6">
            <h2 className="text-lg font-semibold border-b border-white/10 pb-4">部署配置</h2>
            
            <div className="space-y-1.5">
              <label className="text-sm text-slate-400">Docker 镜像地址 <span className="text-red-400">*</span></label>
              <input type="text" placeholder="如：harbor.xxx.com/platform/comfyui:v0.3.8" className="glass-input w-full px-4 py-2 rounded-lg text-sm font-mono" defaultValue={isEdit ? "harbor.bitahub.com/images/comfyui:v0.3.8" : ""} />
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="space-y-1.5">
                <label className="text-sm text-slate-400">版本号 <span className="text-red-400">*</span></label>
                <input type="text" placeholder="v0.3.8" className="glass-input w-full px-4 py-2 rounded-lg text-sm" defaultValue={isEdit ? "v0.3.8" : ""} />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm text-slate-400">暴露端口 <span className="text-red-400">*</span></label>
                <input type="number" placeholder="8188" className="glass-input w-full px-4 py-2 rounded-lg text-sm font-mono" defaultValue={isEdit ? 8188 : undefined} />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm text-slate-400">Web UI 路径</label>
                <input type="text" placeholder="/" className="glass-input w-full px-4 py-2 rounded-lg text-sm font-mono" defaultValue={isEdit ? "/" : "/"} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-sm text-slate-400">最低 GPU 显存 (GB) <span className="text-red-400">*</span></label>
                <input type="number" min="4" placeholder="8" className="glass-input w-full px-4 py-2 rounded-lg text-sm" defaultValue={isEdit ? 8 : undefined} />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm text-slate-400">排序权重</label>
                <input type="number" placeholder="0" className="glass-input w-full px-4 py-2 rounded-lg text-sm" defaultValue={isEdit ? 100 : 0} />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-panel rounded-2xl p-6 space-y-6">
            <h2 className="text-lg font-semibold border-b border-white/10 pb-4">视觉资产</h2>
            
            <div className="space-y-3">
              <label className="text-sm text-slate-400">镜像图标 (64x64) <span className="text-red-400">*</span></label>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center border-dashed">
                  {isEdit ? <span className="text-2xl font-bold text-cyan-400">C</span> : <ImageIcon className="w-6 h-6 text-slate-500" />}
                </div>
                <button className="glass-button px-3 py-1.5 rounded-lg text-sm flex items-center gap-2">
                  <Upload className="w-4 h-4" /> 上传图标
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm text-slate-400">界面截图 (最多5张)</label>
              <div className="grid grid-cols-2 gap-3">
                <div className="aspect-video rounded-lg bg-white/5 border border-white/10 border-dashed flex flex-col items-center justify-center text-slate-500 hover:bg-white/10 hover:text-slate-300 transition-colors cursor-pointer">
                  <Plus className="w-6 h-6 mb-1" />
                  <span className="text-xs">添加截图</span>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6 space-y-6">
            <h2 className="text-lg font-semibold border-b border-white/10 pb-4">附加信息</h2>
            
            <div className="space-y-1.5">
              <label className="text-sm text-slate-400">推荐 GPU 规格 <span className="text-red-400">*</span></label>
              <div className="space-y-2 mt-2">
                {['RTX 4090', 'A10', 'A100-40', 'A100-80'].map(gpu => (
                  <label key={gpu} className="flex items-center gap-2 text-sm text-slate-300">
                    <input type="checkbox" className="rounded border-white/20 bg-transparent text-cyan-500 focus:ring-cyan-500" defaultChecked={isEdit && (gpu === 'RTX 4090' || gpu === 'A10')} />
                    {gpu}
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm text-slate-400">标签 (回车添加)</label>
              <input type="text" placeholder="如：推荐, 热门" className="glass-input w-full px-4 py-2 rounded-lg text-sm" />
              {isEdit && (
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="px-2 py-1 rounded-md text-xs bg-white/10 text-slate-300 flex items-center gap-1">推荐 <X className="w-3 h-3 cursor-pointer hover:text-white" /></span>
                  <span className="px-2 py-1 rounded-md text-xs bg-white/10 text-slate-300 flex items-center gap-1">热门 <X className="w-3 h-3 cursor-pointer hover:text-white" /></span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Simple X icon for tags
function X(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
}
