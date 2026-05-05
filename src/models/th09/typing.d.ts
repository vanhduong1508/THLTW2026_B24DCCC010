export declare namespace TH09 {
	interface Task {
		id: string;
		name: string;
		description: string;
		deadline: string; // ISO string like '2026-05-15'
		priority: 'High' | 'Medium' | 'Low';
		tag: string;
		status: 'To Do' | 'In Progress' | 'Done';
	}
}
