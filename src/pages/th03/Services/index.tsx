import { Button, Form, Input, InputNumber, message, Modal, Popconfirm, Space, Table } from 'antd';
import React, { useState } from 'react';
import { useModel } from 'umi';

const TrangDichVu: React.FC = () => {
	const { dsDichVu, setDsDichVu } = useModel('booking');
	const [hienModal, setHienModal] = useState(false);
	const [dvDangSua, setDvDangSua] = useState<any>(null);
	const [form] = Form.useForm();

	// Lưu dịch vụ mới hoặc sửa dịch vụ cũ
	const xuLyLuu = async () => {
		const giatri = await form.validateFields();
		if (dvDangSua) {
			setDsDichVu(dsDichVu.map((d) => (d.id === dvDangSua.id ? { ...d, ...giatri } : d)));
		} else {
			setDsDichVu([...dsDichVu, { ...giatri, id: Date.now().toString() }]);
		}
		setHienModal(false);
		message.success('Đã lưu dịch vụ');
	};

	const cot = [
		{ title: 'Tên dịch vụ', dataIndex: 'ten', key: 'ten' },
		{ title: 'Giá (VND)', dataIndex: 'gia', render: (g: number) => g.toLocaleString() },
		{ title: 'Thời gian (phút)', dataIndex: 'thoiGian' },
		{
			title: 'Thao tác',
			render: (_: any, d: any) => (
				<Space>
					<Button
						type='link'
						onClick={() => {
							setDvDangSua(d);
							form.setFieldsValue(d);
							setHienModal(true);
						}}
					>
						Sửa
					</Button>
					<Popconfirm title='Xóa dịch vụ này?' onConfirm={() => setDsDichVu(dsDichVu.filter((x) => x.id !== d.id))}>
						<Button type='link' danger>
							Xóa
						</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<div style={{ padding: 24 }}>
			<Button
				type='primary'
				onClick={() => {
					setDvDangSua(null);
					form.resetFields();
					setHienModal(true);
				}}
			>
				+ Thêm dịch vụ
			</Button>
			<Table dataSource={dsDichVu} columns={cot} rowKey='id' style={{ marginTop: 16 }} />
			<Modal
				title={dvDangSua ? 'Sửa dịch vụ' : 'Thêm dịch vụ'}
				visible={hienModal}
				onOk={xuLyLuu}
				onCancel={() => setHienModal(false)}
			>
				<Form form={form} layout='vertical'>
					<Form.Item name='ten' label='Tên dịch vụ' rules={[{ required: true }]}>
						<Input />
					</Form.Item>
					<Form.Item name='gia' label='Đơn giá (VND)' rules={[{ required: true }]}>
						<InputNumber min={0} style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item name='thoiGian' label='Thời gian thực hiện (phút)' rules={[{ required: true }]}>
						<InputNumber min={1} />
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};

export default TrangDichVu;
