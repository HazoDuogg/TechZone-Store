import { useEffect, useRef } from 'react'
import { useXacNhan } from '../store/xacNhan'
import { Nut } from './GiaoDienCoBan'

export default function HopThoaiXacNhan() {
  const yeuCau = useXacNhan((s) => s.yeuCau)
  const chot = useXacNhan((s) => s.chot)
  const nutHuy = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!yeuCau) return
    const nutDangFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    nutHuy.current?.focus()
    const khiNhanPhim = (e: KeyboardEvent) => {
      if (e.key === 'Escape') chot(false)
    }
    document.addEventListener('keydown', khiNhanPhim)
    return () => {
      document.removeEventListener('keydown', khiNhanPhim)
      nutDangFocus?.focus()
    }
  }, [yeuCau, chot])

  if (!yeuCau) return null

  return (
    <div className="fixed inset-0 z-60 grid place-items-center p-4">
      <div className="hien-dan absolute inset-0 bg-ink/50 backdrop-blur-[2px]" onClick={() => chot(false)} aria-hidden="true" />
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="xac-nhan-tieu-de"
        aria-describedby={yeuCau.noiDung ? 'xac-nhan-noi-dung' : undefined}
        className="phong-to relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/10"
      >
        <div className="flex gap-4 p-6">
          <span
            aria-hidden="true"
            className={`flex size-11 shrink-0 items-center justify-center rounded-full text-xl font-bold ${yeuCau.nguyHiem ? 'bg-danger/10 text-danger' : 'bg-brand-soft text-brand'}`}
          >
            {yeuCau.nguyHiem ? '!' : '?'}
          </span>
          <div className="min-w-0 flex-1">
            <h2 id="xac-nhan-tieu-de" className="text-lg font-extrabold tracking-tight">
              {yeuCau.tieuDe}
            </h2>
            {yeuCau.noiDung && (
              <p id="xac-nhan-noi-dung" className="mt-1.5 text-[15px] text-muted">
                {yeuCau.noiDung}
              </p>
            )}
          </div>
        </div>
        <div className="flex flex-col-reverse gap-2 bg-surface px-6 py-4 sm:flex-row sm:justify-end">
          <button
            ref={nutHuy}
            type="button"
            onClick={() => chot(false)}
            className="inline-flex h-11 items-center justify-center rounded-md bg-white px-5 text-[15px] font-semibold ring-1 ring-surface-2 transition-colors hover:bg-surface-2"
          >
            Hủy
          </button>
          <Nut type="button" variant={yeuCau.nguyHiem ? 'dark' : 'primary'} onClick={() => chot(true)} className={yeuCau.nguyHiem ? 'bg-danger hover:bg-danger/90' : undefined}>
            {yeuCau.nhanXacNhan ?? 'Xác nhận'}
          </Nut>
        </div>
      </div>
    </div>
  )
}
