import { QuanLyDatLich } from '@/services/Booking/typing.d';
import {
	Button,
	DatePicker,
	Form,
	Input,
	message,
	Modal,
	Popconfirm,
	Select,
	Space,
	Table,
	Tag,
	TimePicker,
} from 'antd';
import React, { useState } from 'react';
import { useModel } from 'umi';

const TrangLichHen: React.FC = () => {
	const { dsNhanVien, dsDichVu, dsLichHen, setDsLichHen, kiemTraTrungLich } = useModel('booking');
	const [hienModal, setHienModal] = useState(false);
	const [form] = Form.useForm();

	// Hàm đặt lịch hẹn mới
	const xuLyDatLich = async () => {
		try {
			const giatri = await form.validateFields();
			const dv = dsDichVu.find((d) => d.id === giatri.idDichVu);
			if (!dv) return;

			// Tính toán giờ kết thúc dựa trên thời gian dịch vụ
			const gioBatDau = giatri.gioHẹn.format('HH:mm');
			const gioKetThuc = giatri.gioHẹn.add(dv.thoiGian, 'minute').format('HH:mm');
			const ngayHen = giatri.ngayHẹn.format('YYYY-MM-DD');

			const lichMoi = {
				id: Date.now().toString(),
				tenKhachHang: giatri.tenKhachHang,
				idDichVu: giatri.idDichVu,
				idNhanVien: giatri.idNhanVien,
				ngay: ngayHen,
				gioBatDau,
				gioKetThuc,
				trangThai: QuanLyDatLich.TrangThaiLichHen.PENDING,
			};

			// Gọi model kiểm tra logic trùng/lịch làm việc
			const ketQua = kiemTraTrungLich(lichMoi);
			if (ketQua.biTrung) return message.error(ketQua.message);

			setDsLichHen([...dsLichHen, lichMoi]);
			setHienModal(false);
			message.success('Đã đặt lịch thành công. Vui lòng chờ nhân viên duyệt.');
		} catch (error) {
			console.log('Lỗi:', error);
		}
	};

	const doiTrangThai = (id: string, trangThai: QuanLyDatLich.TrangThaiLichHen) => {
		setDsLichHen(dsLichHen.map((l) => (l.id === id ? { ...l, trangThai } : l)));
		message.success('Đã cập nhật trạng thái');
	};

	const cot = [
		{ title: 'Khách hàng', dataIndex: 'tenKhachHang' },
		{ title: 'Dịch vụ', render: (_: any, l: any) => dsDichVu.find((d) => d.id === l.idDichVu)?.ten },
		{ title: 'Nhân viên', render: (_: any, l: any) => dsNhanVien.find((n) => n.id === l.idNhanVien)?.ten },
		{
			title: 'Thời gian',
			render: (_: any, l: any) => (
				<Tag color='blue'>
					{l.ngay} | {l.gioBatDau} - {l.gioKetThuc}
				</Tag>
			),
		},
		{
			title: 'Trạng thái',
			render: (_: any, l: QuanLyDatLich.LichHen) => {
				const mau =
					l.trangThai === QuanLyDatLich.TrangThaiLichHen.COMPLETED
						? 'gold'
						: l.trangThai === QuanLyDatLich.TrangThaiLichHen.CONFIRMED
						? 'green'
						: l.trangThai === QuanLyDatLich.TrangThaiLichHen.CANCELLED
						? 'red'
						: 'blue';

				const tenTrangThai: Record<string, string> = {
					[QuanLyDatLich.TrangThaiLichHen.PENDING]: 'Chờ duyệt',
					[QuanLyDatLich.TrangThaiLichHen.CONFIRMED]: 'Đã xác nhận',
					[QuanLyDatLich.TrangThaiLichHen.COMPLETED]: 'Hoàn thành',
					[QuanLyDatLich.TrangThaiLichHen.CANCELLED]: 'Đã hủy',
				};

				return <Tag color={mau}>{tenTrangThai[l.trangThai] || l.trangThai}</Tag>;
			},
		},
		{
			title: 'Thao tác',
			render: (_: any, l: any) => (
				<Space>
					{l.trangThai === QuanLyDatLich.TrangThaiLichHen.PENDING && (
						<Button type='link' onClick={() => doiTrangThai(l.id, QuanLyDatLich.TrangThaiLichHen.CONFIRMED)}>
							Duyệt
						</Button>
					)}
					{l.trangThai === QuanLyDatLich.TrangThaiLichHen.CONFIRMED && (
						<Button type='link' onClick={() => doiTrangThai(l.id, QuanLyDatLich.TrangThaiLichHen.COMPLETED)}>
							Hoàn thành
						</Button>
					)}
					{/* Chỉ cho phép hủy nếu trạng thái KHÁC COMPLETED và KHÁC CANCELLED */}
					{l.trangThai !== QuanLyDatLich.TrangThaiLichHen.CANCELLED &&
						l.trangThai !== QuanLyDatLich.TrangThaiLichHen.COMPLETED && (
							<Popconfirm
								title='Hủy lịch hẹn?'
								onConfirm={() => doiTrangThai(l.id, QuanLyDatLich.TrangThaiLichHen.CANCELLED)}
								okText='Có'
								cancelText='Không'
							>
								<Button type='link' danger>
									Hủy
								</Button>
							</Popconfirm>
						)}
				</Space>
			),
		},
	];

	return (
		<div style={{ padding: 24 }}>
			<Button
				type='primary'
				onClick={() => {
					form.resetFields();
					setHienModal(true);
				}}
			>
				+ Đặt lịch mới
			</Button>
			<Table
				dataSource={dsLichHen}
				columns={cot}
				rowKey='id'
				style={{ marginTop: 16 }}
				locale={{ emptyText: 'Chưa có lịch hẹn nào' }}
			/>

			<Modal
				title='Đặt lịch hẹn'
				visible={hienModal}
				onOk={xuLyDatLich}
				onCancel={() => setHienModal(false)}
				okText='Xác nhận'
				cancelText='Hủy'
			>
				<Form form={form} layout='vertical'>
					<Form.Item name='tenKhachHang' label='Tên khách hàng' rules={[{ required: true, message: 'Nhập tên' }]}>
						<Input />
					</Form.Item>
					<Form.Item name='idDichVu' label='Dịch vụ' rules={[{ required: true, message: 'Chọn dịch vụ' }]}>
						<Select placeholder='Dịch vụ'>
							{dsDichVu.map((d) => (
								<Select.Option key={d.id} value={d.id}>
									{d.ten} ({d.thoiGian} phút)
								</Select.Option>
							))}
						</Select>
					</Form.Item>
					<Form.Item name='idNhanVien' label='Nhân viên' rules={[{ required: true, message: 'Chọn nhân viên' }]}>
						<Select placeholder='Nhân viên'>
							{dsNhanVien.map((n) => (
								<Select.Option key={n.id} value={n.id}>
									{n.ten}
								</Select.Option>
							))}
						</Select>
					</Form.Item>
					<Form.Item name='ngayHẹn' label='Ngày hẹn' rules={[{ required: true, message: 'Chọn ngày' }]}>
						<DatePicker style={{ width: '100%' }} format='DD/MM/YYYY' />
					</Form.Item>
					<Form.Item name='gioHẹn' label='Giờ bắt đầu' rules={[{ required: true, message: 'Chọn giờ' }]}>
						<TimePicker format='HH:mm' style={{ width: '100%' }} />
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};

export default TrangLichHen;
