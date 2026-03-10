import { Button, Form, Input, Modal, Table } from 'antd';
import { useState } from 'react';
import type { Khoi } from './types';

export default function KhoiTab({ khois, setKhois }: any) {
	const [open, setOpen] = useState(false);
	const [editing, setEditing] = useState<Khoi | null>(null);
	const [form] = Form.useForm();

	const submit = (v: any) => {
		if (editing) {
			setKhois(khois.map((k: Khoi) => (k.id === editing.id ? { ...k, ten: v.ten } : k)));
		} else {
			setKhois([...khois, { id: Date.now().toString(), ten: v.ten }]);
		}

		setOpen(false);
		setEditing(null);
		form.resetFields();
	};

	const edit = (record: Khoi) => {
		setEditing(record);
		form.setFieldsValue(record);
		setOpen(true);
	};

	const del = (id: string) => {
		setKhois(khois.filter((k: Khoi) => k.id !== id));
	};

	return (
		<>
			<Button type='primary' onClick={() => setOpen(true)}>
				Thêm khối
			</Button>

			<Table
				rowKey='id'
				dataSource={khois}
				columns={[
					{ title: 'Tên', dataIndex: 'ten' },

					{
						title: 'Action',
						render: (_: any, r: Khoi) => (
							<>
								<Button onClick={() => edit(r)}>Sửa</Button>
								<Button danger onClick={() => del(r.id)}>
									Xóa
								</Button>
							</>
						),
					},
				]}
			/>

			<Modal visible={open} onCancel={() => setOpen(false)} footer={null}>
				<Form form={form} onFinish={submit} layout='vertical'>
					<Form.Item name='ten' label='Tên khối' rules={[{ required: true }]}>
						<Input />
					</Form.Item>

					<Button htmlType='submit' type='primary'>
						Lưu
					</Button>
				</Form>
			</Modal>
		</>
	);
}
