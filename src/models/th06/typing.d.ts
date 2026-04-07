export namespace TH06 {
	export interface DiemDen {
		id: string;
		name: string;
		type: 'Biển' | 'Núi' | 'Thành phố' | 'Văn hóa' | 'Khác';
		description: string;
		image: string;
		rating: number;
		visitTime: number;
		costs: {
			food: number;
			stay: number;
			travel: number;
		};
	}

	export interface LichTrinhItem {
		id: string;
		date: string;
		destinationId: string;
		order: number;
	}

	export interface NganSach {
		maxBudget: number;
	}
}
