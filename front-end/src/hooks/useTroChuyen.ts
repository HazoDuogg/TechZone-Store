import api from '../lib/api'
import { layThongBaoLoi } from '../lib/thongBaoLoi'
import { useTroLy } from '../store/troLy'

const SO_LUOT_TOI_DA_GUI_DI = 10
const DO_DAI_TOI_DA_MOT_LUOT = 3900

export function useTroChuyen() {
  const dangTraLoi = useTroLy((s) => s.dangTraLoi)

  async function gui(noiDung: string) {
    const cauHoi = noiDung.trim()
    const { cacTinNhan, themTinNhan, datDangTraLoi, phien } = useTroLy.getState()
    if (!cauHoi || dangTraLoi) return

    const cacLuot = [...cacTinNhan.filter((tinNhan) => !tinNhan.loi), { vaiTro: 'nguoi_dung' as const, noiDung: cauHoi }]
      .slice(-SO_LUOT_TOI_DA_GUI_DI)
      .map(({ vaiTro, noiDung: chu }) => ({ vaiTro, noiDung: chu.slice(0, DO_DAI_TOI_DA_MOT_LUOT) }))

    themTinNhan({ vaiTro: 'nguoi_dung', noiDung: cauHoi })
    datDangTraLoi(true)
    try {
      const res = await api.post<{ noiDung: string }>('/tro-ly/tro-chuyen', { cacLuot })
      if (useTroLy.getState().phien === phien) useTroLy.getState().themTinNhan({ vaiTro: 'tro_ly', noiDung: res.data.noiDung })
    } catch (err) {
      if (useTroLy.getState().phien === phien) {
        useTroLy.getState().themTinNhan({ vaiTro: 'tro_ly', noiDung: layThongBaoLoi(err, 'Trợ lý chưa trả lời được, bạn thử lại sau nhé'), loi: true })
      }
    } finally {
      if (useTroLy.getState().phien === phien) useTroLy.getState().datDangTraLoi(false)
    }
  }

  return { gui, dangTraLoi }
}
