export namespace QuanLyDatLich {
	// Kiểu dữ liệu cho Nhân viên
	export interface NhanVien {
		id: string;
		ten: string;
		soKhachToiDa: number;
		lichLamViec: CaLamViec[];
		diemDanhGia: number;
	}

	// Kiểu dữ liệu cho Ca làm việc
	export interface CaLamViec {
		thu: number; // 0 (Chủ nhật) - 6 (Thứ 7)
		gioBatDau: string; // HH:mm
		gioKetThuc: string; // HH:mm
	}

	// Kiểu dữ liệu cho Dịch vụ
	export interface DichVu {
		id: string;
		ten: string;
		gia: number;
		thoiGian: number; // đơn vị: phút
	}

	// Trạng thái của lịch hẹn (Dùng tiếng Anh để chuẩn hóa logic)
	export enum TrangThaiLichHen {
		PENDING = 'PENDING',
		CONFIRMED = 'CONFIRMED',
		COMPLETED = 'COMPLETED',
		CANCELLED = 'CANCELLED',
	}

	// Kiểu dữ liệu cho Lịch hẹn
	export interface LichHen {
		id: string;
		tenKhachHang: string;
		idNhanVien: string;
		idDichVu: string;
		ngay: string; // YYYY-MM-DD
		gioBatDau: string; // HH:mm
		gioKetThuc: string; // HH:mm
		trangThai: TrangThaiLichHen;
	}

	// Kiểu dữ liệu cho Đánh giá
	export interface DanhGia {
		id: string;
		idLichHen: string;
		idNhanVien: string;
		soSao: number;
		nhanXet: string;
		phanHoi?: string;
	}
}
