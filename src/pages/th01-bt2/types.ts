export interface Mon {
	id: string;
	ten: string;
}

export interface Lich {
	id: string;
	monId: string;
	ngay: string;
	tg: number;
	noiDung: string;
	ghiChu?: string;
}

export interface Muc {
	id: string;
	monId?: string;
	thang: string;
	mucTieu: number;
}
