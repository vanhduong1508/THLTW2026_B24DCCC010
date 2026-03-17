import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { QuanLyDatLich } from '../services/Booking/typing.d';

export default () => {
	const [dsNhanVien, setDsNhanVien] = useState<QuanLyDatLich.NhanVien[]>(
		JSON.parse(localStorage.getItem('booking_staffs') || '[]'),
	);
	const [dsDichVu, setDsDichVu] = useState<QuanLyDatLich.DichVu[]>(
		JSON.parse(localStorage.getItem('booking_services') || '[]'),
	);
	const [dsLichHen, setDsLichHen] = useState<QuanLyDatLich.LichHen[]>(
		JSON.parse(localStorage.getItem('booking_appointments') || '[]'),
	);
	const [dsDanhGia, setDsDanhGia] = useState<QuanLyDatLich.DanhGia[]>(
		JSON.parse(localStorage.getItem('booking_reviews') || '[]'),
	);

	// Tự động lưu và CẬP NHẬT ĐIỂM NHÂN VIÊN khi danh sách đánh giá thay đổi
	useEffect(() => {
		localStorage.setItem('booking_reviews', JSON.stringify(dsDanhGia));

		// Tính toán lại điểm trung bình cho từng nhân viên dựa trên dsDanhGia mới nhất
		const dsMoi = dsNhanVien.map((nv) => {
			const dgs = dsDanhGia.filter((d) => d.idNhanVien === nv.id);
			const diemTrungBinh = dgs.length ? dgs.reduce((tong, d) => tong + d.soSao, 0) / dgs.length : 0;
			return { ...nv, diemDanhGia: diemTrungBinh };
		});

		// Chỉ cập nhật nếu có sự thay đổi thực sự để tránh vòng lặp vô tận
		if (JSON.stringify(dsMoi) !== JSON.stringify(dsNhanVien)) {
			setDsNhanVien(dsMoi);
		}
	}, [dsDanhGia]);

	useEffect(() => {
		localStorage.setItem('booking_staffs', JSON.stringify(dsNhanVien));
	}, [dsNhanVien]);
	useEffect(() => {
		localStorage.setItem('booking_services', JSON.stringify(dsDichVu));
	}, [dsDichVu]);
	useEffect(() => {
		localStorage.setItem('booking_appointments', JSON.stringify(dsLichHen));
	}, [dsLichHen]);

	const kiemTraTrungLich = (lichMoi: Partial<QuanLyDatLich.LichHen>) => {
		const nv = dsNhanVien.find((n) => n.id === lichMoi.idNhanVien);
		if (!nv) return { biTrung: true, message: 'Không tìm thấy nhân viên' };

		const thuHienTai = dayjs(lichMoi.ngay).day();
		const caHopLe = nv.lichLamViec.some(
			(ca) => ca.thu === thuHienTai && lichMoi.gioBatDau! >= ca.gioBatDau && lichMoi.gioKetThuc! <= ca.gioKetThuc,
		);
		if (!caHopLe) return { biTrung: true, message: 'Thời gian hẹn không nằm trong khung giờ làm việc của nhân viên' };

		const trungGio = dsLichHen.some(
			(l) =>
				l.idNhanVien === lichMoi.idNhanVien &&
				l.ngay === lichMoi.ngay &&
				l.id !== lichMoi.id &&
				l.trangThai !== QuanLyDatLich.TrangThaiLichHen.CANCELLED &&
				lichMoi.gioBatDau! < l.gioKetThuc &&
				lichMoi.gioKetThuc! > l.gioBatDau,
		);
		if (trungGio) return { biTrung: true, message: 'Nhân viên đã có lịch hẹn khác trùng vào khung giờ này' };

		const soKhach = dsLichHen.filter(
			(l) =>
				l.idNhanVien === lichMoi.idNhanVien &&
				l.ngay === lichMoi.ngay &&
				l.trangThai !== QuanLyDatLich.TrangThaiLichHen.CANCELLED,
		).length;
		if (soKhach >= nv.soKhachToiDa)
			return { biTrung: true, message: `Nhân viên này chỉ nhận tối đa ${nv.soKhachToiDa} khách/ngày` };

		return { biTrung: false };
	};

	return {
		dsNhanVien,
		setDsNhanVien,
		dsDichVu,
		setDsDichVu,
		dsLichHen,
		setDsLichHen,
		dsDanhGia,
		setDsDanhGia,
		kiemTraTrungLich,
	};
};
