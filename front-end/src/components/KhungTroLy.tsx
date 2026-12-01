import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { cx } from '../lib/lopCss'
import { useTroChuyen } from '../hooks/useTroChuyen'
import { useTroLy } from '../store/troLy'

const LOI_CHAO =
  'Chào bạn, mình là trợ lý TechZone. Mình có thể **tư vấn linh kiện**, **so sánh sản phẩm** và gợi ý **cấu hình theo ngân sách** dựa trên sản phẩm đang bán trong cửa hàng.'

const CAU_HOI_GOI_Y = ['Tư vấn card đồ họa dưới 9 triệu', 'Build PC gaming 20 triệu', 'So sánh Ryzen 5 5600 và Ryzen 5 7600']

const DO_DAI_CAU_HOI_TOI_DA = 500

function LienKet({ href, children }: { href?: string; children?: React.ReactNode }) {
  const hide = useTroLy((s) => s.hide)
  if (href?.startsWith('/')) {
    return (
      <Link to={href} onClick={hide} className="font-semibold text-brand hover:underline">
        {children}
      </Link>
    )
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand hover:underline">
      {children}
    </a>
  )
}

function NoiDungTroLy({ noiDung }: { noiDung: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ a: LienKet }}>
      {noiDung}
    </ReactMarkdown>
  )
}

export default function KhungTroLy() {
  const { open, show, hide, cacTinNhan, lamMoi } = useTroLy()
  const { gui, dangTraLoi } = useTroChuyen()
  const [cauHoi, setCauHoi] = useState('')
  const cuoiKhung = useRef<HTMLDivElement>(null)

  useEffect(() => {
    cuoiKhung.current?.scrollIntoView({ block: 'end' })
  }, [cacTinNhan, dangTraLoi, open])

  function guiCauHoi(noiDung: string) {
    if (!noiDung.trim() || dangTraLoi) return
    setCauHoi('')
    void gui(noiDung)
  }

  if (!open)
    return (
      <button
        onClick={show}
        className="fixed right-4 bottom-4 z-40 h-14 rounded-full bg-brand px-6 font-semibold text-white shadow-lg transition-colors hover:bg-brand-dark sm:right-6 sm:bottom-6"
      >
        Hỏi TechZone AI
      </button>
    )

  return (
    <section
      aria-label="Trợ lý TechZone"
      className="rise fixed inset-x-0 bottom-0 z-50 flex h-[78vh] flex-col overflow-hidden rounded-t-xl bg-white shadow-2xl sm:inset-x-auto sm:right-6 sm:bottom-6 sm:h-[34rem] sm:w-[25rem] sm:rounded-xl"
    >
      <header className="flex items-center justify-between bg-brand px-4 py-3 text-white">
        <div>
          <div className="font-bold">TechZone AI</div>
          <div className="text-sm text-white/80">Tư vấn, so sánh, build cấu hình</div>
        </div>
        <div className="flex items-center gap-2">
          {cacTinNhan.length > 0 && (
            <button onClick={lamMoi} disabled={dangTraLoi} className="rounded-md bg-white/15 px-2.5 py-1 text-sm font-semibold hover:bg-white/25 disabled:opacity-50">
              Cuộc mới
            </button>
          )}
          <button onClick={hide} aria-label="Đóng trò chuyện" className="-m-2 p-2 text-2xl leading-none">
            ×
          </button>
        </div>
      </header>

      <div className="flex-1 space-y-3 overflow-y-auto bg-surface p-4" aria-live="polite">
        <div className="flex">
          <div className="prose prose-sm max-w-[92%] overflow-x-auto rounded-lg bg-white px-3 py-2">
            <NoiDungTroLy noiDung={LOI_CHAO} />
          </div>
        </div>
        {cacTinNhan.map((tinNhan, i) => (
          <div key={i} className={tinNhan.vaiTro === 'nguoi_dung' ? 'flex justify-end' : 'flex'}>
            {tinNhan.vaiTro === 'nguoi_dung' ? (
              <div className="max-w-[85%] rounded-lg bg-brand px-3 py-2 text-[15px] break-words text-white">{tinNhan.noiDung}</div>
            ) : (
              <div className={cx('prose prose-sm max-w-[92%] overflow-x-auto rounded-lg px-3 py-2', tinNhan.loi ? 'bg-danger/10 text-danger' : 'bg-white')}>
                {tinNhan.loi ? tinNhan.noiDung : <NoiDungTroLy noiDung={tinNhan.noiDung} />}
              </div>
            )}
          </div>
        ))}
        {dangTraLoi && (
          <div className="flex">
            <div role="status" className="rounded-lg bg-white px-3 py-2 text-[15px] text-muted">
              Đang tra cứu trong cửa hàng...
            </div>
          </div>
        )}
        {cacTinNhan.length === 0 && (
          <div className="flex flex-col items-start gap-2 pt-1">
            {CAU_HOI_GOI_Y.map((cau) => (
              <button
                key={cau}
                type="button"
                onClick={() => guiCauHoi(cau)}
                className="rounded-full bg-white px-3 py-1.5 text-left text-sm font-medium text-brand-dark hover:bg-brand-soft"
              >
                {cau}
              </button>
            ))}
          </div>
        )}
        <div ref={cuoiKhung} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          guiCauHoi(cauHoi)
        }}
        className="space-y-1.5 bg-white p-3"
      >
        <div className="flex gap-2">
          <input
            value={cauHoi}
            onChange={(e) => setCauHoi(e.currentTarget.value)}
            maxLength={DO_DAI_CAU_HOI_TOI_DA}
            placeholder="Nhập câu hỏi của bạn"
            aria-label="Nhập câu hỏi"
            autoFocus
            className="h-11 min-w-0 flex-1 rounded-md bg-surface px-3 text-[15px] focus:bg-white focus:outline-2 focus:outline-brand"
          />
          <button disabled={dangTraLoi || !cauHoi.trim()} className="h-11 rounded-md bg-brand px-4 font-semibold text-white hover:bg-brand-dark disabled:opacity-50">
            Gửi
          </button>
        </div>
        <p className="text-xs text-muted">Trợ lý AI có thể nhầm, hãy kiểm tra lại ở trang sản phẩm. Đừng nhập thông tin cá nhân.</p>
      </form>
    </section>
  )
}
