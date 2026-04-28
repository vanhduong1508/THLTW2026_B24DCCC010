import { CalendarOutlined, FireOutlined, HistoryOutlined, TrophyOutlined } from '@ant-design/icons';
import { Card, Col, Row, Statistic, Timeline, Typography } from 'antd';
import moment from 'moment';
import React, { useMemo } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useModel } from 'umi';

const { Title, Text } = Typography;

const Dashboard: React.FC = () => {
	const { workouts, healthMetrics, goals } = useModel('th08.fitness' as any);

	const stats = useMemo(() => {
		const currentMonth = moment().month();
		const monthWorkouts = workouts.filter((w: { date: moment.MomentInput }) => moment(w.date).month() === currentMonth);
		const totalCalories = monthWorkouts.reduce((sum: any, w: { calories: any }) => sum + w.calories, 0);

		let streak = 0;
		const uniqueDates: string[] = [...new Set<string>(workouts.map((w: any) => w.date))].sort().reverse();
		let checkDate = moment().startOf('day');
		for (const date of uniqueDates) {
			if (moment(date).isSame(checkDate, 'day')) {
				streak++;
				checkDate = checkDate.clone().subtract(1, 'day');
			} else if (moment(date).isBefore(checkDate, 'day')) {
				break;
			}
		}

		const completedGoals = goals.filter((g: { status: string }) => g.status === 'Achieved').length;
		const goalPercent = goals.length > 0 ? Math.round((completedGoals / goals.length) * 100) : 0;

		return { monthWorkouts: monthWorkouts.length, totalCalories, streak, goalPercent };
	}, [workouts, goals]);

	const barChartData = useMemo(() => {
		const counts = [0, 0, 0, 0];
		workouts.forEach((w: { date: moment.MomentInput }) => {
			const day = moment(w.date).date();
			const weekIdx = Math.min(Math.floor((day - 1) / 7), 3);
			counts[weekIdx]++;
		});
		return {
			series: [{ name: 'Số buổi tập', data: counts }],
			options: {
				chart: { type: 'bar' as const, toolbar: { show: false } },
				xaxis: { categories: ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4'] },
				colors: ['#1890ff'],
				plotOptions: { bar: { borderRadius: 4 } },
				title: { text: 'Số buổi tập theo tuần' },
			},
		};
	}, [workouts]);

	const lineChartData = useMemo(() => {
		const sorted = [...healthMetrics].sort((a, b) => moment(a.date).unix() - moment(b.date).unix());
		return {
			series: [{ name: 'Cân nặng (kg)', data: sorted.map((m) => m.weight) }],
			options: {
				chart: { type: 'line' as const, toolbar: { show: false } },
				xaxis: { categories: sorted.map((m) => moment(m.date).format('DD/MM')) },
				stroke: { curve: 'smooth' as const, width: 2 },
				markers: { size: 4 },
				colors: ['#f5222d'],
				title: { text: 'Thay đổi cân nặng' },
			},
		};
	}, [healthMetrics]);

	const recentWorkouts = useMemo(
		() => [...workouts].sort((a, b) => moment(b.date).unix() - moment(a.date).unix()).slice(0, 5),
		[workouts],
	);

	return (
		<div style={{ padding: 24 }}>
			<Title level={2} style={{ marginBottom: 24 }}>
				Dashboard Sức Khỏe
			</Title>

			<Row gutter={[16, 16]}>
				<Col xs={24} sm={12} lg={6}>
					<Card bordered={false} style={{ background: '#e6f7ff', borderRadius: 8 }}>
						<Statistic
							title='Buổi tập tháng này'
							value={stats.monthWorkouts}
							prefix={<CalendarOutlined />}
							valueStyle={{ color: '#1890ff' }}
						/>
					</Card>
				</Col>
				<Col xs={24} sm={12} lg={6}>
					<Card bordered={false} style={{ background: '#fff7e6', borderRadius: 8 }}>
						<Statistic
							title='Calo đã đốt'
							value={stats.totalCalories}
							prefix={<FireOutlined />}
							suffix='kcal'
							valueStyle={{ color: '#fa8c16' }}
						/>
					</Card>
				</Col>
				<Col xs={24} sm={12} lg={6}>
					<Card bordered={false} style={{ background: '#f6ffed', borderRadius: 8 }}>
						<Statistic
							title='Chuỗi ngày tập (Streak)'
							value={stats.streak}
							prefix={<HistoryOutlined />}
							suffix='ngày'
							valueStyle={{ color: '#52c41a' }}
						/>
					</Card>
				</Col>
				<Col xs={24} sm={12} lg={6}>
					<Card bordered={false} style={{ background: '#fff1f0', borderRadius: 8 }}>
						<Statistic
							title='Mục tiêu hoàn thành'
							value={stats.goalPercent}
							prefix={<TrophyOutlined />}
							suffix='%'
							valueStyle={{ color: '#f5222d' }}
						/>
					</Card>
				</Col>
			</Row>

			<Row gutter={[16, 16]} style={{ marginTop: 24 }}>
				<Col xs={24} lg={12}>
					<Card title='Phân bổ tập luyện theo tuần'>
						<ReactApexChart options={barChartData.options} series={barChartData.series} type='bar' height={300} />
					</Card>
				</Col>
				<Col xs={24} lg={12}>
					<Card title='Theo dõi cân nặng'>
						<ReactApexChart options={lineChartData.options} series={lineChartData.series} type='line' height={300} />
					</Card>
				</Col>
			</Row>

			<Row style={{ marginTop: 24 }}>
				<Col span={24}>
					<Card title='5 buổi tập gần nhất'>
						<Timeline mode='left'>
							{recentWorkouts.map((w) => (
								<Timeline.Item
									key={w.id}
									color={w.status === 'Completed' ? 'green' : 'red'}
									label={moment(w.date).format('DD/MM/YYYY')}
								>
									<Text strong>{w.type}</Text> — {w.duration} phút ({w.calories} kcal)
									{w.notes && (
										<>
											<br />
											<Text type='secondary'>{w.notes}</Text>
										</>
									)}
								</Timeline.Item>
							))}
						</Timeline>
					</Card>
				</Col>
			</Row>
		</div>
	);
};

export default Dashboard;
