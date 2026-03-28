import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CreditCard, ShieldAlert, Terminal, Activity, Square, Trash2 } from 'lucide-react';
import Modal from '../components/Modal';

const tabs = [
  { id: 'instances', label: '实例记录' },
  { id: 'apikeys', label: 'API Key' },
  { id: 'recharges', label: '充值记录' },
  { id: 'consumptions', label: '消费记录' },
];

export default function UserDetail() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('instances');
  const [isRechargeModalOpen, setIsRechargeModalOpen] = useState(false);
  const [isFreezeModalOpen, setIsFreezeModalOpen] = useState(false);

  // Mock user data
  const user = {
    id: id || 'usr_abc123',
    name: '张三',
    email: 'zhangsan@example.com',
    regTime: '2026-03-20 14:30',
    lastLogin: '2026-03-26 09:15',
    status: 'normal',
    balance: 86.50,
    bonus: 0.00,
    totalRecharge: 200.00,
    totalSpent: 123.50,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/users" className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-bold tracking-tight">用户详情</h1>
        {user.status === 'normal' ? (
          <span className="px-2 py-1 rounded text-xs font-medium bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">正常</span>
        ) : (
          <span className="px-2 py-1 rounded text-xs font-medium bg-red-500/20 text-red-400 border border-red-500/30">已冻结</span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Basic Info */}
        <div className="glass-panel rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-4 text-white">基本信息</h2>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-slate-400">用户 ID</span>
              <span className="font-mono text-slate-200">{user.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">昵称</span>
              <span className="text-slate-200">{user.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">邮箱</span>
              <span className="text-slate-200">{user.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">注册时间</span>
              <span className="text-slate-200">{user.regTime}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">最后登录</span>
              <span className="text-slate-200">{user.lastLogin}</span>
            </div>
          </div>
        </div>

        {/* Account Info */}
        <div className="glass-panel rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl"></div>
          <div className="flex items-center justify-between mb-4 relative z-10">
            <h2 className="text-lg font-semibold text-white">账户信息</h2>
            <div className="flex gap-2">
              <button 
                onClick={() => setIsRechargeModalOpen(true)}
                className="bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors border border-cyan-500/30"
              >
                <CreditCard className="w-4 h-4" />
                手动充值
              </button>
              <button 
                onClick={() => setIsFreezeModalOpen(true)}
                className="bg-red-500/20 hover:bg-red-500/30 text-red-400 px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors border border-red-500/30"
              >
                <ShieldAlert className="w-4 h-4" />
                冻结用户
              </button>
            </div>
          </div>
          <div className="space-y-4 relative z-10">
            <div className="flex justify-between items-end">
              <span className="text-slate-400">账户余额</span>
              <span className="text-3xl font-bold text-cyan-400 font-mono">¥{user.balance.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">体验金</span>
              <span className="text-slate-200 font-mono">¥{user.bonus.toFixed(2)} <span className="text-xs text-slate-500">(已用完)</span></span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">累计充值</span>
              <span className="text-slate-200 font-mono">¥{user.totalRecharge.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">累计消费</span>
              <span className="text-slate-200 font-mono">¥{user.totalSpent.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="flex border-b border-white/10 bg-white/5">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-4 text-sm font-medium transition-colors relative ${
                activeTab === tab.id ? 'text-cyan-400' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]"></div>
              )}
            </button>
          ))}
        </div>
        
        <div className="p-6">
          {activeTab === 'instances' && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-400 uppercase bg-white/5 border-b border-white/10">
                  <tr>
                    <th className="px-4 py-3 font-medium">实例名称</th>
                    <th className="px-4 py-3 font-medium">镜像</th>
                    <th className="px-4 py-3 font-medium">GPU 规格</th>
                    <th className="px-4 py-3 font-medium">状态</th>
                    <th className="px-4 py-3 font-medium">创建时间</th>
                    <th className="px-4 py-3 font-medium text-right">累计费用</th>
                    <th className="px-4 py-3 font-medium text-right">操作</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="px-4 py-4 font-medium text-slate-200">sd-webui-test</td>
                    <td className="px-4 py-4 text-slate-300">Stable Diffusion WebUI</td>
                    <td className="px-4 py-4 text-slate-300">RTX 4090</td>
                    <td className="px-4 py-4">
                      <span className="px-2 py-1 rounded text-xs font-medium bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">运行中</span>
                    </td>
                    <td className="px-4 py-4 text-slate-300">2026-03-24 10:00</td>
                    <td className="px-4 py-4 text-right font-mono text-amber-400">¥86.40</td>
                    <td className="px-4 py-4 text-right">
                      <button className="p-1.5 rounded hover:bg-white/10 text-slate-300 hover:text-amber-400 transition-colors" title="强制停止">
                        <Square className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'apikeys' && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-400 uppercase bg-white/5 border-b border-white/10">
                  <tr>
                    <th className="px-4 py-3 font-medium">Key 名称</th>
                    <th className="px-4 py-3 font-medium">Key 值</th>
                    <th className="px-4 py-3 font-medium">状态</th>
                    <th className="px-4 py-3 font-medium text-right">本月调用次数</th>
                    <th className="px-4 py-3 font-medium text-right">操作</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="px-4 py-4 font-medium text-slate-200">Default Key</td>
                    <td className="px-4 py-4 text-slate-300 font-mono">sk-a1b2c3d4...e5f6g7h8</td>
                    <td className="px-4 py-4">
                      <span className="px-2 py-1 rounded text-xs font-medium bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">启用</span>
                    </td>
                    <td className="px-4 py-4 text-right font-mono text-cyan-400">12,450</td>
                    <td className="px-4 py-4 text-right">
                      <button className="text-xs px-3 py-1.5 rounded bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors border border-red-500/30">禁用</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'recharges' && (
            <div className="text-center py-12 text-slate-400">
              这里展示充值记录列表...
            </div>
          )}

          {activeTab === 'consumptions' && (
            <div className="text-center py-12 text-slate-400">
              这里展示消费记录列表...
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      <Modal isOpen={isRechargeModalOpen} onClose={() => setIsRechargeModalOpen(false)} title="手动充值">
        <div className="space-y-4">
          <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-sm text-cyan-400 mb-4">
            正在为用户 <strong>{user.name} ({user.email})</strong> 充值
          </div>
          <div className="space-y-1.5">
            <label className="text-sm text-slate-400">充值金额 (元) <span className="text-red-400">*</span></label>
            <input type="number" min="1" placeholder="输入充值金额" className="glass-input w-full px-4 py-2 rounded-lg text-sm" />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm text-slate-400">充值备注 <span className="text-red-400">*</span></label>
            <textarea placeholder="例如：对公转账 2026-03-26" rows={3} className="glass-input w-full px-4 py-2 rounded-lg text-sm resize-none"></textarea>
          </div>
          <div className="pt-4 flex justify-end gap-3">
            <button onClick={() => setIsRechargeModalOpen(false)} className="glass-button px-4 py-2 rounded-lg text-sm">取消</button>
            <button onClick={() => setIsRechargeModalOpen(false)} className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-[0_0_15px_rgba(6,182,212,0.3)]">确认充值</button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={isFreezeModalOpen} onClose={() => setIsFreezeModalOpen(false)} title="冻结用户">
        <div className="space-y-4">
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-sm text-red-400 mb-4">
            确认冻结用户 <strong>{user.name}</strong>？冻结后该用户将无法登录，所有运行中实例将被停止。
          </div>
          <div className="space-y-1.5">
            <label className="text-sm text-slate-400">冻结原因 <span className="text-red-400">*</span></label>
            <textarea placeholder="请输入冻结原因..." rows={3} className="glass-input w-full px-4 py-2 rounded-lg text-sm resize-none"></textarea>
          </div>
          <div className="pt-4 flex justify-end gap-3">
            <button onClick={() => setIsFreezeModalOpen(false)} className="glass-button px-4 py-2 rounded-lg text-sm">取消</button>
            <button onClick={() => setIsFreezeModalOpen(false)} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-[0_0_15px_rgba(239,68,68,0.3)]">确认冻结</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
