import { Button, Form, Input, List, message, Modal, Rate, Table, Typography } from 'antd';
import React, { useState } from 'react';
import { useModel } from 'umi';

const TrangDanhGia: React.FC = () => {
	const { dsLichHen, dsNhanVien, dsDanhGia, setDsDanhGia } = useModel('booking');
	const [hienModal, setHienModal] = useState(false);
	const [hienModalPhanHoi, setHienModalPhanHoi] = useState(false);
	const [lichHenDuocChon, setLichHenDuocChon] = useState<any>(null);
	const [danhGiaDuocChon, setDanhGiaDuocChon] = useState<any>(null);
	const [form] = Form.useForm();
	const [formPhanHoi] = Form.useForm();

	// Gửi đánh giá mới
	const xuLyDanhGia = async () => {
		const giatri = await form.validateFields();
		const dgMoi = {
			...giatri,
			id: Date.now().toString(),
			idLichHen: lichHenDuocChon.id,
			idNhanVien: lichHenDuocChon.idNhanVien,
		};
		// Cập nhật dsDanhGia, model sẽ tự động tính lại điểm nhân viên nhờ useEffect
		setDsDanhGia([...dsDanhGia, dgMoi]);
		setHienModal(false);
		message.success('Cảm ơn bạn đã gửi đánh giá!');
	};

	// Nhân viên phản hồi đánh giá
	const xuLyPhanHoi = async () => {
		const giatri = await formPhanHoi.validateFields();
		setDsDanhGia(dsDanhGia.map((d) => (d.id === danhGiaDuocChon.id ? { ...d, phanHoi: giatri.phanHoi } : d)));
		setHienModalPhanHoi(false);
		message.success('Đã gửi phản hồi');
	};

	const lichChuaDanhGia = dsLichHen.filter(
		(l) => l.trangThai === 'COMPLETED' && !dsDanhGia.some((d) => d.idLichHen === l.id),
	);

	return (
		<div style={{ padding: 24 }}>
			<Typography.Title level={4}>Lịch hẹn chờ đánh giá</Typography.Title>
			<List
				dataSource={lichChuaDanhGia}
				renderItem={(item) => (
					<List.Item
						actions={[
							<Button
								type='primary'
								onClick={() => {
									setLichHenDuocChon(item);
									form.resetFields();
									setHienModal(true);
								}}
							>
								Đánh giá
							</Button>,
						]}
					>
						<List.Item.Meta title={`Khách: ${item.tenKhachHang}`} description={`Ngày: ${item.ngay}`} />
					</List.Item>
				)}
			/>

			<Typography.Title level={4} style={{ marginTop: 24 }}>
				Tất cả đánh giá
			</Typography.Title>
			<Table
				dataSource={dsDanhGia}
				rowKey='id'
				columns={[
					{ title: 'Khách', render: (_, d) => dsLichHen.find((l) => l.id === d.idLichHen)?.tenKhachHang },
					{ title: 'Nhân viên', render: (_, d) => dsNhanVien.find((n) => n.id === d.idNhanVien)?.ten },
					{ title: 'Sao', dataIndex: 'soSao', render: (s) => <Rate disabled defaultValue={s} /> },
					{ title: 'Nhận xét', dataIndex: 'nhanXet' },
					{ title: 'Phản hồi', dataIndex: 'phanHoi' },
					{
						title: 'Thao tác',
						render: (_, d) =>
							!d.phanHoi && (
								<Button
									type='link'
									onClick={() => {
										setDanhGiaDuocChon(d);
										formPhanHoi.resetFields();
										setHienModalPhanHoi(true);
									}}
								>
									Phản hồi
								</Button>
							),
					},
				]}
			/>

			<Modal title='Đánh giá' visible={hienModal} onOk={xuLyDanhGia} onCancel={() => setHienModal(false)}>
				<Form form={form} layout='vertical'>
					<Form.Item name='soSao' label='Số sao' rules={[{ required: true }]}>
						<Rate />
					</Form.Item>
					<Form.Item name='nhanXet' label='Nhận xét' rules={[{ required: true }]}>
						<Input.TextArea />
					</Form.Item>
				</Form>
			</Modal>

			<Modal title='Phản hồi' visible={hienModalPhanHoi} onOk={xuLyPhanHoi} onCancel={() => setHienModalPhanHoi(false)}>
				<Form form={formPhanHoi} layout='vertical'>
					<Form.Item name='phanHoi' label='Nội dung' rules={[{ required: true }]}>
						<Input.TextArea />
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};

export default TrangDanhGia;
