import { useState, useEffect, useMemo } from 'react'
import { Search, RefreshCw, Shield } from 'lucide-react'
import { auditService }    from '../services/auditService'
import { extractList }     from '../utils/formatters'
import { getErrorMessage } from '../utils/errorHandler'
import Card                from '../components/ui/Card'
import AuditTable          from '../components/AuditTable'
import Input               from '../components/ui/Input'
import Button              from '../components/ui/Button'
import toast from 'react-hot-toast'

const AuditPage = () => {
  const [logs, setLogs]     = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch]   = useState('')

  const load = async () => {
    setLoading(true)
    try {
      const res = await auditService.getAll()
      const list = extractList(res)
      setLogs([...list].sort((a, b) =>
        new Date(b.timestamp || b.createdAt) - new Date(a.timestamp || a.createdAt)
      ))
    } catch (err) {
      toast.error(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const filtered = useMemo(() => {
    if (!search.trim()) return logs
    const q = search.toLowerCase()
    return logs.filter((l) =>
      (l.action       || '').toLowerCase().includes(q) ||
      (l.performedBy  || l.username || '').toLowerCase().includes(q) ||
      (l.details      || l.description || '').toLowerCase().includes(q)
    )
  }, [logs, search])

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="page-title">Audit Logs</h2>
          <p className="text-sm text-slate-400 mt-0.5">{filtered.length} log entries</p>
        </div>
        <Button variant="secondary" icon={RefreshCw} onClick={load} loading={loading}>Refresh</Button>
      </div>

      <Card padding={false}>
        <div className="p-4 border-b border-slate-100 flex items-center gap-3">
          <div className="flex items-center gap-2 text-slate-400">
            <Shield size={16} />
            <span className="text-xs font-medium">System Audit Trail</span>
          </div>
          <div className="flex-1 max-w-xs ml-auto">
            <Input
              icon={Search}
              type="text"
              placeholder="Search logs…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        <AuditTable logs={filtered} loading={loading} />
      </Card>
    </div>
  )
}

export default AuditPage
