import { CheckCircleOutlined, ExclamationCircleOutlined } from '@ant-design/icons';
import { Alert, Button, Card, Col, Divider, InputNumber, Progress, Row, Space, Statistic, Typography } from 'antd';
import React, { useState } from 'react';
import { useModel } from 'umi';
import styles from './index.less';

const { Title, Text } = Typography;

const NganSach: React.FC = () => {
	const { budget, setMaxBudget, summaryInfo } = useModel('th06.itinerary');
	const [editBudget, setEditBudget] = useState<number>(budget.maxBudget);

	const handleSaveBudget = () => {
		setMaxBudget(editBudget);
	};

	// Calculate percentages
	const foodPercent = summaryInfo.maxBudget > 0 ? (summaryInfo.totalFood / summaryInfo.maxBudget) * 100 : 0;
	const stayPercent = summaryInfo.maxBudget > 0 ? (summaryInfo.totalStay / summaryInfo.maxBudget) * 100 : 0;
	const travelPercent = summaryInfo.maxBudget > 0 ? (summaryInfo.totalTravel / summaryInfo.maxBudget) * 100 : 0;
	const totalPercent = summaryInfo.maxBudget > 0 ? (summaryInfo.totalCost / summaryInfo.maxBudget) * 100 : 0;

	return (
		<div className={styles.container}>
			<div className={styles.header}>
				<Title level={2}>Quản lý ngân sách</Title>
				<Text type='secondary'>Theo dõi chi tiêu để đảm bảo bạn luôn trong kiểm soát.</Text>
			</div>

			<Row gutter={[24, 24]}>
				<Col xs={24} md={8}>
					<Card title='Thiết lập ngân sách' className={styles.setupCard}>
						<Space direction='vertical' style={{ width: '100%' }} size='large'>
							<div>
								<Text type='secondary' style={{ display: 'block', marginBottom: 8 }}>
									Ngân sách dự kiến tối đa (VNĐ)
								</Text>
								<Space>
									<InputNumber
										style={{ width: 200 }}
										value={editBudget}
										onChange={(val) => setEditBudget(val as number)}
										formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
										step={100000}
										min={0}
									/>
									<Button type='primary' onClick={handleSaveBudget}>
										Lưu
									</Button>
								</Space>
							</div>

							<Divider />

							<Row gutter={16}>
								<Col span={12}>
									<Statistic title='Ngân sách hiện tại' value={summaryInfo.maxBudget} suffix='đ' />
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

							<Statistic
								title='Còn lại'
								value={Math.max(summaryInfo.maxBudget - summaryInfo.totalCost, 0)}
								suffix='đ'
							/>
						</Space>
					</Card>
				</Col>

				<Col xs={24} md={16}>
					<Card title='Phân bổ ngân sách' className={styles.chartCard}>
						{summaryInfo.isOverBudget ? (
							<Alert
								message='Bạn đã chi tiêu vượt quá ngân sách dự kiến!'
								showIcon
								type='error'
								icon={<ExclamationCircleOutlined />}
								style={{ marginBottom: 24 }}
							/>
						) : (
							<Alert
								message='Ngân sách của bạn đang ở mức an toàn.'
								showIcon
								type='success'
								icon={<CheckCircleOutlined />}
								style={{ marginBottom: 24 }}
							/>
						)}

						<div className={styles.progressSection}>
							<div className={styles.progressTitle}>
								<Text strong>Tổng quan chi tiêu ({totalPercent.toFixed(1)}%)</Text>
							</div>
							<Progress
								percent={Number(totalPercent.toFixed(1))}
								status={summaryInfo.isOverBudget ? 'exception' : 'active'}
								strokeColor={{
									'0%': '#108ee9',
									'100%': summaryInfo.isOverBudget ? '#f5222d' : '#87d068',
								}}
							/>
						</div>

						<Divider />

						<Row gutter={[32, 32]}>
							<Col span={8} style={{ textAlign: 'center' }}>
								<Progress type='circle' percent={Number(foodPercent.toFixed(1))} strokeColor='#ff9c6e' />
								<div style={{ marginTop: 16 }}>
									<Text strong style={{ display: 'block' }}>
										Ăn uống
									</Text>
									<Text type='secondary'>{summaryInfo.totalFood.toLocaleString('vi-VN')} đ</Text>
								</div>
							</Col>
							<Col span={8} style={{ textAlign: 'center' }}>
								<Progress type='circle' percent={Number(stayPercent.toFixed(1))} strokeColor='#69c0ff' />
								<div style={{ marginTop: 16 }}>
									<Text strong style={{ display: 'block' }}>
										Lưu trú
									</Text>
									<Text type='secondary'>{summaryInfo.totalStay.toLocaleString('vi-VN')} đ</Text>
								</div>
							</Col>
							<Col span={8} style={{ textAlign: 'center' }}>
								<Progress type='circle' percent={Number(travelPercent.toFixed(1))} strokeColor='#b37feb' />
								<div style={{ marginTop: 16 }}>
									<Text strong style={{ display: 'block' }}>
										Di chuyển
									</Text>
									<Text type='secondary'>{summaryInfo.totalTravel.toLocaleString('vi-VN')} đ</Text>
								</div>
							</Col>
						</Row>
					</Card>
				</Col>
			</Row>
		</div>
	);
};

export default NganSach;
