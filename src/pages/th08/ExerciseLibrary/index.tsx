import type { TH08 } from '@/models/th08/typing';
import { DeleteOutlined, EditOutlined, InfoCircleOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import {
	Button,
	Card,
	Col,
	Form,
	Input,
	InputNumber,
	message,
	Modal,
	Popconfirm,
	Row,
	Select,
	Space,
	Tag,
	Typography,
} from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';

const { Title, Text, Paragraph } = Typography;

const MUSCLE_GROUPS: TH08.Exercise['muscleGroup'][] = [
	'Chest',
	'Back',
	'Legs',
	'Shoulders',
	'Arms',
	'Core',
	'Full Body',
];

const DIFFICULTY_LABELS: Record<TH08.Exercise['difficulty'], string> = {
	Easy: 'Dễ',
	Medium: 'Trung bình',
	Hard: 'Khó',
};

const DIFFICULTY_COLORS: Record<TH08.Exercise['difficulty'], string> = {
	Easy: 'green',
	Medium: 'orange',
	Hard: 'red',
};

const getDifficultyTag = (difficulty: TH08.Exercise['difficulty']) => (
	<Tag color={DIFFICULTY_COLORS[difficulty]}>{DIFFICULTY_LABELS[difficulty]}</Tag>
);

const ExerciseLibrary = () => {
	const { exercises, addExercise, updateExercise, deleteExercise } = useModel('th08.fitness' as any);
	const [isFormModalVisible, setIsFormModalVisible] = useState(false);
	const [isDetailVisible, setIsDetailVisible] = useState(false);
	const [editingId, setEditingId] = useState<string | null>(null);
	const [viewingExercise, setViewingExercise] = useState<TH08.Exercise | null>(null);
	const [searchText, setSearchText] = useState('');
	const [filterMuscle, setFilterMuscle] = useState<string | undefined>(undefined);
	const [filterDifficulty, setFilterDifficulty] = useState<string | undefined>(undefined);
	const [form] = Form.useForm();

	const openFormModal = (exercise?: TH08.Exercise) => {
		if (exercise) {
			setEditingId(exercise.id);
			form.setFieldsValue(exercise);
		} else {
			setEditingId(null);
			form.resetFields();
		}
		setIsFormModalVisible(true);
	};

	const onFinish = (values: any) => {
		if (editingId) {
			updateExercise(editingId, values);
			message.success('Cập nhật bài tập thành công');
		} else {
			addExercise(values as Omit<TH08.Exercise, 'id'>);
			message.success('Thêm bài tập thành công');
		}
		setIsFormModalVisible(false);
	};

	const filteredExercises = exercises.filter((e: any) => {
		const matchSearch = e.name.toLowerCase().includes(searchText.toLowerCase());
		const matchMuscle = !filterMuscle || e.muscleGroup === filterMuscle;
		const matchDiff = !filterDifficulty || e.difficulty === filterDifficulty;
		return matchSearch && matchMuscle && matchDiff;
	});

	return (
		<div style={{ padding: 24 }}>
			<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
				<Title level={2} style={{ margin: 0 }}>
					Thư Viện Bài Tập
				</Title>
				<Button type='primary' icon={<PlusOutlined />} onClick={() => openFormModal()}>
					Thêm bài tập
				</Button>
			</div>

			<Space style={{ marginBottom: 24 }} wrap>
				<Input
					placeholder='Tìm tên bài tập...'
					prefix={<SearchOutlined />}
					value={searchText}
					onChange={(e) => setSearchText(e.target.value)}
					style={{ width: 240 }}
					allowClear
				/>
				<Select
					placeholder='Nhóm cơ'
					allowClear
					style={{ width: 150 }}
					value={filterMuscle}
					onChange={(val) => setFilterMuscle(val)}
				>
					{MUSCLE_GROUPS.map((m) => (
						<Select.Option key={m} value={m}>
							{m}
						</Select.Option>
					))}
				</Select>
				<Select
					placeholder='Mức độ'
					allowClear
					style={{ width: 130 }}
					value={filterDifficulty}
					onChange={(val) => setFilterDifficulty(val)}
				>
					{(['Easy', 'Medium', 'Hard'] as TH08.Exercise['difficulty'][]).map((d) => (
						<Select.Option key={d} value={d}>
							{DIFFICULTY_LABELS[d]}
						</Select.Option>
					))}
				</Select>
			</Space>

			<Row gutter={[16, 16]}>
				{filteredExercises.map((ex: any) => (
					<Col xs={24} sm={12} lg={8} key={ex.id}>
						<Card
							hoverable
							actions={[
								<InfoCircleOutlined
									key='info'
									title='Xem chi tiết'
									onClick={() => {
										setViewingExercise(ex);
										setIsDetailVisible(true);
									}}
								/>,
								<EditOutlined key='edit' onClick={() => openFormModal(ex)} />,
								<Popconfirm
									key='delete'
									title='Xóa bài tập này?'
									onConfirm={() => {
										deleteExercise(ex.id);
										message.success('Đã xóa bài tập');
									}}
								>
									<DeleteOutlined style={{ color: '#ff4d4f' }} />
								</Popconfirm>,
							]}
						>
							<Space style={{ marginBottom: 8 }}>
								<Tag color='purple'>{ex.muscleGroup}</Tag>
								{getDifficultyTag(ex.difficulty)}
							</Space>
							<Card.Meta
								title={ex.name}
								description={
									<div>
										<Paragraph ellipsis={{ rows: 2 }} style={{ marginBottom: 4 }}>
											{ex.description}
										</Paragraph>
										<Text type='secondary'>{ex.avgCaloriesPerId} kcal/giờ</Text>
									</div>
								}
							/>
						</Card>
					</Col>
				))}
				{filteredExercises.length === 0 && (
					<Col span={24}>
						<Card>
							<div style={{ textAlign: 'center', padding: 40 }}>
								<Text type='secondary'>Không tìm thấy bài tập nào</Text>
							</div>
						</Card>
					</Col>
				)}
			</Row>

			{/* Form Modal – Add / Edit */}
			<Modal
				title={editingId ? 'Sửa bài tập' : 'Thêm bài tập mới'}
				visible={isFormModalVisible}
				onCancel={() => setIsFormModalVisible(false)}
				footer={null}
				width={620}
				destroyOnClose
			>
				<Form form={form} layout='vertical' onFinish={onFinish}>
					<Row gutter={16}>
						<Col span={12}>
							<Form.Item name='name' label='Tên bài tập' rules={[{ required: true }]}>
								<Input />
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item name='muscleGroup' label='Nhóm cơ' rules={[{ required: true }]}>
								<Select>
									{MUSCLE_GROUPS.map((m) => (
										<Select.Option key={m} value={m}>
											{m}
										</Select.Option>
									))}
								</Select>
							</Form.Item>
						</Col>
					</Row>
					<Row gutter={16}>
						<Col span={12}>
							<Form.Item name='difficulty' label='Mức độ khó' rules={[{ required: true }]}>
								<Select>
									{(['Easy', 'Medium', 'Hard'] as TH08.Exercise['difficulty'][]).map((d) => (
										<Select.Option key={d} value={d}>
											{DIFFICULTY_LABELS[d]}
										</Select.Option>
									))}
								</Select>
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item name='avgCaloriesPerId' label='Calo trung bình/giờ' rules={[{ required: true }]}>
								<InputNumber min={0} style={{ width: '100%' }} />
							</Form.Item>
						</Col>
					</Row>
					<Form.Item name='description' label='Mô tả ngắn' rules={[{ required: true }]}>
						<Input.TextArea rows={2} />
					</Form.Item>
					<Form.Item name='instructions' label='Hướng dẫn thực hiện' rules={[{ required: true }]}>
						<Input.TextArea rows={5} placeholder='Mô tả từng bước thực hiện...' />
					</Form.Item>
					<Form.Item style={{ marginBottom: 0 }}>
						<Button type='primary' htmlType='submit' block>
							{editingId ? 'Cập nhật' : 'Thêm mới'}
						</Button>
					</Form.Item>
				</Form>
			</Modal>

			{/* Detail Modal */}
			<Modal
				title={viewingExercise?.name}
				visible={isDetailVisible}
				onCancel={() => setIsDetailVisible(false)}
				footer={<Button onClick={() => setIsDetailVisible(false)}>Đóng</Button>}
				width={700}
			>
				{viewingExercise && (
					<div>
						<Space style={{ marginBottom: 16 }}>
							<Tag color='purple'>{viewingExercise.muscleGroup}</Tag>
							{getDifficultyTag(viewingExercise.difficulty)}
							<Tag color='gold'>{viewingExercise.avgCaloriesPerId} kcal/giờ</Tag>
						</Space>
						<Title level={5}>Mô tả</Title>
						<Paragraph>{viewingExercise.description}</Paragraph>
						<Title level={5}>Hướng dẫn thực hiện</Title>
						<Paragraph style={{ whiteSpace: 'pre-wrap' }}>{viewingExercise.instructions}</Paragraph>
					</div>
				)}
			</Modal>
		</div>
	);
};

export default ExerciseLibrary;
