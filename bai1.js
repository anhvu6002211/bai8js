const thuVien = {
    // Thuộc tính: bắt đầu với mảng rỗng
    danhSachSach: [],

    // phương thức: thêm sách
    themSach: function(sach) {
        const sachMoi = {
            tieuDe: sach.tieuDe || '',
            tacGia: sach.tacGia || '',
            namXuatBan: sach.namXuatBan || null,
            daMuon: false
        };

        // thêm vào danh sách
        this.danhSachSach.push(sachMoi);

        // thông báo xác nhận
        console.log(`Đã thêm sách: "${sachMoi.tieuDe}" - ${sachMoi.tacGia}`);

        return sachMoi;
    },

    // phương thức: tìm sách theo tiêu đề (trùng khớp, không phân biệt hoa)
    timSach: function(tieuDe) {
        if (!tieuDe) return null;
        const q = String(tieuDe).trim().toLowerCase();
        for (let s of this.danhSachSach) {
            if ((s.tieuDe || '').toLowerCase().trim() === q) return s;
        }
        return null;
    },

    // phương thức: mượn sách theo tiêu đề
    muonSach: function(tieuDe) {
        const sach = this.timSach(tieuDe);
        if (!sach) {
            console.log(`Không tìm thấy sách có tiêu đề "${tieuDe}"`);
            return null;
        }
        if (sach.daMuon) {
            console.log(`Sách "${sach.tieuDe}" đã được mượn`);
            return null;
        }
        sach.daMuon = true;
        console.log(`Mượn thành công: "${sach.tieuDe}"`);
        return sach;
    }
};

