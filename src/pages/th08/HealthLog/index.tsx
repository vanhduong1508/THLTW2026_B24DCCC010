import type { TH08 } from '@/models/th08/typing';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import {
	Button,
	Card,
	Col,
	DatePicker,
	Form,
	InputNumber,
	message,
	Modal,
	Popconfirm,
	Row,
	Space,
	Table,
	Tag,
	Typography,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import moment from 'moment';
import { useState } from 'react';
import { useModel } from 'umi';

const { Title } = Typography;

const getBMITag = (bmi: number) => {
	if (bmi < 18.5) return <Tag color='blue'>Thiếu cân</Tag>;
	if (bmi < 25) return <Tag color='green'>Bình thường</Tag>;
	if (bmi < 30) return <Tag color='warning'>Thừa cân</Tag>;
	return <Tag color='error'>Béo phì</Tag>;
};

const calcBMI = (weight: number, height: number) => {
	if (!weight || !height) return 0;
	const h = height / 100;
	return parseFloat((weight / (h * h)).toFixed(1));
};

const HealthLog = () => {
	const { healthMetrics, addHealthMetric, updateHealthMetric, deleteHealthMetric } = useModel('th08.fitness' as any);
	const [isModalVisible, setIsModalVisible] = useState(false);
	const [editingId, setEditingId] = useState<string | null>(null);
	const [form] = Form.useForm();

	const openModal = (metric?: TH08.HealthMetric) => {
		if (metric) {
			setEditingId(metric.id);
			form.setFieldsValue({ ...metric, date: moment(metric.date) });
		} else {
			setEditingId(null);
			form.resetFields();
			form.setFieldsValue({ date: moment() });
		}
		setIsModalVisible(true);
	};

	const onFinish = (values: any) => {
		const bmi = calcBMI(values.weight, values.height);
		const payload = { ...values, date: values.date.format('YYYY-MM-DD'), bmi };
		if (editingId) {
			updateHealthMetric(editingId, payload);
			message.success('Cập nhật chỉ số thành công');
		} else {
			addHealthMetric(payload);
			message.success('Thêm chỉ số thành công');
		}
		setIsModalVisible(false);
	};

	const columns: ColumnsType<TH08.HealthMetric> = [
		{
			title: 'Ngày',
			dataIndex: 'date',
			key: 'date',
			render: (text: string) => moment(text).format('DD/MM/YYYY'),
			sorter: (a, b) => moment(a.date).unix() - moment(b.date).unix(),
			defaultSortOrder: 'descend',
		},
		{ title: 'Cân nặng (kg)', dataIndex: 'weight', key: 'weight', sorter: (a, b) => a.weight - b.weight },
		{ title: 'Chiều cao (cm)', dataIndex: 'height', key: 'height' },
		{
			title: 'BMI',
			dataIndex: 'bmi',
			key: 'bmi',
			render: (bmi: number) => (
				<Space>
					<span>{bmi}</span>
					{getBMITag(bmi)}
				</Space>
			),
		},
		{ title: 'Nhịp tim (bpm)', dataIndex: 'heartRate', key: 'heartRate' },
		{
			title: 'Giờ ngủ',
			dataIndex: 'sleepHours',
			key: 'sleepHours',
			render: (val: number) => `${val}h`,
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
							deleteHealthMetric(record.id);
							message.success('Đã xóa chỉ số');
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
						Nhật Ký Chỉ Số Sức Khỏe
					</Title>
				}
				extra={
					<Button type='primary' icon={<PlusOutlined />} onClick={() => openModal()}>
						Thêm chỉ số
					</Button>
				}
			>
				<Table columns={columns} dataSource={healthMetrics} rowKey='id' pagination={{ pageSize: 10 }} />
			</Card>

			<Modal
				title={editingId ? 'Sửa chỉ số sức khỏe' : 'Thêm chỉ số mới'}
				visible={isModalVisible}
				onCancel={() => setIsModalVisible(false)}
				footer={null}
				destroyOnClose
			>
				<Form form={form} layout='vertical' onFinish={onFinish}>
					<Form.Item name='date' label='Ngày ghi nhận' rules={[{ required: true }]}>
						<DatePicker style={{ width: '100%' }} />
					</Form.Item>
					<Row gutter={16}>
						<Col span={12}>
							<Form.Item name='weight' label='Cân nặng (kg)' rules={[{ required: true }]}>
								<InputNumber min={1} step={0.1} style={{ width: '100%' }} />
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item name='height' label='Chiều cao (cm)' rules={[{ required: true }]}>
								<InputNumber min={50} max={250} style={{ width: '100%' }} />
							</Form.Item>
						</Col>
					</Row>
					<Row gutter={16}>
						<Col span={12}>
							<Form.Item name='heartRate' label='Nhịp tim (bpm)' rules={[{ required: true }]}>
								<InputNumber min={30} max={220} style={{ width: '100%' }} />
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item name='sleepHours' label='Giờ ngủ' rules={[{ required: true }]}>
								<InputNumber min={0} max={24} step={0.5} style={{ width: '100%' }} />
							</Form.Item>
						</Col>
					</Row>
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

export default HealthLog;
