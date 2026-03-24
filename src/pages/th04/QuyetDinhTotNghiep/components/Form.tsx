import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, DatePicker, Form, Input, Select } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const FormQuyetDinhTotNghiep = (props: any) => {
	const [form] = Form.useForm();
	const { record, setVisibleForm, edit, postModel, putModel, formSubmiting, visibleForm } =
		useModel('vanbang.quyetdinhtotnghiep');
	const { getAllModel: getAllSoVanBang, danhSach: danhSachSoVanBang } = useModel('vanbang.sovanbang');
	const title = props?.title ?? '';

	useEffect(() => {
		getAllSoVanBang();
	}, []);

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record?._id) {
			form.setFieldsValue(record);
		}
	}, [record?._id, visibleForm]);

	const onFinish = async (values: any) => {
		const payload = { ...values };
		if (payload.ngayBanHanh) {
			payload.ngayBanHanh = new Date(payload.ngayBanHanh).toISOString();
		}

		if (edit) {
			putModel(record?._id ?? '', payload)
				.then()
				.catch((er) => console.log(er));
		} else
			postModel(payload)
				.then(() => form.resetFields())
				.catch((er) => console.log(er));
	};

	return (
		<Card title={(edit ? 'Chỉnh sửa ' : 'Thêm mới ') + title?.toLowerCase()}>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Form.Item
					name='soQuyetDinh'
					label='Số quyết định'
					rules={[...rules.required, ...rules.text, ...rules.length(150)]}
				>
					<Input placeholder='Số quyết định' />
				</Form.Item>

				<Form.Item name='ngayBanHanh' label='Ngày ban hành' rules={[...rules.required]}>
					<DatePicker format='DD/MM/YYYY' style={{ width: '100%' }} />
				</Form.Item>

				<Form.Item name='trichYeu' label='Trích yếu' rules={[...rules.text, ...rules.length(500)]}>
					<Input.TextArea placeholder='Trích yếu' rows={3} />
				</Form.Item>

				<Form.Item name='idSoVanBang' label='Sổ văn bằng' rules={[...rules.required]}>
					<Select
						placeholder='Chọn sổ văn bằng'
						showSearch
						filterOption={(input, option) =>
							(option?.children as unknown as string).toLowerCase().includes(input.toLowerCase())
						}
					>
						{danhSachSoVanBang.map((item) => (
							<Select.Option key={item._id} value={item._id}>
								{item.ten}
							</Select.Option>
						))}
					</Select>
				</Form.Item>

				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary'>
						{!edit ? 'Thêm mới' : 'Lưu lại'}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>Hủy</Button>
				</div>
			</Form>
		</Card>
	);
};

export default FormQuyetDinhTotNghiep;
