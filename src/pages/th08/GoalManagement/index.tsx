import type { TH08 } from '@/models/th08/typing';
import { CalendarOutlined, DeleteOutlined, FlagOutlined, PlusOutlined } from '@ant-design/icons';
import {
	Button,
	Card,
	Col,
	DatePicker,
	Drawer,
	Form,
	Input,
	InputNumber,
	message,
	Popconfirm,
	Progress,
	Row,
	Segmented,
	Select,
	Space,
	Tag,
	Typography,
} from 'antd';
import moment from 'moment';
import { useState } from 'react';
import { useModel } from 'umi';

const { Title, Text } = Typography;

const GOAL_TYPES: TH08.Goal['type'][] = ['Weight Loss', 'Muscle Gain', 'Endurance', 'Other'];
const GOAL_TYPE_LABELS: Record<TH08.Goal['type'], string> = {
	'Weight Loss': 'Giảm cân',
	'Muscle Gain': 'Tăng cơ',
	Endurance: 'Cải thiện sức bền',
	Other: 'Khác',
};

const calcPercent = (goal: TH08.Goal) => {
	if (goal.status === 'Achieved') return 100;
	if (goal.targetValue === 0) return 0;
	if (goal.type === 'Weight Loss') {
		const diff = Math.abs(goal.currentValue - goal.targetValue);
		return Math.max(0, Math.min(99, Math.round((1 / (1 + diff / 5)) * 100)));
	}
	return Math.min(100, Math.round((goal.currentValue / goal.targetValue) * 100));
};

const GoalManagement = () => {
	const { goals, addGoal, updateGoal, deleteGoal } = useModel('th08.fitness' as any);
	const [isDrawerVisible, setIsDrawerVisible] = useState(false);
	const [filterStatus, setFilterStatus] = useState('Tất cả');
	const [form] = Form.useForm();

	const onFinish = (values: any) => {
		const payload: Omit<TH08.Goal, 'id'> = {
			...values,
			currentValue: 0,
			deadline: values.deadline.format('YYYY-MM-DD'),
			status: 'In Progress',
		};
		addGoal(payload);
		message.success('Thêm mục tiêu thành công');
		setIsDrawerVisible(false);
		form.resetFields();
	};

	const handleUpdateValue = (id: string, value: number) => {
		const goal = goals.find((g: any) => g.id === id);
		if (!goal) return;
		const isAchieved = goal.type === 'Weight Loss' ? value <= goal.targetValue : value >= goal.targetValue;
		updateGoal(id, {
			currentValue: value,
			status: isAchieved ? 'Achieved' : 'In Progress',
		});
	};

	const STATUS_FILTERS = ['Tất cả', 'In Progress', 'Achieved', 'Cancelled'];
	const STATUS_LABELS: Record<string, string> = {
		'Tất cả': 'Tất cả',
		'In Progress': 'Đang thực hiện',
		Achieved: 'Đã đạt',
		Cancelled: 'Đã hủy',
	};

	const filteredGoals = filterStatus === 'Tất cả' ? goals : goals.filter((g: any) => g.status === filterStatus);

	const statusTagColor = (status: TH08.Goal['status']) => {
		if (status === 'Achieved') return 'success';
		if (status === 'Cancelled') return 'error';
		return 'processing';
	};

	return (
		<div style={{ padding: 24 }}>
			<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
				<Title level={2} style={{ margin: 0 }}>
					Quản Lý Mục Tiêu
				</Title>
				<Button type='primary' icon={<PlusOutlined />} onClick={() => setIsDrawerVisible(true)}>
					Thêm mục tiêu
				</Button>
			</div>

			<div style={{ marginBottom: 24 }}>
				<Segmented
					options={STATUS_FILTERS.map((s) => ({ label: STATUS_LABELS[s], value: s }))}
					value={filterStatus}
					onChange={(val) => setFilterStatus(val as string)}
				/>
			</div>

			<Row gutter={[16, 16]}>
				{filteredGoals.map((goal: any) => (
					<Col xs={24} sm={12} lg={8} key={goal.id}>
						<Card
							hoverable
							actions={[
								<Popconfirm
									key='delete'
									title='Bạn có chắc chắn muốn xóa mục tiêu này?'
									onConfirm={() => {
										deleteGoal(goal.id);
										message.success('Đã xóa mục tiêu');
									}}
								>
									<DeleteOutlined style={{ color: '#ff4d4f' }} />
								</Popconfirm>,
							]}
						>
							<div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
								<Tag color='blue'>{GOAL_TYPE_LABELS[goal.type as TH08.Goal['type']]}</Tag>
								<Tag color={statusTagColor(goal.status)}>{STATUS_LABELS[goal.status] ?? goal.status}</Tag>
							</div>

							<Title level={4} style={{ marginBottom: 4 }}>
								{goal.title}
							</Title>

							<div style={{ marginBottom: 12 }}>
								<Text type='secondary'>
									<CalendarOutlined style={{ marginRight: 4 }} />
									Hạn chót: {moment(goal.deadline).format('DD/MM/YYYY')}
								</Text>
							</div>

							<div style={{ marginBottom: 12 }}>
								<Text strong>Tiến độ: {calcPercent(goal)}%</Text>
								<Progress
									percent={calcPercent(goal)}
									status={goal.status === 'Achieved' ? 'success' : goal.status === 'Cancelled' ? 'exception' : 'active'}
									style={{ marginTop: 4 }}
								/>
							</div>

							<Space align='center'>
								<FlagOutlined />
								<Text>Hiện tại:</Text>
								<InputNumber
									size='small'
									value={goal.currentValue}
									step={0.5}
									onChange={(val) => handleUpdateValue(goal.id, val ?? 0)}
									style={{ width: 80 }}
									disabled={goal.status === 'Cancelled'}
								/>
								<Text type='secondary'>/ {goal.targetValue}</Text>
							</Space>
						</Card>
					</Col>
				))}
			</Row>

			<Drawer
				title='Thêm mục tiêu mới'
				width={400}
				onClose={() => {
					setIsDrawerVisible(false);
					form.resetFields();
				}}
				visible={isDrawerVisible}
				bodyStyle={{ paddingBottom: 80 }}
			>
				<Form form={form} layout='vertical' onFinish={onFinish}>
					<Form.Item name='title' label='Tên mục tiêu' rules={[{ required: true }]}>
						<Input placeholder='VD: Giảm 5kg cân nặng' />
					</Form.Item>
					<Form.Item name='type' label='Loại mục tiêu' rules={[{ required: true }]}>
						<Select>
							{GOAL_TYPES.map((t) => (
								<Select.Option key={t} value={t}>
									{GOAL_TYPE_LABELS[t]}
								</Select.Option>
							))}
						</Select>
					</Form.Item>
					<Form.Item name='targetValue' label='Giá trị mục tiêu' rules={[{ required: true }]}>
						<InputNumber style={{ width: '100%' }} step={0.5} />
					</Form.Item>
					<Form.Item name='deadline' label='Hạn chót' rules={[{ required: true }]}>
						<DatePicker style={{ width: '100%' }} disabledDate={(d) => d && d.isBefore(moment(), 'day')} />
					</Form.Item>
					<Form.Item style={{ marginBottom: 0 }}>
						<Button type='primary' htmlType='submit' block>
							Tạo mục tiêu
						</Button>
					</Form.Item>
				</Form>
			</Drawer>
		</div>
	);
};

export default GoalManagement;
