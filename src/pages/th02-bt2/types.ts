export interface Khoi {
	id: string;
	ten: string;
}

export interface MonHoc {
	id: string;
	maMon: string;
	tenMon: string;
	tinChi: number;
}

export interface CauHoi {
	id: string;
	monHoc: string;
	khoi: string;
	noiDung: string;
	mucDo: string;
}

export interface DeThi {
	id: string;
	monHoc: string;
	cauHoi: CauHoi[];
}
