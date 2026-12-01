import { Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export type PhanGemini = {
  text?: string
  thought?: boolean
  functionCall?: { name: string; args?: Record<string, unknown> }
  functionResponse?: { name: string; response: Record<string, unknown> }
}

export type NoiDungGemini = { role: 'user' | 'model'; parts: PhanGemini[] }

export type PhanHoiGemini = {
  candidates?: { content?: NoiDungGemini; finishReason?: string }[]
  promptFeedback?: { blockReason?: string }
}

const CAC_MAU_HINH_MAC_DINH = 'gemini-3.8-flash,gemini-3.6-flash,gemini-3.5-flash-lite,gemini-3.1-flash-lite,gemini-3-flash-preview'
const DIA_CHI_MAC_DINH = 'https://generativelanguage.googleapis.com'
const THOI_GIAN_CHO_MS = 30_000
const CAC_MA_LOI_DUNG_MAU_DU_PHONG = [404, 429, 500, 502, 503, 504]

type KetQuaGoi = { phanHoi: PhanHoiGemini } | { maLoi: number | null; thongBao: string }

@Injectable()
export class GeminiClient {
  private readonly logger = new Logger(GeminiClient.name)

  constructor(private readonly config: ConfigService) { }

  async taoNoiDung(yeuCau: object): Promise<PhanHoiGemini> {
    const khoa = this.config.get<string>('GEMINI_API_KEY')
    if (!khoa) {
      throw new ServiceUnavailableException('Trợ lý AI chưa được cấu hình')
    }
    const diaChi = this.config.get<string>('GEMINI_BASE_URL') || DIA_CHI_MAC_DINH
    const cacMauHinh = (this.config.get<string>('GEMINI_MODEL') || CAC_MAU_HINH_MAC_DINH)
      .split(',')
      .map((ten) => ten.trim())
      .filter(Boolean)

    let maLoiCuoi: number | null = null
    for (const mauHinh of cacMauHinh) {
      const ketQua = await this.goiMauHinh(diaChi, mauHinh, khoa, yeuCau)
      if ('phanHoi' in ketQua) return ketQua.phanHoi

      this.logger.error(`Gemini (${mauHinh}) ${ketQua.maLoi === null ? 'lỗi mạng' : 'trả ' + ketQua.maLoi}: ${ketQua.thongBao}`)
      maLoiCuoi = ketQua.maLoi
      const coTheDoiMauHinh = ketQua.maLoi === null || CAC_MA_LOI_DUNG_MAU_DU_PHONG.includes(ketQua.maLoi)
      if (!coTheDoiMauHinh) break
    }
    throw new ServiceUnavailableException(maLoiCuoi === 429 ? 'Trợ lý đang quá tải, hãy thử lại sau ít phút' : 'Trợ lý tạm thời không khả dụng')
  }

  private async goiMauHinh(diaChi: string, mauHinh: string, khoa: string, yeuCau: object): Promise<KetQuaGoi> {
    let phanHoi: Response
    try {
      phanHoi = await fetch(`${diaChi}/v1beta/models/${mauHinh}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': khoa },
        body: JSON.stringify(yeuCau),
        signal: AbortSignal.timeout(THOI_GIAN_CHO_MS),
      })
    } catch (error) {
      return { maLoi: null, thongBao: (error as Error).message }
    }

    if (!phanHoi.ok) {
      const noiDung = (await phanHoi.json().catch(() => null)) as { error?: { message?: string } } | null
      return { maLoi: phanHoi.status, thongBao: noiDung?.error?.message ?? 'không rõ lý do' }
    }
    return { phanHoi: (await phanHoi.json()) as PhanHoiGemini }
  }
}
