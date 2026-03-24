declare module QuyetDinhTotNghiep {
	export interface IRecord {
		_id: string;
		soQuyetDinh: string;
		ngayBanHanh: string;
		trichYeu: string;
		idSoVanBang: string;
		soLuotTraCuu?: number;
		soVanBang?: SoVanBang.IRecord;
		createdAt?: string;
		updatedAt?: string;
	}
}
