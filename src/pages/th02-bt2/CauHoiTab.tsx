import { Button, Form, Input, Modal, Select, Table } from 'antd';
import { useState } from 'react';

export default function CauHoiTab({ questions, setQuestions, mons, khois }: any) {
	const [open, setOpen] = useState(false);
	const [editing, setEditing] = useState<any>(null);
	const [search, setSearch] = useState('');
	const [form] = Form.useForm();

	const submit = (v: any) => {
		if (editing) {
			setQuestions(questions.map((q: any) => (q.id === editing.id ? { ...q, ...v } : q)));
		} else {
			setQuestions([...questions, { id: Date.now().toString(), ...v }]);
		}

		setOpen(false);
		setEditing(null);
	};

	const filtered = questions.filter((q: any) => q.noiDung.toLowerCase().includes(search.toLowerCase()));

	return (
		<>
			<Input placeholder='Search câu hỏi' onChange={(e) => setSearch(e.target.value)} style={{ marginBottom: 20 }} />

			<Button type='primary' onClick={() => setOpen(true)}>
				Thêm câu hỏi
			</Button>

			<Table
				rowKey='id'
				dataSource={filtered}
				columns={[
					{ title: 'Môn', dataIndex: 'monHoc' },
					{ title: 'Khối', dataIndex: 'khoi' },
					{ title: 'Nội dung', dataIndex: 'noiDung' },
					{ title: 'Mức độ', dataIndex: 'mucDo' },
				]}
			/>

			<Modal visible={open} footer={null} onCancel={() => setOpen(false)}>
				<Form form={form} layout='vertical' onFinish={submit}>
					<Form.Item name='monHoc' label='Môn'>
						<Select options={mons.map((m: any) => ({ value: m.tenMon }))} />
					</Form.Item>

					<Form.Item name='khoi' label='Khối'>
						<Select options={khois.map((k: any) => ({ value: k.ten }))} />
					</Form.Item>

					<Form.Item name='noiDung' label='Nội dung'>
						<Input.TextArea />
					</Form.Item>

					<Form.Item name='mucDo' label='Mức độ'>
						<Select options={[{ value: 'Dễ' }, { value: 'Trung bình' }, { value: 'Khó' }, { value: 'Rất khó' }]} />
					</Form.Item>

					<Button htmlType='submit' type='primary'>
						Lưu
					</Button>
				</Form>
			</Modal>
		</>
	);
}
