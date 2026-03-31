import { DatePicker, Form, Input, Modal, Switch } from 'antd';
import moment from 'moment';
import { useEffect } from 'react';
import { useModel } from 'umi';
// import { Editor } from '@tinymce/tinymce-react'; // Maybe skip Tinymce to avoid key issues if not configured, or use plain TextArea for now, but requirement said HTML. We can use Input.TextArea with markdown/html or integrate TinyMCE. Let's use simple TextArea first.

const FormComponent = () => {
	const [form] = Form.useForm();
	const { record, edit, visibleForm, setVisibleForm, postModel, putModel, formSubmiting } = useModel('th05.caulacbo');

	useEffect(() => {
		if (!visibleForm) form.resetFields();
		else {
			if (edit && record) {
				form.setFieldsValue({
					...record,
					ngayThanhLap: record.ngayThanhLap ? moment(record.ngayThanhLap) : undefined,
				});
			} else {
				form.setFieldsValue({ hoatDong: true }); // Default
			}
		}
	}, [visibleForm, edit, record, form]);

	const onFinish = async (values: any) => {
		const payload = {
			...values,
			ngayThanhLap: values.ngayThanhLap ? values.ngayThanhLap.format('YYYY-MM-DD') : undefined,
			// For real apps, we'd handle Upload's file response to get the URL
			anhDaiDien: values.anhDaiDien || '',
		};

		if (edit && record?._id) {
			await putModel(record._id, payload);
		} else {
			await postModel(payload);
		}
	};

	return (
		<Modal
			title={edit ? 'Chỉnh sửa Câu lạc bộ' : 'Thêm mới Câu lạc bộ'}
			visible={visibleForm}
			onCancel={() => setVisibleForm(false)}
			onOk={() => form.submit()}
			confirmLoading={formSubmiting}
			width={800}
			destroyOnClose
		>
			<Form form={form} layout='vertical' onFinish={onFinish}>
				<Form.Item name='ten' label='Tên câu lạc bộ' rules={[{ required: true, message: 'Vui lòng nhập tên!' }]}>
					<Input placeholder='Nhập tên câu lạc bộ' />
				</Form.Item>
				<Form.Item name='anhDaiDien' label='URL Ảnh đại diện'>
					<Input placeholder='Nhập đường dẫn ảnh (http...)' />
				</Form.Item>
				<div style={{ display: 'flex', gap: '16px' }}>
					<Form.Item
						name='ngayThanhLap'
						label='Ngày thành lập'
						style={{ flex: 1 }}
						rules={[{ required: true, message: 'Vui lòng chọn ngày!' }]}
					>
						<DatePicker style={{ width: '100%' }} format='DD/MM/YYYY' />
					</Form.Item>
					<Form.Item
						name='chuNhiem'
						label='Chủ nhiệm CLB'
						style={{ flex: 1 }}
						rules={[{ required: true, message: 'Vui lòng nhập chủ nhiệm!' }]}
					>
						<Input placeholder='Nhập tên người quản lý' />
					</Form.Item>
				</div>
				<Form.Item name='moTa' label='Mô tả (HTML)'>
					<Input.TextArea rows={6} placeholder='Nhập mô tả chi tiết, hỗ trợ thẻ HTML cơ bản' />
				</Form.Item>
				<Form.Item name='hoatDong' label='Trạng thái hoạt động' valuePropName='checked'>
					<Switch checkedChildren='Có' unCheckedChildren='Không' />
				</Form.Item>
			</Form>
		</Modal>
	);
};

export default FormComponent;
