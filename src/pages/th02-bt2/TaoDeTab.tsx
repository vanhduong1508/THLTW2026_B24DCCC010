import { Button, Form, Input, message, Select } from 'antd';

export default function TaoDeTab({ questions, mons, setExams }: any) {
	const create = (v: any) => {
		const easy = questions.filter((q: any) => q.mucDo === 'Dễ');
		const medium = questions.filter((q: any) => q.mucDo === 'Trung bình');
		const hard = questions.filter((q: any) => q.mucDo === 'Khó');

		if (easy.length < v.easy || medium.length < v.medium || hard.length < v.hard) {
			message.error('Không đủ câu hỏi');
			return;
		}

		const exam = [...easy.slice(0, v.easy), ...medium.slice(0, v.medium), ...hard.slice(0, v.hard)];

		setExams((prev: any) => [...prev, { id: Date.now(), ...v, cauHoi: exam }]);

		message.success('Tạo đề thành công');
	};

	return (
		<Form layout='inline' onFinish={create}>
			<Form.Item name='monHoc'>
				<Select style={{ width: 200 }} options={mons.map((m: any) => ({ value: m.tenMon }))} />
			</Form.Item>

			<Form.Item name='easy'>
				<Input type='number' placeholder='Dễ' />
			</Form.Item>

			<Form.Item name='medium'>
				<Input type='number' placeholder='Trung bình' />
			</Form.Item>

			<Form.Item name='hard'>
				<Input type='number' placeholder='Khó' />
			</Form.Item>

			<Button type='primary' htmlType='submit'>
				Tạo đề
			</Button>
		</Form>
	);
}
