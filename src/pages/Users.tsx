import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, MoreVertical, ShieldAlert, CreditCard, Eye } from 'lucide-react';
import Modal from '../components/Modal';

const mockUsers = [
  { id: 'usr_abc123', name: '张三', email: 'zhangsan@example.com', regTime: '2026-03-20 14:30', balance: 86.50, spent: 123.50, instances: 2, status: 'normal' },
  { id: 'usr_def456', name: '李四', email: 'lisi@example.com', regTime: '2026-03-21 09:15', balance: 10.00, spent: 50.00, instances: 0, status: 'frozen' },
  { id: 'usr_ghi789', name: '王五', email: 'wangwu@example.com', regTime: '2026-03-22 16:45', balance: 500.00, spent: 2000.00, instances: 5, status: 'normal' },
  { id: 'usr_jkl012', name: '赵六', email: 'zhaoliu@example.com', regTime: '2026-03-25 11:20', balance: 0.00, spent: 0.00, instances: 0, status: 'cancelled' },
];

export default function Users() {
  const [isRechargeModalOpen, setIsRechargeModalOpen] = useState(false);
  const [isFreezeModalOpen, setIsFreezeModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);

  const handleRecharge = (user: any) => {
    setSelectedUser(user);
    setIsRechargeModalOpen(true);
  };

  const handleFreeze = (user: any) => {
    setSelectedUser(user);
    setIsFreezeModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">用户管理</h1>
      </div>

      <div className="glass-panel rounded-2xl p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6 justify-between">
          <div className="flex gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="搜索邮箱/昵称/ID..." 
                className="glass-input pl-9 pr-4 py-2 rounded-lg text-sm w-64"
              />
            </div>
            <select className="glass-input px-4 py-2 rounded-lg text-sm appearance-none bg-transparent">
              <option value="">全部状态</option>
              <option value="normal">正常</option>
              <option value="frozen">已冻结</option>
            </select>
            <button className="glass-button px-4 py-2 rounded-lg text-sm flex items-center gap-2">
              <Filter className="w-4 h-4" />
              更多筛选
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-400 uppercase bg-white/5 border-b border-white/10">
              <tr>
                <th className="px-4 py-3 font-medium">用户 ID</th>
                <th className="px-4 py-3 font-medium">昵称 / 邮箱</th>
                <th className="px-4 py-3 font-medium">注册时间</th>
                <th className="px-4 py-3 font-medium text-right">账户余额</th>
                <th className="px-4 py-3 font-medium text-right">累计消费</th>
                <th className="px-4 py-3 font-medium text-center">实例数</th>
                <th className="px-4 py-3 font-medium">状态</th>
                <th className="px-4 py-3 font-medium text-right">操作</th>
              </tr>
            </thead>
            <tbody>
              {mockUsers.map((user) => (
                <tr key={user.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-4 py-4 font-mono text-xs text-slate-300">{user.id}</td>
                  <td className="px-4 py-4">
                    <div className="font-medium text-slate-200">{user.name}</div>
                    <div className="text-xs text-slate-400">{user.email}</div>
                  </td>
                  <td className="px-4 py-4 text-slate-300">{user.regTime}</td>
                  <td className="px-4 py-4 text-right font-mono text-cyan-400">¥{user.balance.toFixed(2)}</td>
                  <td className="px-4 py-4 text-right font-mono text-slate-300">¥{user.spent.toFixed(2)}</td>
                  <td className="px-4 py-4 text-center">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-xs font-medium">
                      {user.instances}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    {user.status === 'normal' && <span className="px-2 py-1 rounded text-xs font-medium bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">正常</span>}
                    {user.status === 'frozen' && <span className="px-2 py-1 rounded text-xs font-medium bg-red-500/20 text-red-400 border border-red-500/30">已冻结</span>}
                    {user.status === 'cancelled' && <span className="px-2 py-1 rounded text-xs font-medium bg-slate-500/20 text-slate-400 border border-slate-500/30">已注销</span>}
                  </td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link to={`/users/${user.id}`} className="p-1.5 rounded hover:bg-white/10 text-slate-300 hover:text-white transition-colors" title="查看详情">
                        <Eye className="w-4 h-4" />
                      </Link>
                      <button onClick={() => handleRecharge(user)} className="p-1.5 rounded hover:bg-white/10 text-slate-300 hover:text-cyan-400 transition-colors" title="手动充值">
                        <CreditCard className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleFreeze(user)} className="p-1.5 rounded hover:bg-white/10 text-slate-300 hover:text-red-400 transition-colors" title="冻结/解冻">
                        <ShieldAlert className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="flex items-center justify-between mt-6 text-sm text-slate-400">
          <div>共 4 条记录</div>
          <div className="flex gap-1">
            <button className="px-3 py-1 rounded glass-button disabled:opacity-50" disabled>上一页</button>
            <button className="px-3 py-1 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">1</button>
            <button className="px-3 py-1 rounded glass-button disabled:opacity-50" disabled>下一页</button>
          </div>
        </div>
      </div>

      {/* Modals */}
      <Modal isOpen={isRechargeModalOpen} onClose={() => setIsRechargeModalOpen(false)} title="手动充值">
        {selectedUser && (
          <div className="space-y-4">
            <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-sm text-cyan-400 mb-4">
              正在为用户 <strong>{selectedUser.name} ({selectedUser.email})</strong> 充值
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
        )}
      </Modal>

      <Modal isOpen={isFreezeModalOpen} onClose={() => setIsFreezeModalOpen(false)} title={selectedUser?.status === 'frozen' ? '解冻用户' : '冻结用户'}>
        {selectedUser && (
          <div className="space-y-4">
            <div className={`p-3 rounded-lg ${selectedUser.status === 'frozen' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-red-500/10 border-red-500/20 text-red-400'} text-sm mb-4`}>
              {selectedUser.status === 'frozen' ? (
                <>确认解冻用户 <strong>{selectedUser.name}</strong>？解冻后该用户将恢复正常使用。</>
              ) : (
                <>确认冻结用户 <strong>{selectedUser.name}</strong>？冻结后该用户将无法登录，所有运行中实例将被停止。</>
              )}
            </div>
            {selectedUser.status !== 'frozen' && (
              <div className="space-y-1.5">
                <label className="text-sm text-slate-400">冻结原因 <span className="text-red-400">*</span></label>
                <textarea placeholder="请输入冻结原因..." rows={3} className="glass-input w-full px-4 py-2 rounded-lg text-sm resize-none"></textarea>
              </div>
            )}
            <div className="pt-4 flex justify-end gap-3">
              <button onClick={() => setIsFreezeModalOpen(false)} className="glass-button px-4 py-2 rounded-lg text-sm">取消</button>
              <button onClick={() => setIsFreezeModalOpen(false)} className={`${selectedUser.status === 'frozen' ? 'bg-emerald-500 hover:bg-emerald-600 shadow-[0_0_15px_rgba(16,185,129,0.3)]' : 'bg-red-500 hover:bg-red-600 shadow-[0_0_15px_rgba(239,68,68,0.3)]'} text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors`}>
                {selectedUser.status === 'frozen' ? '确认解冻' : '确认冻结'}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
