import { Form, Input, Modal, Radio, Select, Timeline } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const FormComponent = () => {
	const [form] = Form.useForm();
	const { record, edit, isView, visibleForm, setVisibleForm, postModel, putModel, formSubmiting } =
		useModel('th05.dangky');
	const caulacboModel = useModel('th05.caulacbo');

	useEffect(() => {
		if (!visibleForm) form.resetFields();
		else {
			if ((edit || isView) && record) {
				form.setFieldsValue({ ...record });
			} else {
				form.setFieldsValue({ gioiTinh: 'Nam' }); // Default
			}
		}
	}, [visibleForm, edit, isView, record, form]);

	const onFinish = async (values: any) => {
		if (edit && record?._id) {
			await putModel(record._id, values);
		} else {
			await postModel(values);
		}
	};

	return (
		<Modal
			title={isView ? 'Chi tiết Đơn đăng ký' : edit ? 'Chỉnh sửa Đơn đăng ký' : 'Thêm mới Đơn đăng ký'}
			visible={visibleForm}
			onCancel={() => setVisibleForm(false)}
			onOk={() => {
				if (isView) setVisibleForm(false);
				else form.submit();
			}}
			confirmLoading={formSubmiting}
			width={700}
			destroyOnClose
			cancelButtonProps={{ style: { display: isView ? 'none' : 'inline-block' } }}
		>
			<Form form={form} layout='vertical' onFinish={onFinish} disabled={isView}>
				<div style={{ display: 'flex', gap: '16px' }}>
					<Form.Item
						name='hoTen'
						label='Họ tên'
						style={{ flex: 1 }}
						rules={[{ required: true, message: 'Vui lòng nhập họ tên!' }]}
					>
						<Input placeholder='Nguyễn Văn A' />
					</Form.Item>
					<Form.Item
						name='sdt'
						label='Số điện thoại'
						style={{ flex: 1 }}
						rules={[{ required: true, message: 'Vui lòng nhập SĐT!' }]}
					>
						<Input placeholder='09xxxx' />
					</Form.Item>
				</div>

				<div style={{ display: 'flex', gap: '16px' }}>
					<Form.Item name='email' label='Email' style={{ flex: 1 }} rules={[{ required: true, type: 'email' }]}>
						<Input placeholder='abc@gmail.com' />
					</Form.Item>
					<Form.Item name='gioiTinh' label='Giới tính' style={{ flex: 1 }}>
						<Radio.Group>
							<Radio value='Nam'>Nam</Radio>
							<Radio value='Nữ'>Nữ</Radio>
							<Radio value='Khác'>Khác</Radio>
						</Radio.Group>
					</Form.Item>
				</div>

				<Form.Item name='diaChi' label='Địa chỉ'>
					<Input placeholder='Nhập địa chỉ' />
				</Form.Item>

				<div style={{ display: 'flex', gap: '16px' }}>
					<Form.Item
						name='idCauLacBo'
						label='Câu lạc bộ'
						style={{ flex: 1 }}
						rules={[{ required: true, message: 'Vui lòng chọn CLB!' }]}
					>
						<Select placeholder='Chọn câu lạc bộ'>
							{caulacboModel.danhSach
								.filter((c) => c.hoatDong)
								.map((c) => (
									<Select.Option key={c._id} value={c._id}>
										{c.ten}
									</Select.Option>
								))}
						</Select>
					</Form.Item>
					<Form.Item name='soTruong' label='Sở trường' style={{ flex: 1 }}>
						<Input placeholder='Ví dụ: Hát, đá bóng...' />
					</Form.Item>
				</div>

				<Form.Item name='lyDo' label='Lý do đăng ký'>
					<Input.TextArea rows={3} placeholder='Tại sao bạn muốn tham gia...' />
				</Form.Item>

				{isView && record?.lichSu && record.lichSu.length > 0 && (
					<div style={{ marginTop: 24 }}>
						<h4>Lịch sử thao tác</h4>
						<Timeline>
							{record.lichSu.map((ls, idx) => (
								<Timeline.Item key={idx}>{ls}</Timeline.Item>
							))}
						</Timeline>
					</div>
				)}
			</Form>
		</Modal>
	);
};

export default FormComponent;
