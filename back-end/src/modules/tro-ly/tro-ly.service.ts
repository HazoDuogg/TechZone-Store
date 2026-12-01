import { BadRequestException, Injectable } from '@nestjs/common';
import { GeminiClient, type NoiDungGemini, type PhanGemini } from './gemini.client';
import { CongCuTroLyService } from './cong-cu-tro-ly.service';
import { KHAI_BAO_CONG_CU } from './cong-cu-tro-ly';
import { HUONG_DAN_HE_THONG } from './huong-dan-he-thong';
import { TroChuyenDTO } from './dto/tro-chuyen.dto';

const SO_LUOT_TOI_DA_GUI_DI = 10
const DO_DAI_CAU_HOI_TOI_DA = 500
const SO_VONG_TRA_CUU_TOI_DA = 5
const SO_TOKEN_TRA_LOI_TOI_DA = 1024
const KHONG_TRA_LOI_DUOC = 'Mình chưa trả lời được câu này. Bạn thử hỏi cách khác nhé.'
const QUA_NHIEU_BUOC = 'Câu hỏi này cần tra cứu khá nhiều bước, bạn thử hỏi cụ thể hơn (ví dụ nêu ngân sách hoặc loại linh kiện) nhé.'

@Injectable()
export class TroLyService {
  constructor(
    private readonly gemini: GeminiClient,
    private readonly congCu: CongCuTroLyService,
  ) { }

  async troChuyen(dto: TroChuyenDTO) {
    const cacNoiDung = this.chuanBiLichSu(dto)

    for (let vong = 0; vong < SO_VONG_TRA_CUU_TOI_DA; vong++) {
      const phanHoi = await this.gemini.taoNoiDung({
        systemInstruction: { parts: [{ text: HUONG_DAN_HE_THONG }] },
        contents: cacNoiDung,
        tools: [{ functionDeclarations: KHAI_BAO_CONG_CU }],
        generationConfig: { temperature: 0.4, maxOutputTokens: SO_TOKEN_TRA_LOI_TOI_DA },
      })

      const noiDung = phanHoi.candidates?.[0]?.content
      if (!noiDung?.parts?.length) {
        return { noiDung: KHONG_TRA_LOI_DUOC }
      }

      const cacLenhTraCuu = noiDung.parts.filter((phan) => phan.functionCall)
      if (cacLenhTraCuu.length === 0) {
        const vanBan = noiDung.parts.filter((phan) => phan.text && !phan.thought).map((phan) => phan.text).join('').trim()
        return { noiDung: vanBan || KHONG_TRA_LOI_DUOC }
      }

      cacNoiDung.push(noiDung)
      const cacKetQua: PhanGemini[] = await Promise.all(
        cacLenhTraCuu.map(async (phan) => ({
          functionResponse: { name: phan.functionCall!.name, response: await this.congCu.thucThi(phan.functionCall!.name, phan.functionCall!.args) },
        })),
      )
      cacNoiDung.push({ role: 'user', parts: cacKetQua })
    }
    return { noiDung: QUA_NHIEU_BUOC }
  }

  private chuanBiLichSu(dto: TroChuyenDTO): NoiDungGemini[] {
    const cuoi = dto.cacLuot[dto.cacLuot.length - 1]
    if (cuoi.vaiTro !== 'nguoi_dung') {
      throw new BadRequestException('Câu cuối cùng phải là câu hỏi của người dùng')
    }
    if (cuoi.noiDung.length > DO_DAI_CAU_HOI_TOI_DA) {
      throw new BadRequestException(`Câu hỏi tối đa ${DO_DAI_CAU_HOI_TOI_DA} ký tự`)
    }

    const cacNoiDung: NoiDungGemini[] = []
    for (const luot of dto.cacLuot.slice(-SO_LUOT_TOI_DA_GUI_DI)) {
      const vaiTro = luot.vaiTro === 'nguoi_dung' ? 'user' : 'model'
      const truoc = cacNoiDung[cacNoiDung.length - 1]
      if (truoc && truoc.role === vaiTro) {
        truoc.parts[0].text += '\n' + luot.noiDung
      } else if (truoc || vaiTro === 'user') {
        cacNoiDung.push({ role: vaiTro, parts: [{ text: luot.noiDung }] })
      }
    }
    return cacNoiDung
  }
}
