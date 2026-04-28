import type { TH08 } from '@/models/th08/typing';
import { DeleteOutlined, EditOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import {
	Button,
	Card,
	Col,
	DatePicker,
	Form,
	Input,
	InputNumber,
	message,
	Modal,
	Popconfirm,
	Row,
	Select,
	Space,
	Table,
	Tag,
	Typography,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import moment from 'moment';
import React, { useState } from 'react';
import { useModel } from 'umi';

const { RangePicker } = DatePicker;
const { Title } = Typography;

const WorkoutLog: React.FC = () => {
	const { workouts, addWorkout, updateWorkout, deleteWorkout } = useModel('th08.fitness' as any);
	const [isModalVisible, setIsModalVisible] = useState(false);
	const [editingId, setEditingId] = useState<string | null>(null);
	const [searchText, setSearchText] = useState('');
	const [filterType, setFilterType] = useState<string | undefined>(undefined);
	const [dateRange, setDateRange] = useState<[moment.Moment, moment.Moment] | null>(null);
	const [form] = Form.useForm();

	const openModal = (workout?: TH08.Workout) => {
		if (workout) {
			setEditingId(workout.id);
			form.setFieldsValue({ ...workout, date: moment(workout.date) });
		} else {
			setEditingId(null);
			form.resetFields();
			form.setFieldsValue({ date: moment(), status: 'Completed' });
		}
		setIsModalVisible(true);
	};

	const handleCancel = () => {
		setIsModalVisible(false);
		form.resetFields();
	};

	const onFinish = (values: any) => {
		const payload = { ...values, date: values.date.format('YYYY-MM-DD') };
		if (editingId) {
			updateWorkout(editingId, payload);
			message.success('Cập nhật buổi tập thành công');
		} else {
			addWorkout(payload);
			message.success('Thêm buổi tập thành công');
		}
		setIsModalVisible(false);
	};

	const filteredWorkouts = workouts.filter((w: { type: string; notes: string; date: moment.MomentInput }) => {
		const matchSearch =
			w.type.toLowerCase().includes(searchText.toLowerCase()) ||
			(w.notes && w.notes.toLowerCase().includes(searchText.toLowerCase()));
		const matchType = !filterType || w.type === filterType;
		const matchDate =
			!dateRange ||
			(moment(w.date).isSameOrAfter(dateRange[0], 'day') && moment(w.date).isSameOrBefore(dateRange[1], 'day'));
		return matchSearch && matchType && matchDate;
	});

	const columns: ColumnsType<TH08.Workout> = [
		{
			title: 'Ngày',
			dataIndex: 'date',
			key: 'date',
			render: (text: string) => moment(text).format('DD/MM/YYYY'),
			sorter: (a, b) => moment(a.date).unix() - moment(b.date).unix(),
			defaultSortOrder: 'descend',
		},
		{
			title: 'Loại bài tập',
			dataIndex: 'type',
			key: 'type',
			render: (type: string) => {
				const colors: Record<string, string> = {
					Cardio: 'blue',
					Strength: 'volcano',
					Yoga: 'green',
					HIIT: 'purple',
					Other: 'default',
				};
				return <Tag color={colors[type]}>{type}</Tag>;
			},
		},
		{
			title: 'Thời lượng (phút)',
			dataIndex: 'duration',
			key: 'duration',
			sorter: (a, b) => a.duration - b.duration,
		},
		{
			title: 'Calo đốt',
			dataIndex: 'calories',
			key: 'calories',
			render: (val: number) => `${val} kcal`,
			sorter: (a, b) => a.calories - b.calories,
		},
		{
			title: 'Ghi chú',
			dataIndex: 'notes',
			key: 'notes',
			ellipsis: true,
		},
		{
			title: 'Trạng thái',
			dataIndex: 'status',
			key: 'status',
			render: (status: string) => (
				<Tag color={status === 'Completed' ? 'success' : 'error'}>
					{status === 'Completed' ? 'Hoàn thành' : 'Bỏ lỡ'}
				</Tag>
			),
		},
		{
			title: 'Thao tác',
			key: 'action',
			width: 100,
			render: (_, record) => (
				<Space>
					<Button size='small' icon={<EditOutlined />} onClick={() => openModal(record)} />
					<Popconfirm
						title='Bạn có chắc chắn muốn xóa?'
						onConfirm={() => {
							deleteWorkout(record.id);
							message.success('Đã xóa buổi tập');
						}}
					>
						<Button size='small' icon={<DeleteOutlined />} danger />
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<div style={{ padding: 24 }}>
			<Card
				title={
					<Title level={3} style={{ margin: 0 }}>
						Nhật Ký Tập Luyện
					</Title>
				}
				extra={
					<Button type='primary' icon={<PlusOutlined />} onClick={() => openModal()}>
						Thêm buổi tập
					</Button>
				}
			>
				<Space style={{ marginBottom: 16 }} wrap>
					<Input
						placeholder='Tìm kiếm bài tập...'
						prefix={<SearchOutlined />}
						value={searchText}
						onChange={(e) => setSearchText(e.target.value)}
						style={{ width: 220 }}
						allowClear
					/>
					<Select
						placeholder='Loại bài tập'
						allowClear
						style={{ width: 150 }}
						value={filterType}
						onChange={(val) => setFilterType(val)}
					>
						{['Cardio', 'Strength', 'Yoga', 'HIIT', 'Other'].map((t) => (
							<Select.Option key={t} value={t}>
								{t}
							</Select.Option>
						))}
					</Select>
					<RangePicker onChange={(dates: any) => setDateRange(dates)} />
				</Space>

				<Table
					columns={columns}
					dataSource={filteredWorkouts}
					rowKey='id'
					pagination={{ pageSize: 10, showSizeChanger: false }}
				/>
			</Card>

			<Modal
				title={editingId ? 'Sửa buổi tập' : 'Thêm buổi tập mới'}
				visible={isModalVisible}
				onCancel={handleCancel}
				footer={null}
				destroyOnClose
			>
				<Form form={form} layout='vertical' onFinish={onFinish}>
					<Form.Item name='date' label='Ngày tập' rules={[{ required: true, message: 'Chọn ngày tập' }]}>
						<DatePicker style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item name='type' label='Loại bài tập' rules={[{ required: true, message: 'Chọn loại bài tập' }]}>
						<Select>
							{['Cardio', 'Strength', 'Yoga', 'HIIT', 'Other'].map((t) => (
								<Select.Option key={t} value={t}>
									{t}
								</Select.Option>
							))}
						</Select>
					</Form.Item>
					<Row gutter={16}>
						<Col span={12}>
							<Form.Item name='duration' label='Thời lượng (phút)' rules={[{ required: true }]}>
								<InputNumber min={1} style={{ width: '100%' }} />
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item name='calories' label='Calo đốt' rules={[{ required: true }]}>
								<InputNumber min={0} style={{ width: '100%' }} />
							</Form.Item>
						</Col>
					</Row>
					<Form.Item name='status' label='Trạng thái' rules={[{ required: true }]}>
						<Select>
							<Select.Option value='Completed'>Hoàn thành</Select.Option>
							<Select.Option value='Missed'>Bỏ lỡ</Select.Option>
						</Select>
					</Form.Item>
					<Form.Item name='notes' label='Ghi chú'>
						<Input.TextArea rows={3} />
					</Form.Item>
					<Form.Item style={{ marginBottom: 0 }}>
						<Button type='primary' htmlType='submit' block>
							{editingId ? 'Lưu thay đổi' : 'Thêm mới'}
						</Button>
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};

export default WorkoutLog;
