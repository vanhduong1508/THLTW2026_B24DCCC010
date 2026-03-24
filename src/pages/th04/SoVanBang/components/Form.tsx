import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Form, Input, InputNumber } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const FormSoVanBang = (props: any) => {
	const [form] = Form.useForm();
	const { record, setVisibleForm, edit, postModel, putModel, formSubmiting, visibleForm } =
		useModel('vanbang.sovanbang');
	const title = props?.title ?? '';

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record?._id) form.setFieldsValue(record);
	}, [record?._id, visibleForm]);

	const onFinish = async (values: SoVanBang.IRecord) => {
		if (edit) {
			putModel(record?._id ?? '', values)
				.then()
				.catch((er) => console.log(er));
		} else
			postModel({ ...values, soVaoSoHienTai: 0 })
				.then(() => form.resetFields())
				.catch((er) => console.log(er));
	};

	return (
		<Card title={(edit ? 'Chỉnh sửa ' : 'Thêm mới ') + title?.toLowerCase()}>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Form.Item name='ten' label='Tên sổ' rules={[...rules.required, ...rules.text, ...rules.length(250)]}>
					<Input placeholder='Tên sổ văn bằng' />
				</Form.Item>

				<Form.Item name='nam' label='Năm' rules={[...rules.required]} initialValue={new Date().getFullYear()}>
					<InputNumber placeholder='Năm' style={{ width: '100%' }} min={2000} max={2100} />
				</Form.Item>

				{edit && (
					<Form.Item name='soVaoSoHienTai' label='Số vào sổ hiện tại' rules={[...rules.required]}>
						<InputNumber placeholder='Số vào sổ hiện tại' style={{ width: '100%' }} min={0} />
					</Form.Item>
				)}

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

export default FormSoVanBang;
