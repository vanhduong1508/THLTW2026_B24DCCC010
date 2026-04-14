import { useState } from 'react';

export interface KhoaHoc {
	id: string;
	name: string;
	instructorId: string;
	studentCount: number;
	description: string;
	status: 'OPEN' | 'ENDED' | 'PAUSED';
}

export interface GiangVien {
	id: string;
	name: string;
}

export default function useQuanLyKhoaHoc() {
	const [instructors] = useState<GiangVien[]>([
		{ id: 'GV01', name: 'Dương Việt Anh' },
		{ id: 'GV02', name: 'Nguyễn Khắc Bảo' },
		{ id: 'GV03', name: 'Dương Minh Vũ' },
		{ id: 'GV04', name: 'Nguyễn Văn Hải' },
		{ id: 'GV05', name: 'Đào Xuân Hoàng' },
		{ id: 'GV06', name: 'Đặng Công Minh' },
	]);

	const [courses, setCourses] = useState<KhoaHoc[]>(() => {
		try {
			const stored = localStorage.getItem('quanLyKhoaHoc_courses');
			return stored ? JSON.parse(stored) : [];
		} catch (e) {
			return [];
		}
	});

	const addCourse = (payload: Omit<KhoaHoc, 'id'>) => {
		const newCourse: KhoaHoc = {
			...payload,
			id: `KH${new Date().getTime().toString().slice(-4)}`,
		};
		const updated = [...courses, newCourse];
		setCourses(updated);
		localStorage.setItem('quanLyKhoaHoc_courses', JSON.stringify(updated));
	};

	const updateCourse = (id: string, payload: Omit<KhoaHoc, 'id'>) => {
		const updated = courses.map((c) => (c.id === id ? { ...payload, id } : c));
		setCourses(updated);
		localStorage.setItem('quanLyKhoaHoc_courses', JSON.stringify(updated));
	};

	const deleteCourse = (id: string) => {
		const updated = courses.filter((c) => c.id !== id);
		setCourses(updated);
		localStorage.setItem('quanLyKhoaHoc_courses', JSON.stringify(updated));
	};

	return {
		courses,
		instructors,
		addCourse,
		updateCourse,
		deleteCourse,
	};
}
