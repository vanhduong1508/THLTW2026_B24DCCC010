import { Button, Card, Col, DatePicker, Descriptions, Empty, Form, Input, message, Modal, Row } from 'antd';
import moment from 'moment';
import { useState } from 'react';
import { useModel } from 'umi';

const TraCuuVanBang = () => {
	const [form] = Form.useForm();
	const { getModel, loading } = useModel('vanbang.thongtinvanbang');
	const { putModel: updateQuyetDinh } = useModel('vanbang.quyetdinhtotnghiep');
	const { getAllModel: getAllCauHinhPhuLuc } = useModel('vanbang.cauhinhphuluc');
	const [result, setResult] = useState<ThongTinVanBang.IRecord | null>(null);
	const [visibleResult, setVisibleResult] = useState(false);
	const [cauHinhPhuLuc, setCauHinhPhuLuc] = useState<CauHinhPhuLuc.IRecord[]>([]);

	const onSearch = async (values: any) => {
		const filledParams = Object.keys(values).filter((key) => values[key] !== undefined && values[key] !== '');
		if (filledParams.length < 2) {
			message.warning('Vui lòng nhập ít nhất 2 tham số để tìm kiếm.');
			return;
		}

		const payload: any = { ...values };
		if (payload.ngaySinh) payload.ngaySinh = payload.ngaySinh.toISOString();

		try {
			const data = await getModel(payload, undefined, undefined, 1, 10);
			if (data && data.length > 0) {
				const item = data[0];
				setResult(item);

				const configs = await getAllCauHinhPhuLuc();
				setCauHinhPhuLuc(configs);

				setVisibleResult(true);

				if (item.idQuyetDinh && item.quyetDinhTotNghiep) {
					updateQuyetDinh(
						item.idQuyetDinh,
						{
							soLuotTraCuu: (item.quyetDinhTotNghiep.soLuotTraCuu || 0) + 1,
						},
						undefined,
						true,
						false,
					);
				}
			} else {
				setResult(null);
				message.info('Không tìm thấy thông tin văn bằng phù hợp.');
			}
		} catch (er) {
			console.error(er);
			message.error('Có lỗi xảy ra khi tra cứu.');
		}
	};

	const renderValue = (val: any, kieu?: string) => {
		if (val === undefined || val === null) return '-';
		if (kieu === 'Date') return moment(val).format('DD/MM/YYYY');
		return val;
	};

	return (
		<div style={{ padding: '24px' }}>
			<Card title='Tra cứu thông tin văn bằng' style={{ maxWidth: 800, margin: '0 auto' }}>
				<p style={{ color: '#888', marginBottom: 24 }}>* Yêu cầu nhập ít nhất 2 tham số để tìm kiếm</p>
				<Form form={form} layout='vertical' onFinish={onSearch}>
					<Row gutter={16}>
						<Col span={12}>
							<Form.Item name='soHieuVanBang' label='Số hiệu văn bằng'>
								<Input placeholder='Nhập số hiệu văn bằng' />
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item name='soVaoSo' label='Số vào sổ'>
								<Input placeholder='Nhập số vào sổ' />
							</Form.Item>
						</Col>
					</Row>
					<Row gutter={16}>
						<Col span={12}>
							<Form.Item name='maSinhVien' label='Mã sinh viên'>
								<Input placeholder='Nhập mã sinh viên' />
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item name='hoTen' label='Họ tên'>
								<Input placeholder='Nhập họ và tên' />
							</Form.Item>
						</Col>
					</Row>
					<Row gutter={16}>
						<Col span={12}>
							<Form.Item name='ngaySinh' label='Ngày sinh'>
								<DatePicker format='DD/MM/YYYY' style={{ width: '100%' }} placeholder='Chọn ngày sinh' />
							</Form.Item>
						</Col>
						<Col span={12} style={{ display: 'flex', alignItems: 'flex-end', paddingBottom: 24 }}>
							<Button type='primary' htmlType='submit' loading={loading} block>
								Tra cứu
							</Button>
						</Col>
					</Row>
				</Form>
			</Card>

			<Modal
				title='Thông tin chi tiết văn bằng'
				visible={visibleResult}
				onCancel={() => setVisibleResult(false)}
				footer={[
					<Button key='close' onClick={() => setVisibleResult(false)}>
						Đóng
					</Button>,
				]}
				width={800}
			>
				{result ? (
					<Descriptions bordered column={2}>
						<Descriptions.Item label='Họ và tên' span={2}>
							<b style={{ textTransform: 'uppercase', color: '#1890ff' }}>{result.hoTen}</b>
						</Descriptions.Item>
						<Descriptions.Item label='Ngày sinh'>{moment(result.ngaySinh).format('DD/MM/YYYY')}</Descriptions.Item>
						<Descriptions.Item label='Mã sinh viên'>{result.maSinhVien}</Descriptions.Item>
						<Descriptions.Item label='Số hiệu văn bằng'>{result.soHieuVanBang}</Descriptions.Item>
						<Descriptions.Item label='Số vào sổ'>{result.soVaoSo}</Descriptions.Item>

						<Descriptions.Item label='Quyết định tốt nghiệp' span={2}>
							{result.quyetDinhTotNghiep?.soQuyetDinh} (Ngày{' '}
							{moment(result.quyetDinhTotNghiep?.ngayBanHanh).format('DD/MM/YYYY')})
							<br />
							<i style={{ fontSize: '12px' }}>{result.quyetDinhTotNghiep?.trichYeu}</i>
						</Descriptions.Item>

						{cauHinhPhuLuc.map((config) => (
							<Descriptions.Item key={config._id} label={config.tenTruong}>
								{renderValue(result.duLieuPhuLuc?.[config.maTruong], config.kieuDuLieu)}
							</Descriptions.Item>
						))}
					</Descriptions>
				) : (
					<Empty description='Không có dữ liệu' />
				)}
			</Modal>
		</div>
	);
};

export default TraCuuVanBang;
