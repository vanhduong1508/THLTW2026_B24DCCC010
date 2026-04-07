/* eslint-disable react/jsx-key */
import { DeleteOutlined, DollarOutlined, FieldTimeOutlined, GlobalOutlined } from '@ant-design/icons';
import {
	Alert,
	Button,
	Card,
	Col,
	DatePicker,
	Divider,
	List,
	Popconfirm,
	Row,
	Space,
	Statistic,
	Tag,
	Typography,
} from 'antd';
import moment from 'moment';
import { useMemo } from 'react';
import { useModel } from 'umi';
import styles from './index.less';

const { Title, Text } = Typography;

const LichTrinh = () => {
	const { itineraryItems, removeItineraryItem, updateItemOrder, summaryInfo } = useModel('th06.itinerary');
	const { destinations } = useModel('th06.destinations');

	const groupedDays = useMemo(() => {
		const d: Record<string, any[]> = {};
		itineraryItems.forEach((item: any) => {
			if (!d[item.date]) d[item.date] = [];

			const dest = destinations.find((x) => x.id === item.destinationId);
			if (dest) {
				d[item.date].push({ ...item, dest });
			}
		});

		Object.keys(d).forEach((key) => {
			d[key].sort((a, b) => a.order - b.order);
		});

		return d;
	}, [itineraryItems, destinations]);

	const handleDateChange = (itemId: string, newDateString: string) => {
		updateItemOrder(itemId, newDateString, 999);
	};

	const calculateTravelTime = (id1: string, id2: string) => {
		if (id1 === id2) return 0;
		const num1 = parseInt(id1.replace(/\D/g, '')) || 0;
		const num2 = parseInt(id2.replace(/\D/g, '')) || 0;
		return Math.max(1, ((num1 + num2) % 4) + 1);
	};

	return (
		<div className={styles.container}>
			<div className={styles.header}>
				<Title level={2}>Lịch trình chuyến đi</Title>
				<Text type='secondary'>Sắp xếp các điểm đến theo từng ngày một cách hợp lý.</Text>
			</div>

			<Row gutter={[24, 24]}>
				<Col xs={24} md={16} lg={16}>
					<Card title='Các điểm đến trong lịch trình'>
						{Object.keys(groupedDays).length === 0 ? (
							<div style={{ textAlign: 'center', padding: 40 }}>
								<Text type='secondary'>Chưa có điểm đến nào. Hãy sang trang Khám Phá để thêm mới.</Text>
							</div>
						) : (
							Object.keys(groupedDays)
								.sort()
								.map((dateStr, dayIndex, sortedDates) => {
									const items = groupedDays[dateStr];
									const prevDateStr = dayIndex > 0 ? sortedDates[dayIndex - 1] : null;
									const prevDayItems = prevDateStr ? groupedDays[prevDateStr] : [];
									const lastItemPrevDay = prevDayItems.length > 0 ? prevDayItems[prevDayItems.length - 1] : null;
									const firstItemCurrentDay = items.length > 0 ? items[0] : null;

									const crossDayTravelTime =
										lastItemPrevDay && firstItemCurrentDay
											? calculateTravelTime(lastItemPrevDay.destinationId, firstItemCurrentDay.destinationId)
											: 0;

									return (
										<div key={dateStr} className={styles.dayGroup}>
											{crossDayTravelTime > 0 && (
												<div
													style={{
														marginBottom: 16,
														marginTop: dayIndex > 0 ? -16 : 0,
														textAlign: 'center',
														color: '#fa8c16',
														fontSize: 13,
														background: '#fff2e8',
														padding: '6px 16px',
														borderRadius: 20,
														display: 'inline-block',
														left: '50%',
														position: 'relative',
														transform: 'translateX(-50%)',
														border: '1px dashed #ffd8bf',
													}}
												>
													<Space>
														<FieldTimeOutlined />
														<span>
															Di chuyển đón ngày {moment(dateStr).format('DD/MM')}: ~ {crossDayTravelTime} giờ
														</span>
													</Space>
												</div>
											)}
											<div className={styles.dayTitle}>
												<Title level={4}>Ngày {moment(dateStr).format('DD/MM/YYYY')}</Title>
											</div>
											<List
												itemLayout='horizontal'
												dataSource={items}
												renderItem={(item, index) => {
													const prevItem = index > 0 ? items[index - 1] : null;
													const travelTime = prevItem
														? calculateTravelTime(prevItem.destinationId, item.destinationId)
														: 0;

													return (
														<div key={item.id}>
															{index > 0 && (
																<div
																	style={{
																		margin: '8px 0',
																		color: '#1890ff',
																		fontSize: 13,
																		borderLeft: '2px dashed #91d5ff',
																		marginLeft: 40,
																		paddingLeft: 24,
																		height: 30,
																		display: 'flex',
																		alignItems: 'center',
																	}}
																>
																	<Space>
																		<FieldTimeOutlined />
																		<span>Di chuyển: ~ {travelTime} giờ</span>
																	</Space>
																</div>
															)}
															<List.Item
																actions={[
																	<DatePicker
																		size='small'
																		value={moment(item.date)}
																		onChange={(_, inputDateStr) => handleDateChange(item.id, inputDateStr)}
																		style={{ width: 130 }}
																		allowClear={false}
																	/>,
																	<Popconfirm
																		title='Bạn muốn xoá điểm đến này khỏi lịch trình?'
																		onConfirm={() => removeItineraryItem(item.id)}
																	>
																		<Button type='text' danger icon={<DeleteOutlined />} />
																	</Popconfirm>,
																]}
																className={styles.itineraryItem}
															>
																<List.Item.Meta
																	avatar={
																		<img
																			src={item.dest.image}
																			style={{ width: 80, height: 60, borderRadius: 8, objectFit: 'cover' }}
																		/>
																	}
																	title={<Text strong>{item.dest.name}</Text>}
																	description={
																		<Space size='middle' className={styles.itemMeta}>
																			<span>
																				<FieldTimeOutlined /> Mất {item.dest.visitTime} giờ ở đây
																			</span>
																			<span>
																				<DollarOutlined />{' '}
																				{(
																					item.dest.costs.food +
																					item.dest.costs.travel +
																					item.dest.costs.stay
																				).toLocaleString('vi-VN')}{' '}
																				đ
																			</span>
																			<Tag color='cyan'>{item.dest.type}</Tag>
																		</Space>
																	}
																/>
															</List.Item>
														</div>
													);
												}}
											/>
										</div>
									);
								})
						)}
					</Card>
				</Col>

				<Col xs={24} md={8} lg={8}>
					<Card title='Tóm tắt hành trình' className={styles.summaryCard}>
						{summaryInfo.isOverBudget && (
							<Alert message='Cảnh báo vượt ngân sách!' type='error' showIcon style={{ marginBottom: 16 }} />
						)}
						<Row gutter={[16, 16]}>
							<Col span={12}>
								<Statistic title='Tổng ngân sách' value={summaryInfo.maxBudget} suffix='đ' />
							</Col>
							<Col span={12}>
								<Statistic
									title='Tổng chi phí'
									value={summaryInfo.totalCost}
									suffix='đ'
									valueStyle={{ color: summaryInfo.isOverBudget ? '#cf1322' : '#3f8600' }}
								/>
							</Col>
						</Row>
						<Divider />
						<Space direction='vertical' style={{ width: '100%' }}>
							<div className={styles.summaryRow}>
								<Text type='secondary'>Ăn uống</Text>
								<Text strong>{summaryInfo.totalFood.toLocaleString('vi-VN')} đ</Text>
							</div>
							<div className={styles.summaryRow}>
								<Text type='secondary'>Lưu trú</Text>
								<Text strong>{summaryInfo.totalStay.toLocaleString('vi-VN')} đ</Text>
							</div>
							<div className={styles.summaryRow}>
								<Text type='secondary'>Di chuyển</Text>
								<Text strong>{summaryInfo.totalTravel.toLocaleString('vi-VN')} đ</Text>
							</div>
						</Space>
						<Divider />
						<Row gutter={[16, 16]}>
							<Col span={12}>
								<Statistic
									title='Tổng thời gian'
									value={summaryInfo.totalVisitTime}
									suffix=' giờ'
									prefix={<FieldTimeOutlined />}
								/>
							</Col>
							<Col span={12}>
								<Statistic title='Số địa điểm' value={itineraryItems.length} prefix={<GlobalOutlined />} />
							</Col>
						</Row>
					</Card>
				</Col>
			</Row>
		</div>
	);
};

export default LichTrinh;
