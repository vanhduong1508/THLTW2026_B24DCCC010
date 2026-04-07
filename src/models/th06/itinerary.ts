import { useEffect, useMemo, useState } from 'react';
import { useModel } from 'umi';
import type { TH06 } from './typing';

export default function useItineraryModel() {
	const [itineraryItems, setItineraryItems] = useState<TH06.LichTrinhItem[]>(() => {
		const storedData = localStorage.getItem('th06_itinerary_items');
		if (storedData) {
			try {
				let parsed = JSON.parse(storedData);
				if (parsed.length > 0 && parsed[0].day !== undefined) {
					parsed = parsed.map((p: any) => ({ ...p, date: '2026-04-10' })); // Fallback cho dữ liệu cũ
				}
				return parsed;
			} catch (e) {
				console.error(e);
			}
		}
		return [];
	});

	const [budget, setBudget] = useState<TH06.NganSach>(() => {
		const storedData = localStorage.getItem('th06_budget');
		if (storedData) {
			try {
				return JSON.parse(storedData);
			} catch (e) {
				console.error(e);
			}
		}
		return { maxBudget: 10000000 };
	});

	useEffect(() => {
		localStorage.setItem('th06_itinerary_items', JSON.stringify(itineraryItems));
	}, [itineraryItems]);

	useEffect(() => {
		localStorage.setItem('th06_budget', JSON.stringify(budget));
	}, [budget]);

	const { destinations } = useModel('th06.destinations') as { destinations: TH06.DiemDen[] };

	const addItineraryItem = (destinationId: string, date: string) => {
		const itemsInDay = itineraryItems.filter((i) => i.date === date);
		const newOrder = itemsInDay.length > 0 ? Math.max(...itemsInDay.map((i) => i.order)) + 1 : 1;
		const newItem: TH06.LichTrinhItem = {
			id: Date.now().toString(),
			date,
			destinationId,
			order: newOrder,
		};
		setItineraryItems((prev) => [...prev, newItem]);
	};

	const removeItineraryItem = (id: string) => {
		setItineraryItems((prev) => prev.filter((i) => i.id !== id));
	};

	const updateItemOrder = (id: string, newDate: string, newOrder: number) => {
		// Tuỳ thuộc thư viện Drag/Drop, ta implement ở đây
		// Đơn giản là update day và order rồi sort lại
		setItineraryItems((prev) => {
			return prev.map((item) => {
				if (item.id === id) {
					return { ...item, date: newDate, order: newOrder };
				}
				return item;
			});
		});
	};

	const setMaxBudget = (val: number) => {
		setBudget({ maxBudget: val });
	};

	// Tính toán ngân sách đã sử dụng
	const summaryInfo = useMemo(() => {
		let totalFood = 0;
		let totalStay = 0;
		let totalTravel = 0;
		let totalVisitTime = 0;

		itineraryItems.forEach((item) => {
			const dest = destinations.find((d: TH06.DiemDen) => d.id === item.destinationId);
			if (dest) {
				totalFood += dest.costs.food;
				totalStay += dest.costs.stay;
				totalTravel += dest.costs.travel;
				totalVisitTime += dest.visitTime;
			}
		});

		const totalCost = totalFood + totalStay + totalTravel;

		return {
			totalFood,
			totalStay,
			totalTravel,
			totalCost,
			totalVisitTime,
			maxBudget: budget.maxBudget,
			isOverBudget: totalCost > budget.maxBudget,
		};
	}, [itineraryItems, budget.maxBudget, destinations]);

	return {
		itineraryItems,
		setItineraryItems,
		addItineraryItem,
		removeItineraryItem,
		updateItemOrder,
		budget,
		setMaxBudget,
		summaryInfo,
	};
}
