import { Link } from 'react-router-dom'
import { ANH_BANNER_BUILD_PC, ANH_BANNER_COMBO_GAMING } from '../lib/duongDanAnh'

const CAC_BANNER = [
  { anh: ANH_BANNER_BUILD_PC, to: '/build-pc', alt: 'Build PC đồ họa, render mượt mà. Bấm để build PC theo ngân sách' },
  { anh: ANH_BANNER_COMBO_GAMING, to: '/san-pham', alt: 'Combo gaming siêu hời: bàn phím, chuột và tai nghe. Bấm để xem sản phẩm' },
]

export default function BannerTrangChu() {
  return (
    <section aria-label="Ưu đãi nổi bật" className="grid gap-3 sm:grid-cols-2 sm:gap-4">
      {CAC_BANNER.map((banner, i) => (
        <Link
          key={banner.to}
          to={banner.to}
          className="group block overflow-hidden rounded-2xl bg-ink shadow-md ring-1 shadow-black/10 ring-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none motion-reduce:hover:translate-y-0"
        >
          <img
            src={banner.anh}
            alt={banner.alt}
            decoding="async"
            fetchPriority={i === 0 ? 'high' : 'auto'}
            className="aspect-[2.9/1] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </Link>
      ))}
    </section>
  )
}
