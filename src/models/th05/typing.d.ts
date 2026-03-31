declare namespace TH05 {
	export interface CauLacBo {
		_id: string;
		anhDaiDien: string;
		ten: string;
		ngayThanhLap: string;
		moTa: string; // HTML string
		chuNhiem: string;
		hoatDong: boolean;
	}

	export interface DangKy {
		_id: string;
		hoTen: string;
		email: string;
		sdt: string;
		gioiTinh: string;
		diaChi: string;
		soTruong: string;
		idCauLacBo: string;
		lyDo: string;
		trangThai: 'Pending' | 'Approved' | 'Rejected';
		ghiChu?: string;
		lichSu?: string[]; // Lịch sử duyệt/từ chối
	}
}
