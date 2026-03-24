declare module CauHinhPhuLuc {
	export type KieuDuLieu = 'String' | 'Number' | 'Date';

	export interface IRecord {
		_id: string;
		tenTruong: string;
		maTruong: string;
		kieuDuLieu: KieuDuLieu;
		createdAt?: string;
		updatedAt?: string;
	}
}
