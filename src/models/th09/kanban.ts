import { useEffect, useState } from 'react';
import type { TH09 } from './typing';

const defaultTasks: TH09.Task[] = [
	{
		id: '1',
		name: 'Thiết kế giao diện',
		description: 'Thiết kế UI/UX cho ứng dụng Kanban board',
		deadline: '2026-05-10',
		priority: 'High',
		tag: 'Design',
		status: 'Done',
	},
	{
		id: '2',
		name: 'Cài đặt môi trường',
		description: 'Khởi tạo dự án UmiJS, Ant Design',
		deadline: '2026-05-05',
		priority: 'Medium',
		tag: 'DevOps',
		status: 'Done',
	},
	{
		id: '3',
		name: 'Tích hợp react-beautiful-dnd',
		description: 'Làm tính năng kéo thả task',
		deadline: '2026-05-08',
		priority: 'High',
		tag: 'Frontend',
		status: 'In Progress',
	},
	{
		id: '4',
		name: 'Tạo Dashboard',
		description: 'Tạo các thẻ thống kê công việc',
		deadline: '2026-05-09',
		priority: 'Low',
		tag: 'Frontend',
		status: 'To Do',
	},
	{
		id: '5',
		name: 'Tạo danh sách công việc',
		description: 'Tạo bảng quản lý công việc',
		deadline: '2026-05-12',
		priority: 'Medium',
		tag: 'Frontend',
		status: 'To Do',
	},
];

export default function useKanbanModel() {
	const [tasks, setTasks] = useState<TH09.Task[]>(() => {
		const stored = localStorage.getItem('th09_tasks');
		return stored ? JSON.parse(stored) : defaultTasks;
	});

	useEffect(() => {
		localStorage.setItem('th09_tasks', JSON.stringify(tasks));
	}, [tasks]);

	const addTask = (task: Omit<TH09.Task, 'id'>) => {
		setTasks((prev) => [{ ...task, id: Date.now().toString() }, ...prev]);
	};

	const updateTask = (id: string, payload: Partial<TH09.Task>) => {
		setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...payload } : t)));
	};

	const deleteTask = (id: string) => {
		setTasks((prev) => prev.filter((t) => t.id !== id));
	};

	// Cập nhật trạng thái sau khi kéo thả
	const moveTask = (id: string, newStatus: TH09.Task['status'], newIndex: number) => {
		setTasks((prev) => {
			const taskIndex = prev.findIndex((t) => t.id === id);
			if (taskIndex < 0) return prev;

			const newTasks = [...prev];
			const [task] = newTasks.splice(taskIndex, 1);
			task.status = newStatus;

			// Vì danh sách gốc gồm tất cả các task nên chèn vào index cục bộ của cột hơi phức tạp
			// Để đơn giản, ta chỉ lọc các task theo cột và thêm vào vị trí mới
			const columnTasks = newTasks.filter((t) => t.status === newStatus);
			columnTasks.splice(newIndex, 0, task);

			const otherTasks = newTasks.filter((t) => t.status !== newStatus);
			return [...otherTasks, ...columnTasks];
		});
	};

	return {
		tasks,
		addTask,
		updateTask,
		deleteTask,
		moveTask,
	};
}
