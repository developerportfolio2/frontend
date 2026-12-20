import { useState } from 'react'
import { Download, ExternalLink } from 'lucide-react'
import { Card, PageHeader, QueryBoundary, Spinner } from '../../components/admin/AdminUi'
import { FilePicker, btnGhost, btnPrimary } from '../../components/admin/FormFields'
import { useAdminUi } from '../../context/AdminUiContext'
import useAdminQuery from '../../hooks/useAdminQuery'
import * as adminService from '../../services/adminService'
import { formatDateTime, getErrorMessage } from '../../utils/adminForm'

export default function ResumePage() {
  const { toast } = useAdminUi()
  const query = useAdminQuery(adminService.getResume, [])
  const [file, setFile] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const save = async () => {
    setBusy(true)
    setError('')
    try {
      await adminService.upload('/resume', 'resume', file)
      toast.success('CV uploaded. It is live on your site now.')
      setFile(null)
      query.reload()
    } catch (err) {
      setError(err.response?.data?.errors?.resume?.[0] ?? getErrorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  const resume = query.data

  return (
    <>
      <PageHeader title="CV / Resume" description="The PDF that visitors download from your site." />
      <QueryBoundary query={{ ...query, data: query.data ?? (query.loading ? null : false) }}>
        <div className="space-y-6">
          <Card title="Current CV">
            {resume ? (
              <div className="space-y-3">
                <p className="font-medium">{resume.original_name}</p>
                <p className="text-sm text-slate-500">
                  {Math.max(1, Math.round(resume.size_bytes / 1024))} KB · uploaded {formatDateTime(resume.uploaded_at)}
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href={resume.view_url} target="_blank" rel="noopener noreferrer" className={btnGhost}>
                    <ExternalLink size={16} /> Open in new tab
                  </a>
                  <a href={resume.download_url} className={btnGhost}>
                    <Download size={16} /> Download
                  </a>
                </div>
              </div>
            ) : (
              <p className="text-sm text-slate-500">No CV uploaded yet. The Download CV buttons stay hidden until you upload one.</p>
            )}
          </Card>

          <Card title={resume ? 'Replace CV' : 'Upload CV'} description="PDF only, up to 5 MB. The previous file is kept as history, but only the new one is shown.">
            <div className="space-y-4">
              <FilePicker id="resume" accept="application/pdf,.pdf" file={file} onChange={setFile} />
              {error && <p role="alert" className="text-sm text-red-500">{error}</p>}
              {file && (
                <button type="button" onClick={save} disabled={busy} className={btnPrimary}>
                  {busy && <Spinner />} Upload
                </button>
              )}
            </div>
          </Card>
        </div>
      </QueryBoundary>
    </>
  )
}