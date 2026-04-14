import TinyEditor from '@/components/TinyEditor';
import { useModel } from '@@/plugin-model/useModel';
import { DeleteOutlined, EditOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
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
	Table,
	Tag,
	Tooltip,
	Typography,
} from 'antd';
import { useMemo, useState } from 'react';
import styles from './index.less';

const { Title, Text } = Typography;
const { Option } = Select;

const KTGK = () => {
	const { courses, instructors, addCourse, updateCourse, deleteCourse } = useModel('quanLyKhoaHoc' as any);

	const [searchText, setSearchText] = useState('');
	const [filterInstructor, setFilterInstructor] = useState<string | undefined>(undefined);
	const [filterStatus, setFilterStatus] = useState<string | undefined>(undefined);

	const [isModalVisible, setIsModalVisible] = useState(false);
	const [editingId, setEditingId] = useState<string | null>(null);
	const [form] = Form.useForm();

	const filteredCourses = useMemo(() => {
		return courses.filter((c: any) => {
			const matchId = c.id.toLowerCase().includes(searchText.toLowerCase());
			const matchName = c.name.toLowerCase().includes(searchText.toLowerCase());
			const matchInstructor = filterInstructor ? c.instructorId === filterInstructor : true;
			const matchStatus = filterStatus ? c.status === filterStatus : true;
			return matchId || (matchName && matchInstructor && matchStatus);
		});
	}, [courses, searchText, filterInstructor, filterStatus]);

	const handleAdd = () => {
		setEditingId(null);
		form.resetFields();
		setIsModalVisible(true);
	};

	const handleEdit = (record: any) => {
		setEditingId(record.id);
		form.setFieldsValue({
			...record,
		});
		setIsModalVisible(true);
	};

	const handleDelete = (record: any) => {
		if (record.studentCount > 0) {
			message.error('Không thể xóa khóa học đã có học viên!');
			return;
		}
		deleteCourse(record.id);
		message.success('Đã xoá khóa học');
	};

	const handleModalOk = () => {
		form
			.validateFields()
			.then((values) => {
				const payload = {
					name: values.name,
					instructorId: values.instructorId,
					studentCount: values.studentCount || 0,
					description: values.description,
					status: values.status,
				};

				if (editingId) {
					updateCourse(editingId, payload);
					message.success('Đã cập nhật khóa học');
				} else {
					addCourse(payload);
					message.success('Đã thêm khóa học mới');
				}
				setIsModalVisible(false);
			})
			.catch((info) => {
				console.log('Validate Failed:', info);
			});
	};

	const columns = [
		{
			title: 'ID',
			dataIndex: 'id',
			key: 'id',
			render: (text: string) => <Text strong>{text}</Text>,
		},
		{
			title: 'Tên khóa học',
			dataIndex: 'name',
			key: 'name',
		},
		{
			title: 'Giảng viên',
			dataIndex: 'instructorId',
			key: 'instructorId',
			render: (id: string) => {
				const instructor = instructors.find((i: any) => i.id === id);
				return instructor ? instructor.name : id;
			},
		},
		{
			title: 'Số lượng HV',
			dataIndex: 'studentCount',
			key: 'studentCount',
			sorter: (a: any, b: any) => a.studentCount - b.studentCount,
		},
		{
			title: 'Trạng thái',
			dataIndex: 'status',
			key: 'status',
			render: (status: string) => {
				let color = 'default';
				let label = status;
				if (status === 'OPEN') {
					color = 'green';
					label = 'Đang mở';
				}
				if (status === 'ENDED') {
					color = 'red';
					label = 'Đã kết thúc';
				}
				if (status === 'PAUSED') {
					color = 'orange';
					label = 'Tạm dừng';
				}
				return <Tag color={color}>{label}</Tag>;
			},
		},
		{
			title: 'Hành động',
			key: 'action',
			render: (_: any, record: any) => {
				const canDelete = record.studentCount === 0;

				return (
					<Space size='middle'>
						<Button type='primary' ghost icon={<EditOutlined />} onClick={() => handleEdit(record)}>
							Sửa
						</Button>
						{canDelete ? (
							<Popconfirm title='Bạn có chắc xoá khóa học này?' onConfirm={() => handleDelete(record)}>
								<Button danger icon={<DeleteOutlined />}>
									Xoá
								</Button>
							</Popconfirm>
						) : (
							<Tooltip title='Chỉ cho phép xóa khi chưa có học viên'>
								<Button danger icon={<DeleteOutlined />} disabled>
									Xoá
								</Button>
							</Tooltip>
						)}
					</Space>
				);
			},
		},
	];

	return (
		<div className={styles.container}>
			<div className={styles.header}>
				<Title level={2}>Quản lý Khóa học Online</Title>
				<Button type='primary' icon={<PlusOutlined />} onClick={handleAdd} size='large'>
					Thêm khóa học
				</Button>
			</div>

			<Card className={styles.filterCard} bordered={false}>
				<Row gutter={16} align='middle'>
					<Col span={8}>
						<Input
							placeholder='Tìm kiếm khóa học...'
							prefix={<SearchOutlined />}
							value={searchText}
							onChange={(e) => setSearchText(e.target.value)}
							allowClear
						/>
					</Col>
					<Col span={6}>
						<Select
							placeholder='Lọc theo Giảng viên'
							style={{ width: '100%' }}
							allowClear
							value={filterInstructor}
							onChange={setFilterInstructor}
						>
							{instructors.map((i: any) => (
								<Option key={i.id} value={i.id}>
									{i.name}
								</Option>
							))}
						</Select>
					</Col>
					<Col span={6}>
						<Select
							placeholder='Lọc theo Trạng thái'
							style={{ width: '100%' }}
							allowClear
							value={filterStatus}
							onChange={setFilterStatus}
						>
							<Option value='OPEN'>Đang mở</Option>
							<Option value='ENDED'>Đã kết thúc</Option>
							<Option value='PAUSED'>Tạm dừng</Option>
						</Select>
					</Col>
				</Row>
			</Card>

			<Card className={styles.tableCard} bordered={false}>
				<Table
					columns={columns}
					dataSource={filteredCourses}
					rowKey='id'
					pagination={{ pageSize: 10 }}
					scroll={{ x: 'max-content' }}
				/>
			</Card>

			<Modal
				title={editingId ? 'Sửa khóa học' : 'Thêm khóa học mới'}
				visible={isModalVisible}
				onOk={handleModalOk}
				onCancel={() => setIsModalVisible(false)}
				width={800}
				okText='Lưu'
				cancelText='Hủy'
				destroyOnClose
			>
				<Form form={form} layout='vertical' preserve={false}>
					<Row gutter={16}>
						<Col span={12}>
							<Form.Item
								name='name'
								label='Tên khóa học'
								rules={[
									{ required: true, message: 'Vui lòng nhập tên khóa học!' },
									{ max: 100, message: 'Tên khóa học tối đa 100 ký tự!' },
									{
										validator: (_, value) => {
											if (!value) return Promise.resolve();
											const isExist = courses.find(
												(c: any) => c.name.trim().toLowerCase() === value.trim().toLowerCase() && c.id !== editingId,
											);
											if (isExist) {
												return Promise.reject(new Error('Tên khóa học đã tồn tại!'));
											}
											return Promise.resolve();
										},
									},
								]}
							>
								<Input />
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item
								name='instructorId'
								label='Giảng viên'
								rules={[{ required: true, message: 'Vui lòng chọn giảng viên!' }]}
							>
								<Select placeholder='Chọn giảng viên'>
									{instructors.map((i: any) => (
										<Option key={i.id} value={i.id}>
											{i.name}
										</Option>
									))}
								</Select>
							</Form.Item>
						</Col>
					</Row>

					<Row gutter={16}>
						<Col span={12}>
							<Form.Item
								name='studentCount'
								label='Số lượng học viên'
								rules={[{ required: true, message: 'Vui lòng nhập số lượng!' }]}
								initialValue={0}
							>
								<InputNumber min={0} style={{ width: '100%' }} />
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item
								name='status'
								label='Trạng thái'
								rules={[{ required: true, message: 'Vui lòng chọn trạng thái!' }]}
								initialValue={'OPEN'}
							>
								<Select>
									<Option value='OPEN'>Đang mở</Option>
									<Option value='ENDED'>Đã kết thúc</Option>
									<Option value='PAUSED'>Tạm dừng</Option>
								</Select>
							</Form.Item>
						</Col>
					</Row>

					<Form.Item name='description' label='Mô tả khóa học'>
						<TinyEditor height={200} />
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};

export default KTGK;
