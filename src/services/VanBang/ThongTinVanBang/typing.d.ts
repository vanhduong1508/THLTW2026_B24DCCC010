declare module ThongTinVanBang {
	export interface IRecord {
		_id: string;
		soVaoSo: number;
		soHieuVanBang: string;
		maSinhVien: string;
		hoTen: string;
		ngaySinh: string;
		idQuyetDinh: string;
		duLieuPhuLuc: Record<string, any>;
		quyetDinhTotNghiep?: QuyetDinhTotNghiep.IRecord;
		createdAt?: string;
		updatedAt?: string;
	}
}
