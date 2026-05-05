declare namespace TH08 {
	export interface Workout {
		id: string;
		date: string;
		type: 'Cardio' | 'Strength' | 'Yoga' | 'HIIT' | 'Other';
		duration: number;
		calories: number;
		notes?: string;
		status: 'Completed' | 'Missed';
	}

	export interface HealthMetric {
		id: string;
		date: string;
		weight: number;
		height: number;
		bmi: number;
		heartRate: number;
		sleepHours: number;
	}

	export interface Goal {
		id: string;
		title: string;
		type: 'Weight Loss' | 'Muscle Gain' | 'Endurance' | 'Other';
		targetValue: number;
		currentValue: number;
		deadline: string;
		status: 'In Progress' | 'Achieved' | 'Cancelled';
	}

	export interface Exercise {
		id: string;
		name: string;
		muscleGroup: 'Chest' | 'Back' | 'Legs' | 'Shoulders' | 'Arms' | 'Core' | 'Full Body';
		difficulty: 'Easy' | 'Medium' | 'Hard';
		description: string;
		instructions: string;
		avgCaloriesPerId: number;
	}
}

export type { TH08 };
