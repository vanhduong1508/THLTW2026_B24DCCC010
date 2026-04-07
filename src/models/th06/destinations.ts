import { useEffect, useState } from 'react';
import type { TH06 } from './typing';

const defaultDestinations: TH06.DiemDen[] = [
	{
		id: '1',
		name: 'Vịnh Hạ Long',
		type: 'Biển',
		description: 'Kỳ quan thiên nhiên thế giới với hàng ngàn hòn đảo đá vôi kỳ vĩ.',
		image:
			'https://vcdn1-dulich.vnecdn.net/2022/05/11/Ha-Long-Bay-1-1652253984.jpg?w=1200&h=0&q=100&dpr=1&fit=crop&s=Z6vWe3k29mXm0dC8XW8Qxg',
		rating: 4.8,
		visitTime: 4,
		costs: {
			food: 500000,
			stay: 800000,
			travel: 300000,
		},
	},
	{
		id: '2',
		name: 'Sapa',
		type: 'Núi',
		description: 'Thị trấn mây mù với những thửa ruộng bậc thang tuyệt đẹp.',
		image: 'https://ik.imagekit.io/tvlk/blog/2023/01/canh-dep-sapa-1.jpg?tr=dpr-2,w-675',
		rating: 4.6,
		visitTime: 6,
		costs: {
			food: 400000,
			stay: 600000,
			travel: 500000,
		},
	},
	{
		id: '3',
		name: 'Phố cổ Hội An',
		type: 'Văn hóa',
		description: 'Thành phố cổ kính với những chiếc đèn lồng huyền ảo.',
		image: 'https://cdn.vntrip.vn/cam-nang/wp-content/uploads/2017/08/hoi-an-quang-nam-vntrip-2.jpg',
		rating: 4.9,
		visitTime: 3,
		costs: {
			food: 300000,
			stay: 500000,
			travel: 100000,
		},
	},
	{
		id: '4',
		name: 'Đà Nẵng',
		type: 'Thành phố',
		description: 'Thành phố đáng sống với biển xanh, cát trắng và những cây cầu độc đáo.',
		image: 'https://images.vietnamtourism.gov.vn/vn/images/2022/thang-8/23.8.caurong_da_nang.jpg',
		rating: 4.7,
		visitTime: 5,
		costs: {
			food: 600000,
			stay: 1000000,
			travel: 200000,
		},
	},
	{
		id: '5',
		name: 'Phú Quốc',
		type: 'Biển',
		description: 'Đảo ngọc với những bãi biển hoang sơ, nước trong xanh.',
		image:
			'https://vcdn1-dulich.vnecdn.net/2021/04/14/Phu-Quoc-United-Center-1618368817.jpg?w=1200&h=0&q=100&dpr=1&fit=crop&s=4n85p8c5OQc7sS9Y9xV3hA',
		rating: 4.5,
		visitTime: 8,
		costs: {
			food: 800000,
			stay: 1500000,
			travel: 400000,
		},
	},
];

export default function useDestinationsModel() {
	const [destinations, setDestinations] = useState<TH06.DiemDen[]>(() => {
		const storedData = localStorage.getItem('th06_destinations');
		if (storedData) {
			try {
				return JSON.parse(storedData);
			} catch (e) {
				console.error('Lỗi parse destinations data:', e);
			}
		}
		return defaultDestinations;
	});

	useEffect(() => {
		localStorage.setItem('th06_destinations', JSON.stringify(destinations));
	}, [destinations]);

	const addDestination = (item: Omit<TH06.DiemDen, 'id'>) => {
		const newId = Date.now().toString();
		setDestinations((prev) => [...prev, { ...item, id: newId }]);
	};

	const updateDestination = (id: string, payload: Partial<TH06.DiemDen>) => {
		setDestinations((prev) => prev.map((item) => (item.id === id ? { ...item, ...payload } : item)));
	};

	const deleteDestination = (id: string) => {
		setDestinations((prev) => prev.filter((item) => item.id !== id));
	};

	return {
		destinations,
		addDestination,
		updateDestination,
		deleteDestination,
	};
}
