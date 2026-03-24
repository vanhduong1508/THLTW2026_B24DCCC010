import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, DatePicker, Divider, Form, Input, InputNumber, Row, Select } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const FormThongTinVanBang = (props: any) => {
	const [form] = Form.useForm();
	const { record, setVisibleForm, edit, postModel, putModel, formSubmiting, visibleForm } =
		useModel('vanbang.thongtinvanbang');
	const { getAllModel: getAllQuyetDinh, danhSach: danhSachQuyetDinh } = useModel('vanbang.quyetdinhtotnghiep');
	const { getAllModel: getAllCauHinhPhuLuc, danhSach: danhSachCauHinhPhuLuc } = useModel('vanbang.cauhinhphuluc');
	const title = props?.title ?? '';

	useEffect(() => {
		getAllQuyetDinh();
		getAllCauHinhPhuLuc();
	}, []);

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record?._id) {
			form.setFieldsValue(record);
		}
	}, [record?._id, visibleForm]);

	const onFinish = async (values: any) => {
		const payload = { ...values };

		if (payload.ngaySinh) {
			payload.ngaySinh = new Date(payload.ngaySinh).toISOString();
		}

		if (payload.duLieuPhuLuc) {
			Object.keys(payload.duLieuPhuLuc).forEach((key) => {
				if (payload.duLieuPhuLuc[key] && typeof payload.duLieuPhuLuc[key] === 'object') {
					payload.duLieuPhuLuc[key] = new Date(payload.duLieuPhuLuc[key]).toISOString();
				}
			});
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

	const handleQuyetDinhChange = (idQuyetDinh: string) => {
		if (edit) return;
		const qd = danhSachQuyetDinh.find((item) => item._id === idQuyetDinh);
		if (qd && qd.soVanBang) {
			form.setFieldsValue({
				soVaoSo: qd.soVanBang.soVaoSoHienTai + 1,
			});
		}
	};

	const renderDynamicField = (config: CauHinhPhuLuc.IRecord) => {
		const name = ['duLieuPhuLuc', config.maTruong];
		const label = config.tenTruong;

		switch (config.kieuDuLieu) {
			case 'Number':
				return (
					<Form.Item name={name} label={label}>
						<InputNumber style={{ width: '100%' }} placeholder={`Nhập ${label.toLowerCase()}`} />
					</Form.Item>
				);
			case 'Date':
				return (
					<Form.Item name={name} label={label}>
						<DatePicker format='DD/MM/YYYY' style={{ width: '100%' }} />
					</Form.Item>
				);
			default:
				return (
					<Form.Item name={name} label={label}>
						<Input placeholder={`Nhập ${label.toLowerCase()}`} />
					</Form.Item>
				);
		}
	};

	return (
		<Card title={(edit ? 'Chỉnh sửa ' : 'Thêm mới ') + title?.toLowerCase()}>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Row gutter={16}>
					<Col span={12}>
						<Form.Item name='idQuyetDinh' label='Quyết định tốt nghiệp' rules={[...rules.required]}>
							<Select placeholder='Chọn quyết định' onChange={handleQuyetDinhChange} disabled={edit}>
								{danhSachQuyetDinh.map((item) => (
									<Select.Option key={item._id} value={item._id}>
										{item.soQuyetDinh} ({item.soVanBang?.ten})
									</Select.Option>
								))}
							</Select>
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item name='soVaoSo' label='Số vào sổ' rules={[...rules.required]}>
							<InputNumber disabled style={{ width: '100%' }} />
						</Form.Item>
					</Col>
				</Row>

				<Row gutter={16}>
					<Col span={12}>
						<Form.Item
							name='soHieuVanBang'
							label='Số hiệu văn bằng'
							rules={[...rules.required, ...rules.text, ...rules.length(150)]}
						>
							<Input placeholder='Số hiệu văn bằng' />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item
							name='maSinhVien'
							label='Mã sinh viên'
							rules={[...rules.required, ...rules.text, ...rules.length(50)]}
						>
							<Input placeholder='Mã sinh viên' />
						</Form.Item>
					</Col>
				</Row>

				<Row gutter={16}>
					<Col span={12}>
						<Form.Item name='hoTen' label='Họ tên' rules={[...rules.required, ...rules.text, ...rules.length(250)]}>
							<Input placeholder='Họ và tên sinh viên' />
						</Form.Item>
					</Col>
					<Col span={12}>
						<Form.Item name='ngaySinh' label='Ngày sinh' rules={[...rules.required]}>
							<DatePicker format='DD/MM/YYYY' style={{ width: '100%' }} />
						</Form.Item>
					</Col>
				</Row>

				{danhSachCauHinhPhuLuc.length > 0 && (
					<>
						<Divider orientation='left'>Thông tin phụ lục</Divider>
						<Row gutter={16}>
							{danhSachCauHinhPhuLuc.map((config) => (
								<Col span={12} key={config._id}>
									{renderDynamicField(config)}
								</Col>
							))}
						</Row>
					</>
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

export default FormThongTinVanBang;
