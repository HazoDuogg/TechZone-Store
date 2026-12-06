import { Link } from 'react-router-dom'
import { NutLienKet } from '../../components/GiaoDienCoBan'
import { TheSanPham } from '../../components/SanPham'
import BannerTrangChu from '../../components/BannerTrangChu'
import { ANH_BANNER, anhTheoDuongDan } from '../../lib/duongDanAnh'
import { useTaiDuLieu } from '../../hooks/useTaiDuLieu'
import type { DanhMucDayDu, KetQuaPhanTrang, SanPham } from '../../types'
import { useTroLy } from '../../store/troLy'

const policies = [
  ['Hàng chính hãng', 'Mọi sản phẩm có hóa đơn VAT và tem bảo hành của nhà phân phối.'],
  ['Miễn phí giao hàng', 'Đơn từ 5 triệu đồng được giao miễn phí toàn quốc, nội thành nhận trong 2 đến 4 giờ.'],
  ['Đổi trả trong 10 ngày', 'Lỗi do nhà sản xuất được đổi mới, không cần giữ hộp nếu sản phẩm còn nguyên vẹn.'],
  ['Mua không cần tài khoản', 'Điền thông tin giao hàng và thanh toán ngay. Tra cứu đơn bằng mã đơn và số điện thoại.'],
]

export default function TrangChu() {
  const show = useTroLy((s) => s.show)
  const { duLieu: cacDanhMuc = [] } = useTaiDuLieu<DanhMucDayDu[]>('/danh-muc')
  const { duLieu: ketQuaSanPham } = useTaiDuLieu<KetQuaPhanTrang<SanPham>>('/san-pham', { soLuong: 50 })
  const dsSanPham = ketQuaSanPham?.duLieu ?? []
  const sale = dsSanPham.filter((p) => p.giaNiemYet).slice(0, 4)
  const fresh = dsSanPham.slice(0, 4)

  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 pt-10 pb-4 sm:px-6 sm:pt-16 lg:grid-cols-[1.1fr_1fr]">
        <div className="rise">
          <h1 className="text-[clamp(2.4rem,6vw,4.75rem)] leading-[1.02] font-extrabold tracking-tight">Chọn đúng linh kiện, lắp đúng cấu hình</h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            TechZone bán linh kiện máy tính chính hãng. Nhập ngân sách, trợ lý của chúng tôi chọn sẵn bộ linh kiện tương thích với nhau và báo tổng tiền ngay.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <NutLienKet to="/build-pc" size="lg">
              Build PC theo ngân sách
            </NutLienKet>
            <NutLienKet to="/san-pham" size="lg" variant="soft">
              Xem sản phẩm
            </NutLienKet>
          </div>
        </div>
        <Link
          to="/san-pham"
          className="group rise block overflow-hidden rounded-2xl bg-ink shadow-md ring-1 shadow-black/10 ring-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          style={{ animationDelay: '90ms' }}
        >
          <img
            src={ANH_BANNER}
            alt="Linh kiện máy tính chính hãng tại TechZone"
            className="aspect-5/4 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </Link>
      </section>

      <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6">
        <BannerTrangChu />
      </div>

      <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6" aria-labelledby="cats">
        <h2 id="cats" className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Danh mục
        </h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {cacDanhMuc.map((danhMuc) => (
            <Link
              key={danhMuc.id}
              to={`/san-pham?danhMuc=${danhMuc.id}`}
              className="group flex items-center justify-between gap-4 rounded-lg bg-surface p-4 transition-colors hover:bg-brand hover:text-white"
            >
              <span className="flex flex-col">
                <span className="text-xl font-bold">{danhMuc.ten}</span>
                <span className="text-sm text-muted group-hover:text-white/80">{danhMuc.soSanPham} sản phẩm</span>
              </span>
              {danhMuc.anhDaiDien && <img src={anhTheoDuongDan(danhMuc.anhDaiDien)} alt="" loading="lazy" className="size-20 shrink-0 rounded-md object-cover sm:size-24" />}
            </Link>
          ))}
        </div>
      </section>

      {sale.length > 0 && (
        <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6" aria-labelledby="sale">
          <div className="flex items-end justify-between gap-4">
            <h2 id="sale" className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Đang giảm giá
            </h2>
            <Link to="/san-pham" className="font-semibold text-brand hover:underline">
              Xem tất cả
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {sale.map((p) => (
              <TheSanPham key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <section className="mt-24 bg-brand text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-20">
          <div>
            <h2 className="text-3xl leading-tight font-extrabold tracking-tight sm:text-5xl">Hỏi trợ lý trước khi bạn chọn.</h2>
            <p className="mt-5 max-w-lg text-lg text-white/85">
              Tư vấn linh kiện theo nhu cầu, so sánh hai sản phẩm cạnh nhau, viết sẵn mô tả. Trợ lý trả lời ngay trên website, không cần chờ nhân viên.
            </p>
            <button onClick={show} className="mt-8 h-13 rounded-md bg-white px-7 font-semibold text-brand-dark hover:bg-brand-soft">
              Mở trợ lý TechZone
            </button>
          </div>
          <div className="space-y-3 text-[15px]">
            <p className="w-fit max-w-[90%] rounded-lg bg-white/15 px-4 py-3">Mình có 9 triệu, nên mua card đồ họa nào để chơi game 1080p?</p>
            <p className="ml-auto w-fit max-w-[90%] rounded-lg bg-white px-4 py-3 text-ink">
              Với 9 triệu, <b>MSI RTX 4060 VENTUS 2X 8GB</b> chạy tốt hầu hết game ở 1080p, mức tiêu thụ 115W nên nguồn 550W là đủ.
            </p>
            <p className="w-fit max-w-[90%] rounded-lg bg-white/15 px-4 py-3">So sánh với RX 7600 giúp mình.</p>
          </div>
        </div>
      </section>

      {fresh.length > 0 && (
        <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6" aria-labelledby="fresh">
          <h2 id="fresh" className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Sản phẩm mới
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {fresh.map((p) => (
              <TheSanPham key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6" aria-labelledby="policy">
        <h2 id="policy" className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Mua sắm yên tâm
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {policies.map(([t, d]) => (
            <div key={t} className="rounded-lg bg-surface p-6">
              <h3 className="text-lg font-bold">{t}</h3>
              <p className="mt-2 text-muted">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
