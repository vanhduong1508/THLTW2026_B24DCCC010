import { useEffect, useState } from 'react';
import type { TH08 } from './typing';

const defaultWorkouts: TH08.Workout[] = [
	{
		id: '1',
		date: '2026-04-20',
		type: 'Strength',
		duration: 60,
		calories: 450,
		notes: 'Tập ngực và bắp tay sau',
		status: 'Completed',
	},
	{
		id: '2',
		date: '2026-04-22',
		type: 'Cardio',
		duration: 30,
		calories: 300,
		notes: 'Chạy bộ buổi sáng',
		status: 'Completed',
	},
	{
		id: '3',
		date: '2026-04-24',
		type: 'Yoga',
		duration: 45,
		calories: 150,
		notes: 'Tập giãn cơ',
		status: 'Completed',
	},
	{
		id: '4',
		date: '2026-04-26',
		type: 'HIIT',
		duration: 20,
		calories: 250,
		notes: 'Tập Tabata cường độ cao',
		status: 'Completed',
	},
	{
		id: '5',
		date: '2026-04-28',
		type: 'Strength',
		duration: 50,
		calories: 400,
		notes: 'Ngày tập chân',
		status: 'Completed',
	},
];

const defaultHealthMetrics: TH08.HealthMetric[] = [
	{ id: '1', date: '2026-04-01', weight: 75, height: 175, bmi: 24.5, heartRate: 65, sleepHours: 7 },
	{ id: '2', date: '2026-04-08', weight: 74.5, height: 175, bmi: 24.3, heartRate: 64, sleepHours: 7.5 },
	{ id: '3', date: '2026-04-15', weight: 74, height: 175, bmi: 24.2, heartRate: 63, sleepHours: 8 },
	{ id: '4', date: '2026-04-22', weight: 73.5, height: 175, bmi: 24.0, heartRate: 62, sleepHours: 7 },
];

const defaultGoals: TH08.Goal[] = [
	{
		id: '1',
		title: 'Giảm 5kg',
		type: 'Weight Loss',
		targetValue: 70,
		currentValue: 73.5,
		deadline: '2026-06-30',
		status: 'In Progress',
	},
	{
		id: '2',
		title: 'Chạy 10km',
		type: 'Endurance',
		targetValue: 10,
		currentValue: 5,
		deadline: '2026-05-15',
		status: 'In Progress',
	},
];

const defaultExercises: TH08.Exercise[] = [
	{
		id: '1',
		name: 'Hít đất',
		muscleGroup: 'Chest',
		difficulty: 'Easy',
		description: 'Bài tập thân trên cơ bản tác động vào ngực, vai và bắp tay sau.',
		instructions:
			'1. Bắt đầu ở tư thế plank cao với hai tay rộng bằng vai.\n2. Hạ ngực xuống sàn bằng cách gập khuỷu tay.\n3. Đẩy người lên vị trí bắt đầu.\n4. Giữ chặt cơ lõi (core) trong suốt quá trình.',
		avgCaloriesPerId: 300,
	},
	{
		id: '2',
		name: 'Squat (Ngồi xổm)',
		muscleGroup: 'Legs',
		difficulty: 'Medium',
		description: 'Bài tập tổng hợp phần thân dưới cơ bản giúp tăng cường sức mạnh và cơ bắp.',
		instructions:
			'1. Đứng hai chân rộng bằng vai.\n2. Đẩy hông về phía sau và gập đầu gối.\n3. Hạ người xuống cho đến khi đùi song song với sàn.\n4. Dồn lực vào gót chân để đứng thẳng lên.',
		avgCaloriesPerId: 400,
	},
	{
		id: '3',
		name: 'Hít xà đơn',
		muscleGroup: 'Back',
		difficulty: 'Hard',
		description: 'Bài tập sử dụng trọng lượng cơ thể nâng cao giúp tăng sức mạnh lưng trên và bắp tay trước.',
		instructions:
			'1. Nắm thanh xà rộng bằng vai, lòng bàn tay hướng ra ngoài.\n2. Treo người với hai tay duỗi thẳng hoàn toàn.\n3. Kéo người lên cho đến khi cằm vượt qua thanh xà.\n4. Hạ người xuống một cách có kiểm soát.',
		avgCaloriesPerId: 500,
	},
	{
		id: '4',
		name: 'Plank',
		muscleGroup: 'Core',
		difficulty: 'Easy',
		description: 'Bài tập cơ lõi tĩnh giúp tăng cường sự ổn định và sức bền.',
		instructions:
			'1. Vào tư thế plank bằng cẳng tay.\n2. Giữ cơ thể nằm trên một đường thẳng từ đầu đến gót chân.\n3. Siết chặt cơ lõi và cơ mông.\n4. Giữ nguyên tư thế, không để hông bị võng xuống.',
		avgCaloriesPerId: 200,
	},
	{
		id: '5',
		name: 'Deadlift',
		muscleGroup: 'Full Body',
		difficulty: 'Hard',
		description: 'Vua của các bài tập nâng tạ – một chuyển động tổng hợp toàn thân.',
		instructions:
			'1. Đứng hai chân rộng bằng hông, thanh tạ nằm trên giữa bàn chân.\n2. Gập hông để nắm thanh tạ.\n3. Giữ lưng thẳng, ưỡn ngực, sau đó dùng lực chân đẩy lên.\n4. Khóa hông ở điểm cao nhất và hạ tạ xuống có kiểm soát.',
		avgCaloriesPerId: 600,
	},
	{
		id: '6',
		name: 'Cuốn tạ đơn (Dumbbell Curl)',
		muscleGroup: 'Arms',
		difficulty: 'Easy',
		description: 'Bài tập cô lập cổ điển giúp phát triển kích thước bắp tay trước.',
		instructions:
			'1. Đứng với mỗi tay cầm một quả tạ đơn, lòng bàn tay hướng về phía trước.\n2. Giữ phần bắp tay trên cố định, gập tạ lên ngang vai.\n3. Siết chặt bắp tay trước ở điểm cao nhất.\n4. Từ từ hạ xuống vị trí bắt đầu.',
		avgCaloriesPerId: 250,
	},
];

export default function useFitnessModel() {
	const [workouts, setWorkouts] = useState<TH08.Workout[]>(() => {
		const stored = localStorage.getItem('th08_workouts_v2');
		return stored ? JSON.parse(stored) : defaultWorkouts;
	});

	const [healthMetrics, setHealthMetrics] = useState<TH08.HealthMetric[]>(() => {
		const stored = localStorage.getItem('th08_health_v2');
		return stored ? JSON.parse(stored) : defaultHealthMetrics;
	});

	const [goals, setGoals] = useState<TH08.Goal[]>(() => {
		const stored = localStorage.getItem('th08_goals_v2');
		return stored ? JSON.parse(stored) : defaultGoals;
	});

	const [exercises, setExercises] = useState<TH08.Exercise[]>(() => {
		const stored = localStorage.getItem('th08_exercises_v2');
		return stored ? JSON.parse(stored) : defaultExercises;
	});

	useEffect(() => {
		localStorage.setItem('th08_workouts_v2', JSON.stringify(workouts));
	}, [workouts]);

	useEffect(() => {
		localStorage.setItem('th08_health_v2', JSON.stringify(healthMetrics));
	}, [healthMetrics]);

	useEffect(() => {
		localStorage.setItem('th08_goals_v2', JSON.stringify(goals));
	}, [goals]);

	useEffect(() => {
		localStorage.setItem('th08_exercises_v2', JSON.stringify(exercises));
	}, [exercises]);

	// ─── Workout Actions ────────────────────────────────────────────────────────
	const addWorkout = (workout: Omit<TH08.Workout, 'id'>) => {
		setWorkouts((prev) => [{ ...workout, id: Date.now().toString() }, ...prev]);
	};

	const updateWorkout = (id: string, payload: Partial<TH08.Workout>) => {
		setWorkouts((prev) => prev.map((w) => (w.id === id ? { ...w, ...payload } : w)));
	};

	const deleteWorkout = (id: string) => {
		setWorkouts((prev) => prev.filter((w) => w.id !== id));
	};

	// ─── Health Metric Actions ───────────────────────────────────────────────────
	const addHealthMetric = (metric: Omit<TH08.HealthMetric, 'id'>) => {
		setHealthMetrics((prev) => [{ ...metric, id: Date.now().toString() }, ...prev]);
	};

	const updateHealthMetric = (id: string, payload: Partial<TH08.HealthMetric>) => {
		setHealthMetrics((prev) => prev.map((m) => (m.id === id ? { ...m, ...payload } : m)));
	};

	const deleteHealthMetric = (id: string) => {
		setHealthMetrics((prev) => prev.filter((m) => m.id !== id));
	};

	// ─── Goal Actions ────────────────────────────────────────────────────────────
	const addGoal = (goal: Omit<TH08.Goal, 'id'>) => {
		setGoals((prev) => [{ ...goal, id: Date.now().toString() }, ...prev]);
	};

	const updateGoal = (id: string, payload: Partial<TH08.Goal>) => {
		setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, ...payload } : g)));
	};

	const deleteGoal = (id: string) => {
		setGoals((prev) => prev.filter((g) => g.id !== id));
	};

	// ─── Exercise Actions ────────────────────────────────────────────────────────
	const addExercise = (exercise: Omit<TH08.Exercise, 'id'>) => {
		setExercises((prev) => [{ ...exercise, id: Date.now().toString() }, ...prev]);
	};

	const updateExercise = (id: string, payload: Partial<TH08.Exercise>) => {
		setExercises((prev) => prev.map((e) => (e.id === id ? { ...e, ...payload } : e)));
	};

	const deleteExercise = (id: string) => {
		setExercises((prev) => prev.filter((e) => e.id !== id));
	};

	return {
		workouts,
		healthMetrics,
		goals,
		exercises,
		addWorkout,
		updateWorkout,
		deleteWorkout,
		addHealthMetric,
		updateHealthMetric,
		deleteHealthMetric,
		addGoal,
		updateGoal,
		deleteGoal,
		addExercise,
		updateExercise,
		deleteExercise,
	};
}
