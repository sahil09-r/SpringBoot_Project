import { Shield, User, Clock } from 'lucide-react'
import { formatDate } from '../utils/formatters'
import Badge from './ui/Badge'
import EmptyState from './ui/EmptyState'

const AuditTable = ({ logs = [], loading = false }) => {
  if (!loading && logs.length === 0) {
    return <EmptyState icon={Shield} title="No audit logs" description="System audit logs will appear here." />
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-100">
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Action</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Performed By</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden md:table-cell">Details</th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <tr key={i} className="border-b border-slate-50">
                  {Array.from({ length: 4 }).map((_, j) => (
                    <td key={j} className="py-3 px-4"><div className="h-4 bg-slate-100 rounded animate-pulse" /></td>
                  ))}
                </tr>
              ))
            : logs.map((log, idx) => (
                <tr key={log.id ?? idx} className="table-row">
                  <td className="py-3 px-4">
                    <Badge type="INFO">{log.action || log.actionType || '—'}</Badge>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1.5 text-slate-600">
                      <User size={13} className="text-slate-400" />
                      <span className="font-medium text-xs">{log.performedBy || log.username || '—'}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-slate-400 text-xs hidden md:table-cell max-w-[240px] truncate">
                    {log.details || log.description || '—'}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                      <Clock size={12} />
                      {formatDate(log.timestamp || log.createdAt)}
                    </div>
                  </td>
                </tr>
              ))}
        </tbody>
      </table>
    </div>
  )
}

export default AuditTable
