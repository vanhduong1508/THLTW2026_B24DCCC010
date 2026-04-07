import type { TH06 } from '@/models/th06/typing';
import { DeleteOutlined, EditOutlined, PlusOutlined, StarFilled } from '@ant-design/icons';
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
	Typography,
} from 'antd';
import { useState } from 'react';
import { useModel } from 'umi';
import styles from './index.less';

const { Title, Text } = Typography;
const { Option } = Select;

const AdminDiemDen = () => {
	const { destinations, addDestination, updateDestination, deleteDestination } = useModel('th06.destinations');
	const [isModalVisible, setIsModalVisible] = useState(false);
	const [editingId, setEditingId] = useState<string | null>(null);
	const [form] = Form.useForm();

	const handleAdd = () => {
		setEditingId(null);
		form.resetFields();
		setIsModalVisible(true);
	};

	const handleEdit = (record: TH06.DiemDen) => {
		setEditingId(record.id);
		form.setFieldsValue({
			...record,
			costFood: record.costs.food,
			costStay: record.costs.stay,
			costTravel: record.costs.travel,
		});
		setIsModalVisible(true);
	};

	const handleDelete = (id: string) => {
		deleteDestination(id);
		message.success('Đã xoá điểm đến');
	};

	const handleModalOk = () => {
		form
			.validateFields()
			.then((values) => {
				const payload = {
					name: values.name,
					type: values.type,
					description: values.description,
					image: values.image,
					rating: values.rating,
					visitTime: values.visitTime,
					costs: {
						food: values.costFood,
						stay: values.costStay,
						travel: values.costTravel,
					},
				};

				if (editingId) {
					updateDestination(editingId, payload);
					message.success('Đã cập nhật điểm đến');
				} else {
					addDestination(payload as any);
					message.success('Đã thêm điểm đến mới');
				}
				setIsModalVisible(false);
			})
			.catch((info) => {
				console.log('Validate Failed:', info);
			});
	};

	const columns = [
		{
			title: 'Tên địa điểm',
			dataIndex: 'name',
			key: 'name',
			render: (text: string, record: TH06.DiemDen) => (
				<Space>
					<img src={record.image} alt={text} style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 4 }} />
					<Text strong>{text}</Text>
				</Space>
			),
		},
		{
			title: 'Loại hình',
			dataIndex: 'type',
			key: 'type',
			render: (type: string) => {
				let color = 'default';
				if (type === 'Biển') color = 'blue';
				if (type === 'Núi') color = 'green';
				if (type === 'Thành phố') color = 'purple';
				if (type === 'Văn hóa') color = 'orange';
				return <Tag color={color}>{type}</Tag>;
			},
		},
		{
			title: 'Đánh giá',
			dataIndex: 'rating',
			key: 'rating',
			render: (rating: number) => (
				<Text strong type='warning'>
					{rating} <StarFilled style={{ color: '#faad14' }} />
				</Text>
			),
		},
		{
			title: 'Thời gian tham quan',
			dataIndex: 'visitTime',
			key: 'visitTime',
			render: (t: number) => `${t} giờ`,
		},
		{
			title: 'Chi phí ước tính',
			key: 'totalCost',
			render: (_: any, record: TH06.DiemDen) => {
				const total = record.costs.food + record.costs.stay + record.costs.travel;
				return <Text strong>{total.toLocaleString('vi-VN')} đ</Text>;
			},
		},
		{
			title: 'Hành động',
			key: 'action',
			render: (_: any, record: TH06.DiemDen) => (
				<Space size='middle'>
					<Button type='primary' ghost icon={<EditOutlined />} onClick={() => handleEdit(record)}>
						Sửa
					</Button>
					<Popconfirm title='Bạn có chắc xoá?' onConfirm={() => handleDelete(record.id)}>
						<Button danger icon={<DeleteOutlined />}>
							Xoá
						</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<div className={styles.container}>
			<div className={styles.header}>
				<Title level={2}>Quản lý Điểm đến (Admin)</Title>
			</div>

			<Card>
				<div style={{ marginBottom: 16, display: 'flex', justifyContent: 'flex-end' }}>
					<Button type='primary' icon={<PlusOutlined />} onClick={handleAdd}>
						Thêm điểm đến mới
					</Button>
				</div>
				<Table
					columns={columns}
					dataSource={destinations}
					rowKey='id'
					pagination={{ pageSize: 5 }}
					scroll={{ x: 'max-content' }}
				/>
			</Card>

			<Modal
				title={editingId ? 'Sửa điểm đến' : 'Thêm điểm đến mới'}
				visible={isModalVisible}
				onOk={handleModalOk}
				onCancel={() => setIsModalVisible(false)}
				width={800}
				okText='Lưu'
				cancelText='Hủy'
			>
				<Form form={form} layout='vertical'>
					<Row gutter={16}>
						<Col span={12}>
							<Form.Item name='name' label='Tên điểm đến' rules={[{ required: true, message: 'Vui lòng nhập tên!' }]}>
								<Input />
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item name='type' label='Loại hình' rules={[{ required: true }]}>
								<Select>
									<Option value='Biển'>Biển</Option>
									<Option value='Núi'>Núi</Option>
									<Option value='Thành phố'>Thành phố</Option>
									<Option value='Văn hóa'>Văn hóa</Option>
									<Option value='Khác'>Khác</Option>
								</Select>
							</Form.Item>
						</Col>
					</Row>

					<Row gutter={16}>
						<Col span={12}>
							<Form.Item name='rating' label='Đánh giá (0-5 sao)' rules={[{ required: true }]}>
								<InputNumber min={0} max={5} step={0.1} style={{ width: '100%' }} />
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item name='visitTime' label='Thời gian tham quan (giờ)' rules={[{ required: true }]}>
								<InputNumber min={1} style={{ width: '100%' }} />
							</Form.Item>
						</Col>
					</Row>

					<Form.Item name='image' label='URL Hình ảnh' rules={[{ required: true }]}>
						<Input placeholder='https://...' />
					</Form.Item>

					<Form.Item name='description' label='Mô tả'>
						<Input.TextArea rows={3} />
					</Form.Item>

					<Title level={5}>Chi phí dự kiến (VNĐ)</Title>
					<Row gutter={16}>
						<Col span={8}>
							<Form.Item name='costFood' label='Ăn uống' rules={[{ required: true }]}>
								<InputNumber
									style={{ width: '100%' }}
									formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
								/>
							</Form.Item>
						</Col>
						<Col span={8}>
							<Form.Item name='costStay' label='Lưu trú' rules={[{ required: true }]}>
								<InputNumber
									style={{ width: '100%' }}
									formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
								/>
							</Form.Item>
						</Col>
						<Col span={8}>
							<Form.Item name='costTravel' label='Di chuyển' rules={[{ required: true }]}>
								<InputNumber
									style={{ width: '100%' }}
									formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
								/>
							</Form.Item>
						</Col>
					</Row>
				</Form>
			</Modal>
		</div>
	);
};

export default AdminDiemDen;
