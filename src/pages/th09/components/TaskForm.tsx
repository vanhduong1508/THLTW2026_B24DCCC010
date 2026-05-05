import type { TH09 } from '@/models/th09/typing';
import { DatePicker, Form, Input, Modal, Select } from 'antd';
import moment from 'moment';
import React, { useEffect } from 'react';

interface TaskFormProps {
	visible: boolean;
	onCancel: () => void;
	onSubmit: (values: any) => void;
	initialValues?: TH09.Task | null;
}

const TaskForm: React.FC<TaskFormProps> = ({ visible, onCancel, onSubmit, initialValues }) => {
	const [form] = Form.useForm();

	useEffect(() => {
		if (visible) {
			if (initialValues) {
				form.setFieldsValue({
					...initialValues,
					deadline: initialValues.deadline ? moment(initialValues.deadline) : null,
				});
			} else {
				form.resetFields();
			}
		}
	}, [visible, initialValues, form]);

	const handleOk = () => {
		form.validateFields().then((values) => {
			onSubmit({
				...values,
				deadline: values.deadline ? values.deadline.format('YYYY-MM-DD') : null,
			});
		});
	};

	return (
		<Modal
			title={initialValues ? 'Chỉnh sửa công việc' : 'Thêm công việc mới'}
			visible={visible}
			onOk={handleOk}
			onCancel={onCancel}
			destroyOnClose
		>
			<Form form={form} layout='vertical'>
				<Form.Item
					name='name'
					label='Tên công việc'
					rules={[{ required: true, message: 'Vui lòng nhập tên công việc!' }]}
				>
					<Input placeholder='Nhập tên công việc' />
				</Form.Item>

				<Form.Item name='description' label='Mô tả'>
					<Input.TextArea rows={3} placeholder='Nhập mô tả' />
				</Form.Item>

				<Form.Item name='deadline' label='Deadline' rules={[{ required: true, message: 'Vui lòng chọn deadline!' }]}>
					<DatePicker style={{ width: '100%' }} format='YYYY-MM-DD' />
				</Form.Item>

				<Form.Item
					name='priority'
					label='Mức độ ưu tiên'
					rules={[{ required: true, message: 'Vui lòng chọn mức độ ưu tiên!' }]}
					initialValue='Medium'
				>
					<Select>
						<Select.Option value='High'>Cao</Select.Option>
						<Select.Option value='Medium'>Trung bình</Select.Option>
						<Select.Option value='Low'>Thấp</Select.Option>
					</Select>
				</Form.Item>

				<Form.Item name='tag' label='Tag (Thẻ)'>
					<Input placeholder='Ví dụ: Frontend, Design...' />
				</Form.Item>

				{!initialValues && (
					<Form.Item name='status' label='Trạng thái' initialValue='To Do' hidden>
						<Input />
					</Form.Item>
				)}
			</Form>
		</Modal>
	);
};

export default TaskForm;
