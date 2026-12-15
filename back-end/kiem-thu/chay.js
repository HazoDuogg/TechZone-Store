// Bộ kiểm thử API cho TechZone. Chạy trong thư mục back-end: npm run build, rồi npm run kiem-thu.
// Tạo database tạm techzone_kiemthu, chạy xong thì xóa. Không đụng database thật.
const fs = require('fs')
const os = require('os')
const path = require('path')
const net = require('net')
const http = require('http')
const { spawn } = require('child_process')

const BE = path.resolve(process.argv[2] || path.join(__dirname, '..'))
const lay = (ten) => require(path.join(BE, 'node_modules', ten))
const mysql = lay('mysql2/promise')
const bcrypt = lay('bcrypt')

const env = Object.fromEntries(
  fs.readFileSync(path.join(BE, '.env'), 'utf8').split(/\r?\n/)
    .filter((d) => /^\s*[A-Z_]+=/.test(d))
    .map((d) => { const i = d.indexOf('='); return [d.slice(0, i).trim(), d.slice(i + 1).trim().replace(/^["']|["']$/g, '')] }),
)
const TEN_DB = 'techzone_kiemthu'
const CONG = 3999
const GOC = `http://127.0.0.1:${CONG}`
const MK = 'Kiemthu@123'
const THU_MUC_TAM = fs.mkdtempSync(path.join(os.tmpdir(), 'tz-kiemthu-'))
fs.mkdirSync(path.join(THU_MUC_TAM, 'uploads'))

// ---------- máy chủ email và Gemini giả ----------
const hopThu = []
const smtp = net.createServer((s) => {
  let dem = '', dangNhanThu = false, thu = ''
  s.write('220 gia\r\n')
  s.on('data', (d) => {
    dem += d.toString('utf8')
    let i
    while ((i = dem.indexOf('\r\n')) >= 0) {
      const dong = dem.slice(0, i); dem = dem.slice(i + 2)
      if (dangNhanThu) {
        if (dong === '.') { dangNhanThu = false; hopThu.push(thu); s.write('250 ok\r\n') } else thu += dong + '\n'
      } else if (/^EHLO|^HELO/i.test(dong)) s.write('250-gia\r\n250 AUTH PLAIN LOGIN\r\n')
      else if (/^AUTH/i.test(dong)) s.write('235 ok\r\n')
      else if (/^DATA/i.test(dong)) { dangNhanThu = true; thu = ''; s.write('354 go\r\n') }
      else if (/^QUIT/i.test(dong)) s.end('221 bye\r\n')
      else s.write('250 ok\r\n')
    }
  })
  s.on('error', () => {})
})
const maTrongThu = (thu) => {
  const i = thu.indexOf('\n\n')
  const dau = thu.slice(0, i)
  let than = thu.slice(i + 2)
  if (/base64/i.test(dau)) than = Buffer.from(than.replace(/\n/g, ''), 'base64').toString('utf8')
  else than = than.replace(/=\n/g, '')
  return /(?<!\d)\d{6}(?!\d)/.exec(than)?.[0]
}

let cheDoAI = 'cong_cu'
let soLanGoiAI = 0
const noiDungGuiAI = []
const gemini = http.createServer((req, res) => {
  let than = ''
  req.on('data', (d) => (than += d))
  req.on('end', () => {
    soLanGoiAI++
    noiDungGuiAI.push(than)
    if (cheDoAI === 'het_han_muc') { res.writeHead(429, { 'Content-Type': 'application/json' }); return res.end('{"error":{"message":"quota"}}') }
    const daCoKetQua = than.includes('functionResponse')
    const parts = daCoKetQua ? [{ text: 'Cửa hàng đang có các CPU phù hợp.' }] : [{ functionCall: { name: 'tim_san_pham', args: { tuKhoa: 'CPU' } } }]
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ candidates: [{ content: { role: 'model', parts } }] }))
  })
})

// Máy chủ VietMap giả: địa chỉ chứa KHONGCO thì không có trên bản đồ, chứa LOIDICHVU thì dịch vụ lỗi
const vietmap = http.createServer((req, res) => {
  const text = new URL(req.url, 'http://localhost').searchParams.get('text') ?? ''
  if (text.includes('LOIDICHVU')) { res.writeHead(500); return res.end() }
  const [chiTiet, phuongXa, tinhThanh] = text.split(', ')
  const ketQua = text.includes('KHONGCO') ? [] : [{ name: chiTiet, boundaries: [{ full_name: phuongXa }, { full_name: tinhThanh }] }]
  res.writeHead(200, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify(ketQua))
})

// ---------- tiện ích ----------
async function goi(method, url, { token, body, form, goc = GOC } = {}) {
  const headers = {}
  if (token) headers.Authorization = 'Bearer ' + token
  if (body) headers['Content-Type'] = 'application/json'
  const bat = process.hrtime.bigint()
  const res = await fetch(goc + url, { method, headers, body: form ?? (body ? JSON.stringify(body) : undefined) })
  const chu = await res.text()
  let d = null
  try { d = chu ? JSON.parse(chu) : null } catch { d = chu }
  const m = d?.message
  return { s: res.status, d, msg: Array.isArray(m) ? m.join('; ') : (m ?? ''), ms: Number(process.hrtime.bigint() - bat) / 1e6 }
}
const mota = (r) => `Trả ${r.s}${r.msg ? ' "' + r.msg.trim() + '"' : ''}`
const can = (dieuKien, thucTe) => { if (!dieuKien) throw new Error(thucTe) }
const mong = (r, s) => { can(r.s === s, mota(r)); return r }

const ketQua = []
let nhomHienTai
const nhom = (ma, ten) => (nhomHienTai = { ma, ten, dem: 0 })
async function kb(ten, mongDoi, fn) {
  const ma = nhomHienTai.ma + String(++nhomHienTai.dem).padStart(2, '0')
  let dat = true, thucTe
  try { thucTe = await fn() } catch (e) { dat = false; thucTe = e.message }
  ketQua.push({ ma, nhom: nhomHienTai.ten, ten, mongDoi, thucTe, dat })
  console.log(`${dat ? 'DAT ' : 'LOI '} ${ma} ${ten} -> ${thucTe}`)
}

function chayServer(cong, them) {
  const p = spawn(process.execPath, [path.join(BE, 'dist', 'main.js')], {
    cwd: THU_MUC_TAM,
    env: { ...process.env, ...env, DB_NAME: TEN_DB, PORT: String(cong), ...them },
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  p.log = ''
  p.stdout.on('data', (d) => (p.log += d))
  p.stderr.on('data', (d) => (p.log += d))
  return p
}
async function choServer(goc, p) {
  for (let i = 0; i < 100; i++) {
    try { await fetch(goc + '/danh-muc'); return } catch { await new Promise((r) => setTimeout(r, 200)) }
  }
  throw new Error('Server không khởi động:\n' + p.log)
}
const ngay = (lech) => { const d = new Date(); d.setDate(d.getDate() + lech); return d.toLocaleDateString('en-CA') }

async function main() {
  // ---------- dựng database tạm ----------
  const ketNoi = await mysql.createConnection({ host: env.DB_HOST, port: Number(env.DB_PORT), user: env.DB_USER, password: env.DB_PASSWORD, multipleStatements: true })
  await ketNoi.query(`DROP DATABASE IF EXISTS ${TEN_DB}`)
  for (const tep of ['schema.sql', 'seed.sql', 'seed-san-pham.sql']) {
    const sql = fs.readFileSync(path.join(BE, 'database', tep), 'utf8')
      .replace(/CREATE DATABASE IF NOT EXISTS techzone\b/g, 'CREATE DATABASE IF NOT EXISTS ' + TEN_DB)
      .replace(/USE techzone\s*;/g, `USE ${TEN_DB};`)
    await ketNoi.query(sql)
  }
  await ketNoi.query(`USE ${TEN_DB}`)
  const sql = async (cau, ts) => (await ketNoi.query(cau, ts))[0]
  await sql("UPDATE tai_khoan SET mat_khau = ? WHERE vai_tro = 'admin'", [await bcrypt.hash(MK, 10)])
  const [duLieuMau] = await sql(`SELECT (SELECT COUNT(*) FROM danh_muc) dm, (SELECT COUNT(*) FROM san_pham) sp, (SELECT COUNT(*) FROM chi_tiet_san_pham) serial, (SELECT COUNT(*) FROM nha_san_xuat) nsx`)

  await new Promise((r) => smtp.listen(0, '127.0.0.1', r))
  await new Promise((r) => gemini.listen(0, '127.0.0.1', r))
  await new Promise((r) => vietmap.listen(0, '127.0.0.1', r))
  const server = chayServer(CONG, {
    MAIL_HOST: '127.0.0.1', MAIL_PORT: String(smtp.address().port), MAIL_USER: 'kiemthu', MAIL_PASSWORD: 'kiemthu', MAIL_FROM: 'kiemthu@techzone.test',
    GEMINI_BASE_URL: `http://127.0.0.1:${gemini.address().port}`, GEMINI_API_KEY: 'khoa-gia', GEMINI_MODEL: 'mau-gia',
    VIETMAP_BASE_URL: `http://127.0.0.1:${vietmap.address().port}`, VIETMAP_API_KEY: 'khoa-gia',
  })

  try {
    await choServer(GOC, server)
    const dangNhap = async (email, password = MK) => mong(await goi('POST', '/auth/dang-nhap', { body: { email, password } }), 200).d.accessToken

    // ---------- dữ liệu chung ----------
    const admin = await dangNhap((await sql("SELECT email FROM tai_khoan WHERE vai_tro='admin'"))[0].email)
    const nv = {}, idNv = {}
    for (const [viTri, sdt] of [['ban_hang', '0901000001'], ['ky_thuat', '0901000002'], ['kho', '0901000003']]) {
      const email = viTri.replace('_', '') + '@techzone.test'
      const r = mong(await goi('POST', '/nhan-vien', { token: admin, body: { email, password: MK, hoTen: 'Nhân viên ' + viTri, soDienThoai: sdt, viTri } }), 201)
      idNv[viTri] = r.d.id
      nv[viTri] = await dangNhap(email)
    }
    const dangKy = async (email, soDienThoai) => mong(await goi('POST', '/auth/dang-ky', { body: { email, password: MK, hoTen: 'Khách thử', soDienThoai } }), 201)
    await dangKy('khach1@techzone.test', '0911000001')
    await dangKy('khach2@techzone.test', '0911000002')
    const k1 = await dangNhap('khach1@techzone.test')
    const k2 = await dangNhap('khach2@techzone.test')

    const dsTinh = (await goi('GET', '/tra-cuu-dia-chi/tinh-thanh')).d
    const tinhThanh = typeof dsTinh[0] === 'string' ? dsTinh[0] : dsTinh[0].ten
    const dsXa = (await goi('GET', '/tra-cuu-dia-chi/phuong-xa?tinhThanh=' + encodeURIComponent(tinhThanh))).d
    const phuongXa = typeof dsXa[0] === 'string' ? dsXa[0] : dsXa[0].ten
    const diaChi = { tinhThanh, phuongXa, diaChiChiTiet: '12 đường Lê Lợi' }

    const sp = (await goi('GET', '/san-pham?soLuong=50&conHang=true')).d.duLieu
    const spNhieu = sp.filter((s) => s.tonKho >= 8)
    can(spNhieu.length >= 8, 'Dữ liệu mẫu không đủ sản phẩm tồn kho')
    const tonKho = async (id) => Number((await sql("SELECT COUNT(*) n FROM chi_tiet_san_pham WHERE id_san_pham=? AND trang_thai='trong_kho'", [id]))[0].n)
    const datHang = (idSanPham, soLuong = 1, { token, soDienThoai = '0912345678', maGiamGia } = {}) =>
      goi('POST', '/don-hang', { token, body: { cacDong: [{ idSanPham, soLuong }], tenNguoiNhan: 'Người nhận thử', soDienThoai, maGiamGia, ...diaChi } })
    const doiTrangThai = (ma, trangThai, token = nv.ban_hang) => goi('PATCH', `/don-hang/quan-ly/${ma}/trang-thai`, { token, body: { trangThai } })
    const donHoanTat = async (idSanPham, tuyChon) => {
      const ma = mong(await datHang(idSanPham, 1, tuyChon), 201).d.ma
      for (const tt of ['da_xac_nhan', 'dang_giao', 'hoan_tat']) mong(await doiTrangThai(ma, tt), 200)
      const chiTiet = mong(await goi('GET', '/don-hang/quan-ly/' + ma, { token: nv.ban_hang }), 200).d
      return { ma, serial: chiTiet.cacDong[0].cacSerial[0] }
    }
    const taoMa = (body) => goi('POST', '/ma-giam-gia', { token: admin, body: { loai: 'phan_tram', giaTri: 10, donToiThieu: 0, ngayHetHan: ngay(30), ...body } })

    // ========== PHÂN QUYỀN VÀ ĐĂNG NHẬP ==========
    nhom('PQ', 'Phân quyền và đăng nhập')
    await kb('Đăng nhập sai mật khẩu', 'Bị từ chối (401)', async () => mota(mong(await goi('POST', '/auth/dang-nhap', { body: { email: 'khach1@techzone.test', password: 'sai-mat-khau' } }), 401)))
    await kb('Gọi API cần quyền khi chưa đăng nhập', 'Bị từ chối (401)', async () => mota(mong(await goi('GET', '/nhan-vien'), 401)))
    await kb('Gửi token giả', 'Bị từ chối (401)', async () => mota(mong(await goi('GET', '/auth/toi', { token: 'token-gia' }), 401)))
    await kb('Khách hàng gọi API quản trị', 'Bị từ chối (403)', async () => mota(mong(await goi('GET', '/bao-cao/tong-quan', { token: k1 }), 403)))
    await kb('Nhân viên kho gọi API quản lý sản phẩm của quản trị', 'Bị từ chối (403)', async () => mota(mong(await goi('GET', '/san-pham/quan-tri', { token: nv.kho }), 403)))
    await kb('Nhân viên mỗi vị trí gọi chức năng của vị trí khác', 'Cả ba bị từ chối (403)', async () => {
      const rs = [await goi('GET', '/phieu-kho', { token: nv.ban_hang }), await goi('GET', '/don-hang/quan-ly', { token: nv.ky_thuat }), await goi('GET', '/bao-hanh', { token: nv.kho })]
      can(rs.every((r) => r.s === 403), rs.map((r) => r.s).join(', '))
      return 'Cả ba trả 403'
    })
    await kb('Cấp thêm quyền bán hàng cho nhân viên kho rồi thu hồi', 'Được dùng ngay sau khi cấp, mất ngay sau khi thu hồi, không cần đăng nhập lại', async () => {
      mong(await goi('PATCH', `/nhan-vien/${idNv.kho}/quyen`, { token: admin, body: { quyenThem: ['ban_hang'] } }), 200)
      const a = await goi('GET', '/don-hang/quan-ly', { token: nv.kho })
      mong(await goi('PATCH', `/nhan-vien/${idNv.kho}/quyen`, { token: admin, body: { quyenThem: [] } }), 200)
      const b = await goi('GET', '/don-hang/quan-ly', { token: nv.kho })
      can(a.s === 200 && b.s === 403, `${a.s}, ${b.s}`)
      return 'Sau khi cấp trả 200, sau khi thu hồi trả 403'
    })
    await kb('Cho nhân viên nghỉ việc khi người đó đang đăng nhập', 'Phiên cũ mất quyền ngay, không đăng nhập lại được', async () => {
      const email = 'nghi@techzone.test'
      const id = mong(await goi('POST', '/nhan-vien', { token: admin, body: { email, password: MK, hoTen: 'Sắp nghỉ', soDienThoai: '0901000009', viTri: 'ban_hang' } }), 201).d.id
      const token = await dangNhap(email)
      mong(await goi('PATCH', '/nhan-vien/' + id, { token: admin, body: { trangThai: 'nghi_viec' } }), 200)
      const a = await goi('GET', '/don-hang/quan-ly', { token })
      const b = await goi('POST', '/auth/dang-nhap', { body: { email, password: MK } })
      can(a.s === 401 && b.s === 401, `${a.s}, ${b.s}`)
      return `${mota(a)} cho cả phiên cũ và lần đăng nhập mới`
    })

    // ========== TÀI KHOẢN KHÁCH HÀNG ==========
    nhom('TK', 'Tài khoản khách hàng')
    await kb('Đăng ký bằng email đã có', 'Bị từ chối (409)', async () => mota(mong(await goi('POST', '/auth/dang-ky', { body: { email: 'khach1@techzone.test', password: MK, hoTen: 'Trùng', soDienThoai: '0911000009' } }), 409)))
    await kb('Đăng ký với số điện thoại sai và mật khẩu ngắn', 'Bị từ chối (400)', async () => mota(mong(await goi('POST', '/auth/dang-ky', { body: { email: 'a@techzone.test', password: '123', hoTen: 'A', soDienThoai: '12345' } }), 400)))
    await kb('Mật khẩu lưu trong cơ sở dữ liệu', 'Lưu dạng băm, không lưu chữ thường', async () => {
      const [d] = await sql("SELECT mat_khau FROM tai_khoan WHERE email='khach1@techzone.test'")
      can(d.mat_khau !== MK && d.mat_khau.startsWith('$2'), 'Không phải chuỗi băm')
      return 'Là chuỗi băm bcrypt'
    })
    await kb('Đổi mật khẩu nhưng nhập sai mật khẩu hiện tại', 'Bị từ chối (400)', async () => mota(mong(await goi('POST', '/tai-khoan/doi-mat-khau', { token: k2, body: { matKhauHienTai: 'sai', matKhauMoi: 'MatKhauMoi1' } }), 400)))
    await kb('Quên mật khẩu với email không tồn tại', 'Trả lời giống email có thật, không gửi thư', async () => {
      const truoc = hopThu.length
      const r = mong(await goi('POST', '/auth/quen-mat-khau', { body: { email: 'khongco@techzone.test' } }), 204)
      can(hopThu.length === truoc, 'Có thư được gửi')
      return `Trả ${r.s}, không gửi thư`
    })
    await kb('Đặt lại mật khẩu bằng mã gửi qua email', 'Đặt lại được một lần, đăng nhập được bằng mật khẩu mới, mã không dùng lại được', async () => {
      mong(await goi('POST', '/auth/quen-mat-khau', { body: { email: 'khach2@techzone.test' } }), 204)
      const ma = maTrongThu(hopThu.at(-1) ?? '')
      can(ma, 'Không nhận được mã')
      const body = { email: 'khach2@techzone.test', ma, matKhauMoi: 'MatKhauMoi1' }
      mong(await goi('POST', '/auth/dat-lai-mat-khau', { body }), 204)
      await dangNhap(body.email, body.matKhauMoi)
      const lai = mong(await goi('POST', '/auth/dat-lai-mat-khau', { body }), 400)
      return `Đặt lại thành công; dùng lại mã: ${mota(lai)}`
    })
    await kb('Nhập sai mã đặt lại 5 lần rồi nhập đúng', 'Mã bị vô hiệu', async () => {
      await sql('DELETE FROM ma_dat_lai_mat_khau')
      mong(await goi('POST', '/auth/quen-mat-khau', { body: { email: 'khach2@techzone.test' } }), 204)
      const ma = maTrongThu(hopThu.at(-1))
      const sai = ma === '000000' ? '111111' : '000000'
      for (let i = 0; i < 5; i++) mong(await goi('POST', '/auth/dat-lai-mat-khau', { body: { email: 'khach2@techzone.test', ma: sai, matKhauMoi: 'MatKhauMoi2' } }), 400)
      return 'Nhập đúng sau 5 lần sai: ' + mota(mong(await goi('POST', '/auth/dat-lai-mat-khau', { body: { email: 'khach2@techzone.test', ma, matKhauMoi: 'MatKhauMoi2' } }), 400))
    })
    await kb('Thêm địa chỉ giao hàng thứ 11', 'Chỉ lưu tối đa 10 địa chỉ, luôn có đúng một địa chỉ mặc định', async () => {
      const them = () => goi('POST', '/khach-hang/toi/dia-chi', { token: k1, body: { tenNguoiNhan: 'A', soDienThoai: '0911000001', ...diaChi } })
      for (let i = 0; i < 10; i++) mong(await them(), 201)
      const r = mong(await them(), 400)
      const ds = (await goi('GET', '/khach-hang/toi/dia-chi', { token: k1 })).d
      can(ds.length === 10 && ds.filter((d) => d.macDinh).length === 1, `${ds.length} địa chỉ`)
      return mota(r)
    })

    // ========== TÌM KIẾM SẢN PHẨM ==========
    nhom('SP', 'Xem, tìm kiếm và lọc sản phẩm')
    await kb('Tìm theo từ khóa "RAM"', 'Chỉ ra sản phẩm khớp tên, hãng hoặc danh mục', async () => {
      const d = mong(await goi('GET', '/san-pham?query=RAM&soLuong=50'), 200).d
      can(d.tong > 0 && d.duLieu.every((s) => /ram/i.test(s.ten + ' ' + s.thuongHieu + ' ' + s.danhMuc.ten)), 'Có kết quả không khớp')
      return `${d.tong} sản phẩm, tất cả đều khớp`
    })
    await kb('Lọc theo danh mục, hãng và khoảng giá cùng lúc', 'Chỉ còn sản phẩm thỏa cả ba điều kiện', async () => {
      const m = sp[0]
      const d = mong(await goi('GET', `/san-pham?danhMuc=${m.danhMuc.id}&thuongHieu=${encodeURIComponent(m.thuongHieu)}&giaTu=1&giaDen=${m.gia}&soLuong=50`), 200).d
      can(d.tong > 0 && d.duLieu.every((s) => s.danhMuc.id === m.danhMuc.id && s.thuongHieu === m.thuongHieu && s.gia <= m.gia), 'Có sản phẩm ngoài điều kiện')
      return `${d.tong} sản phẩm đều thỏa điều kiện`
    })
    await kb('Sắp xếp theo giá tăng dần', 'Giá không giảm dần trong danh sách', async () => {
      const g = mong(await goi('GET', '/san-pham?sapXep=gia-tang&soLuong=50'), 200).d.duLieu.map((s) => s.gia)
      can(g.every((x, i) => i === 0 || x >= g[i - 1]), 'Sai thứ tự')
      return `${g.length} sản phẩm đúng thứ tự`
    })
    await kb('Gõ từ khóa để xem gợi ý', 'Từ 2 ký tự trở lên gợi ý tối đa 6 sản phẩm kèm giá; 1 ký tự chưa gợi ý', async () => {
      const mot = mong(await goi('GET', '/san-pham/goi-y?query=r'), 200).d
      const d = mong(await goi('GET', '/san-pham/goi-y?query=ra'), 200).d
      can(mot.length === 0 && d.length > 0 && d.length <= 6 && d.every((s) => s.gia > 0), `${mot.length} và ${d.length} gợi ý`)
      return `Gõ "ra": ${d.length} gợi ý kèm giá; gõ "r": chưa gợi ý`
    })
    await kb('Mở sản phẩm không tồn tại', 'Báo không tìm thấy (404)', async () => mota(mong(await goi('GET', '/san-pham/999999'), 404)))

    // ========== ĐẶT HÀNG ==========
    nhom('DH', 'Đặt hàng, mã giảm giá, tra cứu và hủy đơn')
    mong(await taoMa({ ma: 'GIAM10', donToiThieu: 1000 }), 201)
    mong(await taoMa({ ma: 'DONLON', donToiThieu: 2000000000 }), 201)
    mong(await taoMa({ ma: 'HETHAN' }), 201)
    await sql("UPDATE ma_giam_gia SET ngay_het_han = ? WHERE ma='HETHAN'", [ngay(-1)])
    let donVangLai, donKhach
    const conDatDuoc = async (id) => (await goi('GET', '/san-pham/' + id)).d.tonKho
    await kb('Khách vãng lai đặt hàng thanh toán khi nhận', 'Tạo đơn "Chờ xác nhận" với mã ngẫu nhiên dạng TZ + 8 ký tự; chưa gán serial, nhưng số còn đặt được giảm theo đơn', async () => {
      const truoc = await tonKho(spNhieu[0].id), datDuocTruoc = await conDatDuoc(spNhieu[0].id)
      const r = mong(await datHang(spNhieu[0].id, 2), 201)
      donVangLai = r.d.ma
      can(/^TZ[0-9A-F]{8}$/.test(r.d.ma) && r.d.trangThai === 'cho_xac_nhan' && (await tonKho(spNhieu[0].id)) === truoc && (await conDatDuoc(spNhieu[0].id)) === datDuocTruoc - 2, JSON.stringify(r.d))
      return `Đơn ${r.d.ma}, serial chưa gán, số còn đặt được giảm 2`
    })
    await kb('Đặt số lượng lớn hơn tồn kho', 'Bị từ chối (409), không tạo đơn', async () => mota(mong(await datHang(spNhieu[0].id, 100), 409)))
    await kb('Đặt hàng với phường/xã không thuộc tỉnh và địa chỉ thiếu số nhà', 'Bị từ chối (400)', async () => mota(mong(await goi('POST', '/don-hang', { body: { cacDong: [{ idSanPham: spNhieu[0].id, soLuong: 1 }], tenNguoiNhan: 'A', soDienThoai: '0912345678', tinhThanh, phuongXa: 'Không có', diaChiChiTiet: 'abc' } }), 400)))
    await kb('Gửi kèm giá giả khi đặt hàng', 'Hệ thống lấy giá trong cơ sở dữ liệu, bỏ qua giá gửi lên', async () => {
      const r = mong(await goi('POST', '/don-hang', { body: { cacDong: [{ idSanPham: spNhieu[1].id, soLuong: 1, donGia: 1 }], tongTien: 1, tenNguoiNhan: 'A', soDienThoai: '0912345678', ...diaChi } }), 201)
      can(r.d.tamTinh === spNhieu[1].gia, `Tạm tính ${r.d.tamTinh}`)
      return 'Tạm tính đúng bằng giá trong cơ sở dữ liệu'
    })
    await kb('Áp mã giảm 10% còn hạn', 'Giảm đúng 10% tạm tính', async () => {
      const r = mong(await goi('POST', '/don-hang/tam-tinh', { body: { cacDong: [{ idSanPham: spNhieu[0].id, soLuong: 1 }], maGiamGia: 'GIAM10' } }), 200)
      can(r.d.tienGiam === Math.floor(r.d.tamTinh * 0.1), JSON.stringify(r.d))
      return `Tạm tính ${r.d.tamTinh.toLocaleString('vi-VN')}đ, giảm ${r.d.tienGiam.toLocaleString('vi-VN')}đ`
    })
    await kb('Đặt hàng với mã đã hết hạn', 'Bị từ chối (400)', async () => mota(mong(await datHang(spNhieu[0].id, 1, { maGiamGia: 'HETHAN' }), 400)))
    await kb('Đặt hàng với mã chưa đạt đơn tối thiểu', 'Bị từ chối (400)', async () => mota(mong(await datHang(spNhieu[0].id, 1, { maGiamGia: 'DONLON' }), 400)))
    await kb('Phí vận chuyển theo giá trị đơn', 'Đơn từ 5.000.000đ miễn phí, nhỏ hơn thu 30.000đ', async () => {
      const re = sp.find((s) => s.gia < 5000000), dat = sp.find((s) => s.gia >= 5000000)
      const a = (await goi('POST', '/don-hang/tam-tinh', { body: { cacDong: [{ idSanPham: re.id, soLuong: 1 }] } })).d
      const b = (await goi('POST', '/don-hang/tam-tinh', { body: { cacDong: [{ idSanPham: dat.id, soLuong: 1 }] } })).d
      can(a.phiVanChuyen === 30000 && b.phiVanChuyen === 0, `${a.phiVanChuyen}, ${b.phiVanChuyen}`)
      return 'Đơn nhỏ thu 30.000đ, đơn lớn miễn phí'
    })
    await kb('Quên mã đơn, tra cứu bằng số điện thoại', 'Hiện tất cả đơn đặt bằng số đó', async () => {
      const r = mong(await goi('POST', '/don-hang/tra-cuu/so-dien-thoai', { body: { soDienThoai: '0912345678' } }), 200)
      const [{ n }] = await sql("SELECT COUNT(*) n FROM don_hang WHERE so_dien_thoai = '0912345678'")
      can(r.d.length === Number(n) && r.d.some((d) => d.ma === donVangLai), `${r.d.length}/${n}`)
      return `Trả đủ ${r.d.length} đơn của số điện thoại`
    })
    await kb('Tra cứu bằng số điện thoại chưa từng đặt hàng', 'Báo không tìm thấy (404)', async () => mota(mong(await goi('POST', '/don-hang/tra-cuu/so-dien-thoai', { body: { soDienThoai: '0999999999' } }), 404)))
    await kb('Tra cứu đơn bằng mã đơn', 'Xem được chi tiết đơn', async () => {
      const r = mong(await goi('POST', '/don-hang/tra-cuu', { body: { ma: donVangLai } }), 200)
      return `Trả đơn ${r.d.ma}, trạng thái ${r.d.trangThai === 'cho_xac_nhan' ? 'Chờ xác nhận' : r.d.trangThai}`
    })
    await kb('Khách đăng nhập đặt hàng rồi xem lịch sử', 'Đơn xuất hiện trong lịch sử của đúng khách', async () => {
      donKhach = mong(await datHang(spNhieu[0].id, 1, { token: k1 }), 201).d.ma
      const a = (await goi('GET', '/don-hang/cua-toi', { token: k1 })).d.duLieu
      const b = (await goi('GET', '/don-hang/cua-toi', { token: k2 }) ).d?.duLieu
      can(a.some((d) => d.ma === donKhach), 'Không thấy đơn')
      return 'Chủ đơn thấy đơn' + (b && !b.some((d) => d.ma === donKhach) ? ', khách khác không thấy' : '')
    })
    await kb('Khách xem đơn của người khác', 'Báo không tìm thấy (404)', async () => mota(mong(await goi('GET', '/don-hang/cua-toi/' + donKhach, { token: await dangNhap('khach2@techzone.test', 'MatKhauMoi1') }), 404)))
    await kb('Khách vãng lai tra cứu rồi hủy đơn trong 1 giờ', 'Đơn chuyển "Đã hủy", thanh toán thất bại', async () => {
      const r = mong(await goi('POST', `/don-hang/${donVangLai}/huy`), 200)
      can(r.d.trangThai === 'da_huy' && r.d.thanhToan.trangThai === 'that_bai', r.d.trangThai)
      return 'Đơn "Đã hủy", thanh toán thất bại'
    })
    await kb('Khách hủy đơn đã đặt quá 1 giờ', 'Bị từ chối (409)', async () => {
      await sql('UPDATE don_hang SET ngay_dat = NOW() - INTERVAL 2 HOUR WHERE ma=?', [donKhach])
      return mota(mong(await goi('POST', `/don-hang/${donKhach}/huy`, { token: k1, body: {} }), 409))
    })

    await kb('Hủy đơn của tài khoản khi chưa đăng nhập', 'Không hiện nút hủy và bị từ chối (404)', async () => {
      const ma = mong(await datHang(spNhieu[1].id, 1, { token: k1 }), 201).d.ma
      const xem = mong(await goi('POST', '/don-hang/tra-cuu', { body: { ma } }), 200).d
      can(!xem.choPhepHuy && xem.canDangNhapDeHuy, JSON.stringify([xem.choPhepHuy, xem.canDangNhapDeHuy]))
      return mota(mong(await goi('POST', `/don-hang/${ma}/huy`), 404))
    })
    await kb('Tra cứu sai liên tiếp 11 lần', 'Từ lần thứ 11 bị chặn (429)', async () => {
      const ma = []
      for (let i = 0; i < 11; i++) {
        const r = await fetch(`http://[::1]:${CONG}/don-hang/tra-cuu`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ma: 'TZ00000000' }) })
        ma.push(r.status)
      }
      can(ma.slice(0, 10).every((m) => m === 404) && ma[10] === 429, ma.join())
      return '10 lần đầu báo không tìm thấy, lần thứ 11 bị chặn (429)'
    })

    // ========== XỬ LÝ ĐƠN ==========
    await kb('Đặt hàng với địa chỉ không có trên bản đồ', 'Bị từ chối (400), không tạo đơn', async () => {
      const truoc = Number((await sql('SELECT COUNT(*) n FROM don_hang'))[0].n)
      const r = mong(await goi('POST', '/don-hang', { body: { cacDong: [{ idSanPham: spNhieu[0].id, soLuong: 1 }], tenNguoiNhan: 'A', soDienThoai: '0912345678', ...diaChi, diaChiChiTiet: '99 KHONGCO' } }), 400)
      can(Number((await sql('SELECT COUNT(*) n FROM don_hang'))[0].n) === truoc, 'Vẫn tạo đơn')
      return mota(r)
    })
    await kb('Đặt hàng khi dịch vụ bản đồ lỗi', 'Vẫn tạo được đơn (201), không chặn khách', async () => {
      const r = mong(await goi('POST', '/don-hang', { body: { cacDong: [{ idSanPham: spNhieu[0].id, soLuong: 1 }], tenNguoiNhan: 'A', soDienThoai: '0912345678', ...diaChi, diaChiChiTiet: '99 LOIDICHVU' } }), 201)
      return 'Tạo đơn ' + r.d.ma
    })

    nhom('XL', 'Nhân viên bán hàng xử lý đơn')
    let donXl, serialDon
    await kb('Xác nhận đơn', 'Gán serial nhập sớm nhất, tồn kho giảm đúng số lượng', async () => {
      const p = spNhieu[2]
      donXl = mong(await datHang(p.id, 2), 201).d.ma
      const sapGan = (await sql("SELECT so_serial FROM chi_tiet_san_pham WHERE id_san_pham=? AND trang_thai='trong_kho' ORDER BY ngay_nhap, id LIMIT 2", [p.id])).map((d) => d.so_serial)
      const truoc = await tonKho(p.id)
      const r = mong(await doiTrangThai(donXl, 'da_xac_nhan'), 200)
      serialDon = r.d.cacDong[0].cacSerial
      can(JSON.stringify(serialDon) === JSON.stringify(sapGan) && (await tonKho(p.id)) === truoc - 2, serialDon.join(', '))
      return `Gán ${serialDon.join(', ')}, tồn kho giảm 2`
    })
    await kb('Chuyển thẳng từ "Đã xác nhận" sang "Hoàn tất"', 'Bị từ chối (409)', async () => mota(mong(await doiTrangThai(donXl, 'hoan_tat'), 409)))
    await kb('Đổi serial của đơn và đánh dấu serial cũ bị lỗi', 'Đơn nhận serial mới, serial cũ thành "Lỗi"', async () => {
      const [moi] = await sql("SELECT so_serial FROM chi_tiet_san_pham WHERE id_san_pham=? AND trang_thai='trong_kho' LIMIT 1", [spNhieu[2].id])
      const r = mong(await goi('PATCH', `/don-hang/quan-ly/${donXl}/serial`, { token: nv.ban_hang, body: { soSerialCu: serialDon[0], soSerialMoi: moi.so_serial, danhDauLoi: true } }), 200)
      const [cu] = await sql('SELECT trang_thai FROM chi_tiet_san_pham WHERE so_serial=?', [serialDon[0]])
      can(r.d.cacDong[0].cacSerial.includes(moi.so_serial) && cu.trang_thai === 'loi', cu.trang_thai)
      return `Đơn nhận ${moi.so_serial}, ${serialDon[0]} thành "Lỗi"`
    })
    await kb('Giao hàng rồi hoàn tất đơn', 'Ghi ngày hoàn tất, thanh toán thành công', async () => {
      mong(await doiTrangThai(donXl, 'dang_giao'), 200)
      const r = mong(await doiTrangThai(donXl, 'hoan_tat'), 200)
      can(r.d.ngayHoanTat && r.d.thanhToan.trangThai === 'thanh_cong', r.d.thanhToan.trangThai)
      return 'Có ngày hoàn tất, thanh toán thành công'
    })
    await kb('Hủy đơn đã hoàn tất', 'Bị từ chối (409)', async () => mota(mong(await doiTrangThai(donXl, 'da_huy'), 409)))
    await kb('Nhân viên hủy đơn đang giao', 'Serial trả về kho', async () => {
      const p = spNhieu[3], truoc = await tonKho(p.id)
      const ma = mong(await datHang(p.id, 1), 201).d.ma
      mong(await doiTrangThai(ma, 'da_xac_nhan'), 200)
      mong(await doiTrangThai(ma, 'dang_giao'), 200)
      mong(await doiTrangThai(ma, 'da_huy'), 200)
      can((await tonKho(p.id)) === truoc, 'Tồn kho không khôi phục')
      return 'Tồn kho trở về như trước khi xác nhận'
    })
    const suaGiaoHang = (ma, them = {}) => goi('PATCH', `/don-hang/quan-ly/${ma}/giao-hang`, { token: nv.ban_hang, body: { tenNguoiNhan: 'Người nhận mới', soDienThoai: '0987654321', ...diaChi, diaChiChiTiet: '25 Trần Phú', ...them } })
    let donSua
    await kb('Sửa thông tin giao hàng của đơn đã xác nhận', 'Lưu tên, số điện thoại, địa chỉ mới; tổng tiền không đổi', async () => {
      donSua = mong(await datHang(spNhieu[3].id, 1), 201).d.ma
      const truoc = mong(await doiTrangThai(donSua, 'da_xac_nhan'), 200).d
      const r = mong(await suaGiaoHang(donSua), 200)
      can(r.d.tenNguoiNhan === 'Người nhận mới' && r.d.soDienThoai === '0987654321' && r.d.diaChi.startsWith('25 Trần Phú, ') && r.d.tongTien === truoc.tongTien, r.d.diaChi)
      return 'Đơn nhận thông tin mới, tổng tiền giữ nguyên'
    })
    await kb('Sửa sang địa chỉ không có trên bản đồ', 'Bị từ chối (400), giữ địa chỉ cũ', async () => {
      const r = mong(await suaGiaoHang(donSua, { diaChiChiTiet: '99 KHONGCO' }), 400)
      const [d] = await sql('SELECT dia_chi FROM don_hang WHERE ma=?', [donSua])
      can(d.dia_chi.startsWith('25 Trần Phú, '), d.dia_chi)
      return mota(r)
    })
    await kb('Sửa thông tin giao hàng khi đơn đang giao', 'Bị từ chối (409)', async () => {
      mong(await doiTrangThai(donSua, 'dang_giao'), 200)
      return mota(mong(await suaGiaoHang(donSua), 409))
    })

    // ========== KHO ==========
    nhom('KH', 'Nhập kho, xuất kho, kiểm kê')
    const spKho = spNhieu[4]
    const nhapKho = (cacDong, them = {}) => goi('POST', '/phieu-kho/nhap', { token: nv.kho, body: { cacDong, ...them } })
    const xuatKho = (cacDong, lyDo = 'hang_hong') => goi('POST', '/phieu-kho/xuat', { token: nv.kho, body: { lyDo, cacDong } })
    let serialNhap
    await kb('Nhập kho 3 sản phẩm có sẵn', 'Tự sinh 3 serial, tồn kho tăng 3', async () => {
      const truoc = await tonKho(spKho.id)
      const r = mong(await nhapKho([{ idSanPham: spKho.id, soLuong: 3 }]), 201)
      serialNhap = r.d.cacDong[0].cacSerial
      can(serialNhap.length === 3 && (await tonKho(spKho.id)) === truoc + 3, serialNhap.join(', '))
      return `Phiếu ${r.d.ma}, serial ${serialNhap[0]} đến ${serialNhap[2]}`
    })
    await kb('Nhập kho với serial đã tồn tại', 'Bị từ chối (409), không lưu phiếu', async () => {
      const [{ n }] = await sql('SELECT COUNT(*) n FROM phieu_nhap_xuat')
      const r = mong(await nhapKho([{ idSanPham: spKho.id, soLuong: 1, cacSerial: [serialNhap[0]] }]), 409)
      const [sau] = await sql('SELECT COUNT(*) n FROM phieu_nhap_xuat')
      can(Number(sau.n) === Number(n), 'Phiếu vẫn được lưu')
      return mota(r)
    })
    await kb('Số serial nhập tay không đủ số lượng', 'Bị từ chối (400)', async () => mota(mong(await nhapKho([{ idSanPham: spKho.id, soLuong: 3, cacSerial: [serialNhap[0]] }]), 400)))
    let spMoi
    await kb('Nhập một sản phẩm mới chưa có trong hệ thống', 'Sản phẩm ở trạng thái "Chờ bổ sung", khách chưa nhìn thấy', async () => {
      const idDanhMuc = spKho.danhMuc.id
      spMoi = mong(await nhapKho([{ sanPhamMoi: { ten: 'Sản phẩm kiểm thử mới', idDanhMuc }, soLuong: 2 }]), 201).d.cacDong[0].idSanPham
      const r = await goi('GET', '/san-pham/' + spMoi)
      const qt = (await goi('GET', '/san-pham/quan-tri/' + spMoi, { token: admin })).d
      can(r.s === 404 && qt.trangThai === 'cho_bo_sung', `${r.s}, ${qt.trangThai}`)
      return 'Trạng thái "Chờ bổ sung", trang khách trả 404'
    })
    await kb('Xuất kho 1 serial vì hàng hỏng', 'Serial thành "Lỗi", tồn kho giảm 1', async () => {
      const truoc = await tonKho(spKho.id)
      const r = mong(await xuatKho([{ idSanPham: spKho.id, soLuong: 1, cacSerial: [serialNhap[1]] }]), 201)
      const [d] = await sql('SELECT trang_thai FROM chi_tiet_san_pham WHERE so_serial=?', [serialNhap[1]])
      can(d.trang_thai === 'loi' && (await tonKho(spKho.id)) === truoc - 1, d.trang_thai)
      return `Phiếu ${r.d.ma}, ${serialNhap[1]} thành "Lỗi"`
    })
    await kb('Xuất lại serial đã rời kho', 'Bị từ chối (409)', async () => mota(mong(await xuatKho([{ idSanPham: spKho.id, soLuong: 1, cacSerial: [serialNhap[1]] }]), 409)))
    await kb('Xuất nhiều hơn số tồn', 'Bị từ chối (409)', async () => mota(mong(await xuatKho([{ idSanPham: spKho.id, soLuong: 500 }]), 409)))
    await kb('Lập biên bản kiểm kê thiếu 2 sản phẩm', 'Ghi chênh lệch -2, không tự sửa tồn kho', async () => {
      const truoc = await tonKho(spKho.id)
      const r = mong(await goi('POST', '/phieu-kho/kiem-ke', { token: nv.kho, body: { cacDong: [{ idSanPham: spKho.id, tonThucTe: truoc - 2 }] } }), 201)
      can(r.d.tongChenhLech === -2 && (await tonKho(spKho.id)) === truoc, String(r.d.tongChenhLech))
      return `Biên bản ${r.d.ma}, chênh lệch -2, tồn kho giữ nguyên`
    })
    await kb('Kiểm kê với số đếm âm', 'Bị từ chối (400)', async () => mota(mong(await goi('POST', '/phieu-kho/kiem-ke', { token: nv.kho, body: { cacDong: [{ idSanPham: spKho.id, tonThucTe: -1 }] } }), 400)))

    await kb('Quản trị viên lập phiếu nhập, phiếu xuất và biên bản kiểm kê', 'Lập được cả ba, người lập ghi là quản trị viên', async () => {
      const truoc = await tonKho(spKho.id)
      const nhap = mong(await goi('POST', '/phieu-kho/nhap', { token: admin, body: { cacDong: [{ idSanPham: spKho.id, soLuong: 1 }] } }), 201)
      const xuat = mong(await goi('POST', '/phieu-kho/xuat', { token: admin, body: { lyDo: 'hang_hong', cacDong: [{ idSanPham: spKho.id, soLuong: 1 }] } }), 201)
      const kk = mong(await goi('POST', '/phieu-kho/kiem-ke', { token: admin, body: { cacDong: [{ idSanPham: spKho.id, tonThucTe: truoc }] } }), 201)
      can((await tonKho(spKho.id)) === truoc, 'Tồn kho lệch sau khi nhập 1 và xuất 1')
      can(/quản trị/i.test(nhap.d.nhanVien) && /quản trị/i.test(xuat.d.nhanVien), `Người lập: ${nhap.d.nhanVien}, ${xuat.d.nhanVien}`)
      return `Lập được ${nhap.d.ma}, ${xuat.d.ma}, ${kk.d.ma}; người lập "${nhap.d.nhanVien}"`
    })

    // ========== BẢO HÀNH ==========
    nhom('BH', 'Bảo hành, đổi trả và theo dõi phiếu')
    const tiepNhan = (soSerial, them = {}) => goi('POST', '/bao-hanh', { token: nv.ky_thuat, body: { soSerial, moTaLoi: 'Máy không lên hình', ngayHenTra: ngay(5), ...them } })
    const capNhat = (id, body) => goi('PATCH', '/bao-hanh/' + id, { token: nv.ky_thuat, body })
    const don1 = await donHoanTat(spNhieu[5].id, { token: k1, soDienThoai: '0911000001' })
    let phieu
    await kb('Tra cứu bảo hành theo serial đã bán', 'Hiện ngày mua, hạn bảo hành, được tiếp nhận', async () => {
      const s = mong(await goi('GET', '/bao-hanh/tra-cuu?soSerial=' + don1.serial, { token: nv.ky_thuat }), 200).d.cacSerial[0]
      can(s.duDieuKien && s.ngayMua && s.hanBaoHanh, s.lyDo)
      return `Mua ${new Date(s.ngayMua).toLocaleDateString('vi-VN')}, hạn đến ${new Date(s.hanBaoHanh).toLocaleDateString('vi-VN')}`
    })
    await kb('Tiếp nhận serial chưa bán', 'Bị từ chối (409)', async () => {
      const [d] = await sql("SELECT so_serial FROM chi_tiet_san_pham WHERE trang_thai='trong_kho' LIMIT 1")
      return mota(mong(await tiepNhan(d.so_serial), 409))
    })
    await kb('Tiếp nhận mà ngày hẹn trả ở quá khứ', 'Bị từ chối (400)', async () => mota(mong(await tiepNhan(don1.serial, { ngayHenTra: ngay(-1) }), 400)))
    await kb('Tiếp nhận serial còn bảo hành', 'Tạo phiếu "Tiếp nhận" có mã BH và ngày hẹn trả', async () => {
      phieu = mong(await tiepNhan(don1.serial), 201).d
      can(/^BH-\d{4}$/.test(phieu.ma) && phieu.trangThai === 'tiep_nhan' && phieu.ngayHenTra === ngay(5), JSON.stringify(phieu))
      return `Phiếu ${phieu.ma}, hẹn trả ${phieu.ngayHenTra.split('-').reverse().join('/')}`
    })
    await kb('Tiếp nhận lần hai khi phiếu cũ chưa xong', 'Bị từ chối (409)', async () => mota(mong(await tiepNhan(don1.serial), 409)))
    await kb('Dời ngày hẹn trả khi chuyển sang "Đang xử lý"', 'Lưu ngày hẹn mới', async () => {
      const r = mong(await capNhat(phieu.id, { trangThai: 'dang_xu_ly', ngayHenTra: ngay(9) }), 200)
      can(r.d.ngayHenTra === ngay(9), r.d.ngayHenTra)
      return 'Ngày hẹn trả được cập nhật'
    })
    await kb('Khách đăng nhập xem phiếu của mình', 'Thấy trạng thái, ngày hẹn; không thấy thông tin nội bộ', async () => {
      const p = mong(await goi('GET', '/bao-hanh/cua-toi', { token: k1 }), 200).d.duLieu.find((x) => x.id === phieu.id)
      can(p && p.trangThai === 'dang_xu_ly' && p.ngayHenTra && !('nsxSoDienThoai' in p) && !('tonKhoCungLoai' in p), JSON.stringify(p))
      return 'Thấy phiếu "Đang xử lý" và ngày hẹn; không có nhà sản xuất, tồn kho, nhân viên'
    })
    await kb('Tra phiếu bằng mã và số điện thoại (đúng rồi sai)', 'Đúng thì xem được, sai thì không (404)', async () => {
      mong(await goi('POST', '/bao-hanh/theo-doi', { body: { ma: phieu.ma.toLowerCase(), soDienThoai: '0911000001' } }), 200)
      const r = mong(await goi('POST', '/bao-hanh/theo-doi', { body: { ma: phieu.ma, soDienThoai: '0999999999' } }), 404)
      return 'Số đúng xem được; số sai: ' + mota(r)
    })
    await kb('Nhập mã phiếu sai dạng', 'Bị từ chối (400)', async () => mota(mong(await goi('POST', '/bao-hanh/theo-doi', { body: { ma: 'BH1', soDienThoai: '0911000001' } }), 400)))
    await kb('Nhân viên tìm phiếu theo mã phiếu', 'Chỉ ra đúng phiếu đó', async () => {
      const d = mong(await goi('GET', '/bao-hanh?query=' + phieu.ma, { token: nv.ky_thuat }), 200).d
      can(d.tong === 1 && d.duLieu[0].id === phieu.id, `${d.tong} phiếu`)
      return `Tìm "${phieu.ma}" ra đúng 1 phiếu`
    })
    await kb('Hoàn tất phiếu mà không ghi kết quả', 'Bị từ chối (400)', async () => mota(mong(await capNhat(phieu.id, { trangThai: 'hoan_tat', huongXuLy: 'sua_chua' }), 400)))
    await kb('Hoàn tất phiếu bằng cách đổi máy từ kho', 'Serial cũ thành "Lỗi", khách nhận serial mới, phiếu vẫn giữ mã đơn và khách', async () => {
      const r = mong(await capNhat(phieu.id, { trangThai: 'hoan_tat', huongXuLy: 'doi_tu_kho', ketQua: 'Đổi máy mới cho khách' }), 200)
      const [cu] = await sql('SELECT trang_thai FROM chi_tiet_san_pham WHERE so_serial=?', [don1.serial])
      const conThay = (await goi('GET', '/bao-hanh/cua-toi', { token: k1 })).d.duLieu.some((x) => x.id === phieu.id)
      can(cu.trang_thai === 'loi' && r.d.maDon === don1.ma && conThay && r.d.ngayHoanThanh, `${cu.trang_thai}, ${r.d.maDon}`)
      return r.d.ketQua
    })
    await kb('Hết hàng cùng loại thì đổi trả nhà sản xuất', 'Phiếu giữ "Đang xử lý", chưa hoàn tất được cho đến khi có hàng', async () => {
      const p = spNhieu[6]
      const don = await donHoanTat(p.id)
      const con = await tonKho(p.id)
      mong(await xuatKho([{ idSanPham: p.id, soLuong: con }], 'khac'), 201)
      const ph = mong(await tiepNhan(don.serial), 201).d
      mong(await capNhat(ph.id, { trangThai: 'dang_xu_ly', huongXuLy: 'doi_tra_nha_san_xuat' }), 200)
      const r = mong(await capNhat(ph.id, { trangThai: 'hoan_tat', ketQua: 'Chờ hãng đổi' }), 409)
      return mota(r)
    })
    await kb('Từ chối phiếu có ghi lý do', 'Phiếu "Từ chối", có ngày kết thúc', async () => {
      const don = await donHoanTat(spNhieu[7].id)
      const ph = mong(await tiepNhan(don.serial), 201).d
      const r = mong(await capNhat(ph.id, { trangThai: 'tu_choi', ketQua: 'Hư do vào nước' }), 200)
      can(r.d.trangThai === 'tu_choi' && r.d.ngayHoanThanh, r.d.trangThai)
      return 'Phiếu "Từ chối" kèm lý do'
    })
    await kb('Tiếp nhận sản phẩm đã hết hạn bảo hành', 'Bị từ chối (409)', async () => {
      const don = await donHoanTat(spNhieu[0].id)
      await sql('UPDATE don_hang SET ngay_hoan_tat = NOW() - INTERVAL 30 YEAR WHERE ma=?', [don.ma])
      return mota(mong(await tiepNhan(don.serial), 409))
    })

    // ========== QUẢN TRỊ ==========
    nhom('QT', 'Quản trị, khách hàng và báo cáo')
    await kb('Tạo mã trùng và mã giảm quá 100%', 'Bị từ chối (409 và 400)', async () => `${mota(mong(await taoMa({ ma: 'GIAM10' }), 409))}; ${mota(mong(await taoMa({ ma: 'QUA100', giaTri: 150 }), 400))}`)
    await kb('Đổi mức giảm của mã đã dùng trong đơn, rồi xóa mã', 'Bị từ chối (409)', async () => {
      mong(await datHang(spNhieu[0].id, 1, { maGiamGia: 'GIAM10' }), 201)
      const [m] = await sql("SELECT id FROM ma_giam_gia WHERE ma='GIAM10'")
      const a = mong(await goi('PATCH', '/ma-giam-gia/' + m.id, { token: admin, body: { giaTri: 50 } }), 409)
      mong(await goi('DELETE', '/ma-giam-gia/' + m.id, { token: admin }), 409)
      return mota(a) + '; xóa cũng bị từ chối'
    })
    await kb('Mở bán sản phẩm chưa có giá và ảnh, rồi bổ sung đủ', 'Từ chối (400), sau khi đủ thì mở bán được', async () => {
      const a = mong(await goi('PATCH', '/san-pham/' + spMoi, { token: admin, body: { trangThai: 'dang_ban' } }), 400)
      mong(await goi('PATCH', '/san-pham/' + spMoi, { token: admin, body: { gia: 500000, anh: ['san-pham/kiem-thu/anh-1'], trangThai: 'dang_ban' } }), 200)
      mong(await goi('GET', '/san-pham/' + spMoi), 200)
      return mota(a) + '; sau khi bổ sung khách xem được'
    })
    await kb('Xóa sản phẩm đang bán', 'Bị từ chối (409)', async () => mota(mong(await goi('DELETE', '/san-pham/' + spNhieu[0].id, { token: admin }), 409)))
    await kb('Xóa danh mục đang có sản phẩm và tạo danh mục trùng tên', 'Bị từ chối (409); tên nhà sản xuất và sản phẩm trùng cũng bị từ chối', async () => {
      const a = mong(await goi('DELETE', '/danh-muc/' + spKho.danhMuc.id, { token: admin }), 409)
      const b = mong(await goi('POST', '/danh-muc', { token: admin, body: { ten: spKho.danhMuc.ten } }), 409)
      const [nsx] = await sql('SELECT ten FROM nha_san_xuat LIMIT 1')
      mong(await goi('POST', '/nha-san-xuat', { token: admin, body: { ten: nsx.ten.toUpperCase() } }), 409)
      mong(await nhapKho([{ sanPhamMoi: { ten: spNhieu[0].ten.toUpperCase(), idDanhMuc: spKho.danhMuc.id }, soLuong: 1 }]), 409)
      mong(await goi('PATCH', '/san-pham/' + spMoi, { token: admin, body: { ten: spNhieu[0].ten } }), 409)
      return `${mota(a)}; ${mota(b)}`
    })
    await kb('Xóa nhà sản xuất đang được dùng', 'Bị từ chối (409)', async () => {
      const [n] = await sql('SELECT id_nha_san_xuat id FROM san_pham WHERE id_nha_san_xuat IS NOT NULL LIMIT 1')
      return mota(mong(await goi('DELETE', '/nha-san-xuat/' + n.id, { token: admin }), 409))
    })
    await kb('Cho nghỉ việc nhân viên kỹ thuật còn phiếu chưa xong', 'Bị từ chối (409)', async () => mota(mong(await goi('PATCH', '/nhan-vien/' + idNv.ky_thuat, { token: admin, body: { trangThai: 'nghi_viec' } }), 409)))
    await kb('Nhân viên bán hàng tìm khách và ghi chú', 'Tìm được theo số điện thoại, lưu được ghi chú', async () => {
      const d = mong(await goi('GET', '/khach-hang?query=0911000001', { token: nv.ban_hang }), 200).d
      const r = mong(await goi('PATCH', '/khach-hang/' + d.duLieu[0].id, { token: nv.ban_hang, body: { ghiChu: 'Khách quen' } }), 200)
      can(d.tong === 1 && r.d.ghiChu === 'Khách quen', `${d.tong}`)
      return 'Tìm ra 1 khách, ghi chú được lưu'
    })
    await kb('Xem báo cáo 6 tháng', 'Doanh thu bằng tổng các đơn hoàn tất trong kỳ', async () => {
      const r = mong(await goi('GET', '/bao-cao/tong-quan?soThang=6', { token: admin }), 200).d
      const [t] = await sql(`SELECT COALESCE(SUM(x.tong),0) tong, COUNT(*) n FROM (SELECT SUM(ct.so_luong*ct.don_gia) - dh.tien_giam + dh.phi_van_chuyen tong FROM don_hang dh JOIN chi_tiet_don_hang ct ON ct.id_don_hang=dh.id WHERE dh.trang_thai='hoan_tat' AND dh.ngay_hoan_tat >= ? GROUP BY dh.id) x`, [new Date(r.tuNgay)])
      can(r.tong.doanhThu === Number(t.tong) && r.tong.soDonHoanTat === Number(t.n), `${r.tong.doanhThu} so với ${t.tong}`)
      return `${r.tong.soDonHoanTat} đơn hoàn tất, doanh thu ${r.tong.doanhThu.toLocaleString('vi-VN')}đ, khớp cơ sở dữ liệu`
    })
    const taiAnh = (noiDung, loai, ten) => {
      const form = new FormData()
      form.append('file', new Blob([noiDung], { type: loai }), ten)
      return goi('POST', '/tai-anh', { token: admin, form })
    }
    await kb('Tải ảnh hợp lệ, tệp giả ảnh và tệp 5 MB', 'Nhận ảnh thật; từ chối tệp giả (400) và tệp quá lớn (413)', async () => {
      const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhWmMIQAAAABJRU5ErkJggg==', 'base64')
      const a = mong(await taiAnh(png, 'image/png', 'a.png'), 201)
      const b = mong(await taiAnh(Buffer.from('khong phai anh'), 'image/png', 'b.png'), 400)
      const c = mong(await taiAnh(Buffer.concat([png, Buffer.alloc(5 * 1024 * 1024)]), 'image/png', 'c.png'), 413)
      return `Ảnh thật lưu thành ${a.d.duongDan.slice(0, 16)}...; tệp giả: ${b.s}; tệp 5 MB: ${c.s}`
    })

    // ========== BUILD PC ==========
    nhom('PC', 'Build PC theo ngân sách')
    for (const [nhuCau, ten] of [['choi_game', 'chơi game'], ['do_hoa', 'đồ họa'], ['van_phong', 'văn phòng']]) {
      await kb(`Đề xuất cấu hình ${ten} ngân sách 40 triệu`, 'Tổng tiền không vượt ngân sách, CPU và mainboard cùng socket, RAM đúng loại', async () => {
        const r = mong(await goi('GET', `/build-pc/de-xuat?nganSach=40000000&nhuCau=${nhuCau}`), 200).d
        const ts = {}
        for (const m of r.cacMuc) ts[m.danhMuc] = (await sql('SELECT thong_so FROM san_pham WHERE id=?', [m.id]))[0].thong_so
        const doc = (x) => (typeof x === 'string' ? JSON.parse(x) : x)
        const cpu = doc(ts.CPU), mb = doc(ts.Mainboard), ram = doc(ts.RAM)
        can(r.tongTien <= 40000000 && cpu.Socket === mb.Socket && ram['Loại RAM'] === mb['Loại RAM'], 'Không tương thích hoặc vượt ngân sách')
        return `${r.cacMuc.length} linh kiện, tổng ${r.tongTien.toLocaleString('vi-VN')}đ, tương thích`
      })
    }
    await kb('Ngân sách ngoài khoảng 5 đến 200 triệu', 'Bị từ chối (400)', async () => mota(mong(await goi('GET', '/build-pc/de-xuat?nganSach=1000000&nhuCau=choi_game'), 400)))

    // ========== HIỆU NĂNG ==========
    nhom('HN', 'Thời gian phản hồi')
    const doThoiGian = async (url, token) => {
      const ms = []
      for (let i = 0; i < 10; i++) ms.push(mong(await goi('GET', url, { token }), 200).ms)
      return Math.max(...ms)
    }
    for (const [ten, url, token, han] of [
      ['Tra cứu tồn kho', '/san-pham/ton-kho?soLuong=50', nv.kho, 2000],
      ['Tra cứu bảo hành theo serial', '/bao-hanh/tra-cuu?soSerial=' + don1.serial, nv.ky_thuat, 5000],
      ['Lập báo cáo tổng quan 12 tháng', '/bao-cao/tong-quan?soThang=12', admin, 10000],
    ]) {
      await kb(ten + ' (10 lần liên tiếp)', `Dưới ${han / 1000} giây`, async () => {
        const ms = await doThoiGian(url, token)
        can(ms < han, `${ms.toFixed(0)} ms`)
        return `Lần chậm nhất ${ms.toFixed(0)} ms`
      })
    }

    // ========== ĐỒNG THỜI ==========
    nhom('DT', 'Nhiều người thao tác cùng lúc')
    let soSpMot = 0
    const chiConMot = async () => {
      const id = mong(await nhapKho([{ sanPhamMoi: { ten: 'Sản phẩm còn một chiếc ' + (++soSpMot), idDanhMuc: spKho.danhMuc.id }, soLuong: 1 }]), 201).d.cacDong[0].idSanPham
      mong(await goi('PATCH', '/san-pham/' + id, { token: admin, body: { gia: 100000, anh: ['san-pham/kiem-thu/anh-1'], trangThai: 'dang_ban' } }), 200)
      return id
    }
    await kb('Hai đơn cùng đặt chiếc cuối cùng', 'Chỉ một đơn được tạo, đơn kia bị từ chối ngay lúc đặt, không bán vượt tồn', async () => {
      const id = await chiConMot()
      const rs = await Promise.all([datHang(id), datHang(id)])
      can(rs.map((r) => r.s).sort().join() === '201,409', rs.map((r) => r.s).join())
      const ma = rs.find((r) => r.s === 201).d.ma
      mong(await doiTrangThai(ma, 'da_xac_nhan'), 200)
      can((await tonKho(id)) === 0, 'tồn kho phải về 0')
      return 'Một đơn được tạo và xác nhận được; đơn còn lại: ' + mota(rs.find((r) => r.s === 409))
    })
    await kb('Khách hủy đơn đúng lúc nhân viên xác nhận', 'Không có đơn vừa bị hủy vừa còn giữ serial', async () => {
      const id = await chiConMot()
      const ma = mong(await datHang(id, 1, { soDienThoai: '0912345678' }), 201).d.ma
      const rs = await Promise.all([doiTrangThai(ma, 'da_xac_nhan'), goi('POST', `/don-hang/${ma}/huy`)])
      const d = (await goi('GET', '/don-hang/quan-ly/' + ma, { token: nv.ban_hang })).d
      const giu = d.cacDong[0].cacSerial.length
      can((d.trangThai === 'da_huy' && giu === 0) || (d.trangThai === 'da_xac_nhan' && giu === 1), `${d.trangThai}, ${giu} serial`)
      return `Xác nhận trả ${rs[0].s}, hủy trả ${rs[1].s}; đơn ${d.trangThai === 'da_huy' ? '"Đã hủy", không giữ serial' : '"Đã xác nhận", giữ 1 serial'}`
    })
    await kb('Hai phiếu nhập cùng một sản phẩm gửi cùng lúc', 'Không trùng số serial', async () => {
      const rs = await Promise.all([nhapKho([{ idSanPham: spKho.id, soLuong: 5 }]), nhapKho([{ idSanPham: spKho.id, soLuong: 5 }])])
      const tatCa = rs.flatMap((r) => r.d?.cacDong?.[0]?.cacSerial ?? [])
      can(rs.every((r) => r.s === 201) && new Set(tatCa).size === 10, rs.map(mota).join('; '))
      return 'Cả hai phiếu thành công, 10 serial khác nhau'
    })
    await kb('Năm yêu cầu tiếp nhận cùng một serial', 'Chỉ một phiếu được tạo', async () => {
      const don = await donHoanTat(spNhieu[0].id)
      const rs = await Promise.all(Array.from({ length: 5 }, () => tiepNhan(don.serial)))
      const tao = rs.filter((r) => r.s === 201).length
      can(tao === 1, `${tao} phiếu, mã trả về: ${rs.map((r) => r.s).join()}`)
      return `1 phiếu được tạo, ${rs.length - 1} yêu cầu còn lại bị từ chối`
    })

    await kb('Đặt chiếc cuối rồi hủy đơn', 'Chiếc cuối được giữ cho đơn đầu, hủy đơn thì trả lại cho người khác đặt', async () => {
      const id = await chiConMot()
      const ma = mong(await datHang(id), 201).d.ma
      const dangGiu = await conDatDuoc(id)
      const donHai = mota(mong(await datHang(id), 409))
      mong(await goi('POST', `/don-hang/${ma}/huy`), 200)
      const saiHuy = await conDatDuoc(id)
      mong(await datHang(id), 201)
      can(dangGiu === 0 && saiHuy === 1, `${dangGiu} khi đang giữ, ${saiHuy} sau khi hủy`)
      return `Đang giữ còn 0, đơn thứ hai: ${donHai}; hủy xong còn 1 và đặt lại được`
    })

    // ========== TRỢ LÝ AI ==========
    nhom('AI', 'Trợ lý AI')
    const hoi = (noiDung, goc) => goi('POST', '/tro-ly/tro-chuyen', { goc, body: { cacLuot: [{ vaiTro: 'nguoi_dung', noiDung }] } })
    await kb('Hỏi sản phẩm (dịch vụ AI giả lập yêu cầu tra cứu)', 'Máy chủ tự truy vấn cơ sở dữ liệu rồi gửi kết quả cho mô hình', async () => {
      const truoc = soLanGoiAI
      const r = mong(await hoi('Shop có CPU nào?'), 200)
      can(soLanGoiAI - truoc === 2 && noiDungGuiAI.at(-1).includes('functionResponse'), `${soLanGoiAI - truoc} lượt gọi`)
      can(!/0911000001|khach1@techzone/.test(noiDungGuiAI.join('')), 'Có thông tin cá nhân gửi đi')
      return `Gọi mô hình 2 lượt, lượt sau kèm dữ liệu sản phẩm; không gửi thông tin khách hàng. Mã ${r.s}`
    })
    await kb('Dịch vụ AI báo hết hạn mức', 'Báo lỗi dễ hiểu, hệ thống vẫn chạy', async () => {
      cheDoAI = 'het_han_muc'
      const r = mong(await hoi('Còn RAM không?'), 503)
      cheDoAI = 'cong_cu'
      return mota(r)
    })
    await kb('Gửi quá 20 câu hỏi trong 10 phút', 'Bị chặn (429)', async () => {
      let r
      for (let i = 0; i < 21; i++) { r = await goi('POST', '/tro-ly/tro-chuyen', { body: { cacLuot: [] } }); if (r.s === 429) break }
      can(r.s === 429, mota(r))
      return mota(r)
    })
    const haiCpu = (await sql("SELECT sp.ten FROM san_pham sp JOIN danh_muc d ON d.id=sp.id_danh_muc WHERE d.ten='CPU' AND sp.trang_thai='dang_ban' ORDER BY sp.id LIMIT 2")).map((d) => d.ten)
    await kb('Hỏi thật dịch vụ Gemini: so sánh hai CPU đang bán', 'Trả lời bằng tiếng Việt, nêu được cả hai sản phẩm', async () => {
      const that = chayServer(CONG + 1, {})
      try {
        await choServer(`http://127.0.0.1:${CONG + 1}`, that)
        const r = await hoi(`So sánh ${haiCpu[0]} và ${haiCpu[1]}, nên chọn cái nào để chơi game?`, `http://127.0.0.1:${CONG + 1}`)
        const chu = typeof r.d === 'string' ? r.d : Object.values(r.d ?? {}).find((v) => typeof v === 'string' && v.length > 20)
        can(r.s === 200 && chu, mota(r))
        fs.writeFileSync(path.join(__dirname, 'tra-loi-gemini.txt'), chu)
        const ma = (ten) => ten.match(/[0-9]{4,5}[A-Z0-9]*/)?.[0] ?? ten
        can(haiCpu.every((t) => chu.includes(ma(t))), 'Câu trả lời không nêu đủ hai sản phẩm')
        return `So sánh ${haiCpu.join(' và ')}, trả lời ${chu.length} ký tự sau ${(r.ms / 1000).toFixed(1)} giây`
      } finally { that.kill() }
    })
  } finally {
    server.kill()
    smtp.close()
    gemini.close()
    vietmap.close()
    fs.writeFileSync(path.join(__dirname, 'ket-qua.json'), JSON.stringify({ ngayChay: new Date().toLocaleDateString('vi-VN'), duLieuMau, ketQua }, null, 2))
    await ketNoi.query(`DROP DATABASE IF EXISTS ${TEN_DB}`)
    await ketNoi.end()
    fs.rmSync(THU_MUC_TAM, { recursive: true, force: true })
  }
  console.log(`\nTong ${ketQua.length}, dat ${ketQua.filter((k) => k.dat).length}`)
}

main().catch((e) => { console.error(e); process.exit(1) })
