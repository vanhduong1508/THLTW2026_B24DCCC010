import type { TH06 } from '@/models/th06/typing';
import { DollarOutlined, GlobalOutlined, SolutionOutlined, StarOutlined } from '@ant-design/icons';
import { Card, Col, Divider, Row, Statistic, Typography } from 'antd';
import { useMemo } from 'react';
import Chart from 'react-apexcharts';
import { useModel } from 'umi';
import styles from './index.less';

const { Title, Text } = Typography;

const AdminThongKe = () => {
	const { destinations } = useModel('th06.destinations') as { destinations: TH06.DiemDen[] };
	const { itineraryItems } = useModel('th06.itinerary') as { itineraryItems: TH06.LichTrinhItem[] };

	const totalDestinations = destinations.length;
	const avgRating = destinations.reduce((sum, d) => sum + d.rating, 0) / (totalDestinations || 1);

	const destByType = useMemo(() => {
		const counts: Record<string, number> = {};
		destinations.forEach((d) => {
			counts[d.type] = (counts[d.type] || 0) + 1;
		});
		return counts;
	}, [destinations]);

	const popularDests = useMemo(() => {
		const counts: Record<string, number> = {};
		itineraryItems.forEach((i: TH06.LichTrinhItem) => {
			counts[i.destinationId] = (counts[i.destinationId] || 0) + 1;
		});
		return destinations
			.map((d: TH06.DiemDen) => ({
				name: d.name,
				visitCount: counts[d.id] || 0,
			}))
			.sort((a, b) => b.visitCount - a.visitCount)
			.slice(0, 5);
	}, [itineraryItems, destinations]);

	const revenueStats = useMemo(() => {
		return {
			food: destinations.reduce(
				(s, d: TH06.DiemDen) => s + d.costs.food * (popularDests.find((p) => p.name === d.name)?.visitCount || 0),
				0,
			),
			stay: destinations.reduce(
				(s, d: TH06.DiemDen) => s + d.costs.stay * (popularDests.find((p) => p.name === d.name)?.visitCount || 0),
				0,
			),
			travel: destinations.reduce(
				(s, d: TH06.DiemDen) => s + d.costs.travel * (popularDests.find((p) => p.name === d.name)?.visitCount || 0),
				0,
			),
		};
	}, [destinations, popularDests]);

	const typeChartOptions = {
		chart: { type: 'pie' as const },
		labels: Object.keys(destByType),
		theme: { palette: 'palette1' },
	};
	const typeChartSeries = Object.values(destByType);

	const popChartOptions = {
		chart: { type: 'bar' as const },
		xaxis: { categories: popularDests.map((x) => x.name) },
		plotOptions: { bar: { borderRadius: 4, horizontal: true } },
		colors: ['#1890ff'],
	};
	const popChartSeries = [{ name: 'Lượt thêm vào HT', data: popularDests.map((x) => x.visitCount) }];

	const revChartOptions = {
		chart: { type: 'donut' as const },
		labels: ['Ăn uống', 'Lưu trú', 'Di chuyển'],
		colors: ['#ff9c6e', '#69c0ff', '#b37feb'],
	};
	const revChartSeries = [revenueStats.food, revenueStats.stay, revenueStats.travel];

	return (
		<div className={styles.container}>
			<div className={styles.header}>
				<Title level={2}>Báo cáo Thống kê</Title>
				<Text type='secondary'>Tổng quan về số liệu hoạt động và các điểm đến.</Text>
			</div>

			<Row gutter={[24, 24]}>
				<Col xs={24} sm={12} md={6}>
					<Card>
						<Statistic
							title='Tổng số điểm đến'
							value={totalDestinations}
							prefix={<GlobalOutlined style={{ color: '#1890ff' }} />}
						/>
					</Card>
				</Col>
				<Col xs={24} sm={12} md={6}>
					<Card>
						<Statistic
							title='Điểm đánh giá TB'
							value={avgRating.toFixed(1)}
							suffix='/ 5.0'
							prefix={<StarOutlined style={{ color: '#faad14' }} />}
						/>
					</Card>
				</Col>
				<Col xs={24} sm={12} md={6}>
					<Card>
						<Statistic
							title='Lượt tạo lịch trình'
							value={842}
							prefix={<SolutionOutlined style={{ color: '#52c41a' }} />}
						/>
					</Card>
				</Col>
				<Col xs={24} sm={12} md={6}>
					<Card>
						<Statistic
							title='DT Ước tính'
							value={((revenueStats.food + revenueStats.stay + revenueStats.travel) / 1000000).toFixed(1)}
							suffix='Tr'
							prefix={<DollarOutlined style={{ color: '#722ed1' }} />}
						/>
					</Card>
				</Col>
			</Row>

			<Divider />

			<Row gutter={[24, 24]}>
				<Col xs={24} lg={12}>
					<Card title='Phân bố Loại hình Điểm đến' style={{ height: '100%' }}>
						<Chart options={typeChartOptions} series={typeChartSeries} type='pie' height={300} />
					</Card>
				</Col>
				<Col xs={24} lg={12}>
					<Card title='Dòng tiền chi tiêu ước tính (Tổng)' style={{ height: '100%' }}>
						<Chart options={revChartOptions} series={revChartSeries} type='donut' height={300} />
					</Card>
				</Col>
			</Row>

			<Row gutter={[24, 24]} style={{ marginTop: 24 }}>
				<Col span={24}>
					<Card title='Top 5 Điểm đến phổ biến nhất (Dựa trên Hành trình người dùng)'>
						<Chart options={popChartOptions} series={popChartSeries} type='bar' height={350} />
					</Card>
				</Col>
			</Row>
		</div>
	);
};

export default AdminThongKe;
