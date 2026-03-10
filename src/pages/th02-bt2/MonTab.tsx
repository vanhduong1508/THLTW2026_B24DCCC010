import { Button, Form, Input, Modal, Table } from 'antd';
import { useState } from 'react';
import type { MonHoc } from './types';

export default function MonTab({ mons, setMons }: any) {
	const [open, setOpen] = useState(false);
	const [editing, setEditing] = useState<MonHoc | null>(null);
	const [form] = Form.useForm();

	const submit = (v: any) => {
		if (editing) {
			setMons(mons.map((m: MonHoc) => (m.id === editing.id ? { ...m, ...v } : m)));
		} else {
			setMons([...mons, { id: Date.now().toString(), ...v }]);
		}

		setOpen(false);
		setEditing(null);
		form.resetFields();
	};

	const edit = (r: MonHoc) => {
		setEditing(r);
		form.setFieldsValue(r);
		setOpen(true);
	};

	const del = (id: string) => {
		setMons(mons.filter((m: MonHoc) => m.id !== id));
	};

	return (
		<>
			<Button type='primary' onClick={() => setOpen(true)}>
				Thêm môn
			</Button>

			<Table
				rowKey='id'
				dataSource={mons}
				columns={[
					{ title: 'Mã môn', dataIndex: 'maMon' },
					{ title: 'Tên môn', dataIndex: 'tenMon' },
					{ title: 'Tín chỉ', dataIndex: 'tinChi' },

					{
						title: 'Action',
						render: (_: any, r: MonHoc) => (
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

			<Modal visible={open} footer={null} onCancel={() => setOpen(false)}>
				<Form form={form} layout='vertical' onFinish={submit}>
					<Form.Item name='maMon' label='Mã môn'>
						<Input />
					</Form.Item>

					<Form.Item name='tenMon' label='Tên môn'>
						<Input />
					</Form.Item>

					<Form.Item name='tinChi' label='Tín chỉ'>
						<Input type='number' />
					</Form.Item>

					<Button htmlType='submit' type='primary'>
						Lưu
					</Button>
				</Form>
			</Modal>
		</>
	);
}
