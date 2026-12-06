export const taoMaPhieu = (tienTo: string, id: number) => `${tienTo}-${String(id).padStart(4, '0')}`

export const taoMaDanhMuc = (ten: string) => ten.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12)