import { QuanLyDatLich } from '@/services/Booking/typing.d';
import {
	Button,
	Form,
	Input,
	InputNumber,
	message,
	Modal,
	Popconfirm,
	Rate,
	Select,
	Space,
	Table,
	Tag,
	TimePicker,
} from 'antd';
import dayjs from 'dayjs';
import { useState } from 'react';
import { useModel } from 'umi';
// Import plugin để dayjs hiểu định dạng HH:mm
import customParseFormat from 'dayjs/plugin/customParseFormat';
dayjs.extend(customParseFormat);

const dsThu = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];

const TrangNhanVien = () => {
	const { dsNhanVien, setDsNhanVien } = useModel('booking');
	const [hienModal, setHienModal] = useState(false);
	const [nvDangSua, setNvDangSua] = useState<QuanLyDatLich.NhanVien | null>(null);
	const [form] = Form.useForm();

	// Hàm kiểm tra ca làm việc (đảm bảo giờ bắt đầu trước giờ kết thúc và không trùng nhau)
	const kiemTraLichHợpLệ = (lich: any[]) => {
		for (let i = 0; i < lich.length; i++) {
			const ca1 = lich[i];
			if (!ca1.khungGio || ca1.khungGio.length < 2) continue;

			const bd1 = ca1.khungGio[0].format('HH:mm');
			const kt1 = ca1.khungGio[1].format('HH:mm');

			if (bd1 >= kt1) return `Ca thứ ${i + 1}: Giờ kết thúc phải sau giờ bắt đầu.`;

			for (let j = i + 1; j < lich.length; j++) {
				const ca2 = lich[j];
				if (!ca2.khungGio || ca2.khungGio.length < 2) continue;
				const bd2 = ca2.khungGio[0].format('HH:mm');
				const kt2 = ca2.khungGio[1].format('HH:mm');

				if (ca1.thu === ca2.thu && !(kt1 <= bd2 || bd1 >= kt2)) {
					return `Ca thứ ${i + 1} và ca thứ ${j + 1} của ngày ${dsThu[ca1.thu]} bị trùng nhau.`;
				}
			}
		}
		return null;
	};

	const xuLyLuu = async () => {
		try {
			const giatri = await form.validateFields();
			const loiLich = kiemTraLichHợpLệ(giatri.lichLamViec || []);
			if (loiLich) return message.error(loiLich);

			const lichMoi = (giatri.lichLamViec || []).map((l: any) => ({
				thu: l.thu,
				gioBatDau: l.khungGio[0].format('HH:mm'),
				gioKetThuc: l.khungGio[1].format('HH:mm'),
			}));

			if (nvDangSua) {
				setDsNhanVien(dsNhanVien.map((n) => (n.id === nvDangSua.id ? { ...n, ...giatri, lichLamViec: lichMoi } : n)));
			} else {
				setDsNhanVien([...dsNhanVien, { ...giatri, id: Date.now().toString(), lichLamViec: lichMoi, diemDanhGia: 0 }]);
			}
			setHienModal(false);
			message.success('Đã lưu thông tin nhân viên');
		} catch (error) {
			console.log('Lỗi:', error);
		}
	};

	const cot = [
		{ title: 'Họ tên', dataIndex: 'ten', key: 'ten' },
		{
			title: 'Lịch làm việc',
			dataIndex: 'lichLamViec',
			render: (lich: QuanLyDatLich.CaLamViec[]) => (
				<div style={{ maxWidth: 300 }}>
					{lich.map((ca, idx) => (
						<Tag color='blue' key={idx} style={{ marginBottom: 4 }}>
							{dsThu[ca.thu]}: {ca.gioBatDau}-{ca.gioKetThuc}
						</Tag>
					))}
				</div>
			),
		},
		{ title: 'Số khách/ngày', dataIndex: 'soKhachToiDa', align: 'center' as const },
		{
			title: 'Đánh giá',
			dataIndex: 'diemDanhGia',
			render: (d: number) => <Rate disabled defaultValue={d} allowHalf style={{ fontSize: 14 }} />,
		},
		{
			title: 'Thao tác',
			render: (_: any, n: QuanLyDatLich.NhanVien) => (
				<Space>
					<Button
						type='link'
						onClick={() => {
							setNvDangSua(n);
							// Chuyển chuỗi giờ về object dayjs đúng định dạng để TimePicker nhận diện
							form.setFieldsValue({
								...n,
								lichLamViec: n.lichLamViec.map((l) => ({
									...l,
									khungGio: [dayjs(l.gioBatDau, 'HH:mm'), dayjs(l.gioKetThuc, 'HH:mm')],
								})),
							});
							setHienModal(true);
						}}
					>
						Sửa
					</Button>
					<Popconfirm
						title='Xóa nhân viên này?'
						onConfirm={() => setDsNhanVien(dsNhanVien.filter((x) => x.id !== n.id))}
						okText='Xóa'
						cancelText='Hủy'
					>
						<Button type='link' danger>
							Xóa
						</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<div style={{ padding: 24 }}>
			<Button
				type='primary'
				onClick={() => {
					setNvDangSua(null);
					form.resetFields();
					setHienModal(true);
				}}
			>
				+ Thêm nhân viên
			</Button>
			<Table dataSource={dsNhanVien} columns={cot} rowKey='id' style={{ marginTop: 16 }} />

			<Modal
				title={nvDangSua ? 'Sửa nhân viên' : 'Thêm nhân viên'}
				visible={hienModal}
				onOk={xuLyLuu}
				onCancel={() => setHienModal(false)}
				width={700}
				okText='Lưu'
				cancelText='Hủy'
			>
				<Form form={form} layout='vertical'>
					<Form.Item name='ten' label='Tên nhân viên' rules={[{ required: true, message: 'Nhập tên' }]}>
						<Input />
					</Form.Item>
					<Form.Item
						name='soKhachToiDa'
						label='Số khách tối đa/ngày'
						rules={[{ required: true, message: 'Nhập số khách' }]}
					>
						<InputNumber min={1} />
					</Form.Item>
					<Form.List name='lichLamViec'>
						{(fields, { add, remove }) => (
							<>
								<div style={{ marginBottom: 8, fontWeight: 'bold' }}>Lịch làm việc (Ca):</div>
								{fields.map(({ key, name }) => (
									<Space key={key} style={{ display: 'flex', marginBottom: 8 }} align='baseline'>
										<Form.Item name={[name, 'thu']} rules={[{ required: true, message: 'Chọn thứ' }]}>
											<Select placeholder='Thứ' style={{ width: 120 }}>
												{dsThu.map((t, i) => (
													<Select.Option key={i} value={i}>
														{t}
													</Select.Option>
												))}
											</Select>
										</Form.Item>
										<Form.Item name={[name, 'khungGio']} rules={[{ required: true, message: 'Chọn khung giờ' }]}>
											<TimePicker.RangePicker format='HH:mm' placeholder={['Bắt đầu', 'Kết thúc']} />
										</Form.Item>
										<Button onClick={() => remove(name)} type='text' danger>
											Xóa ca
										</Button>
									</Space>
								))}
								<Button type='dashed' onClick={() => add()} block>
									+ Thêm ca làm việc
								</Button>
							</>
						)}
					</Form.List>
				</Form>
			</Modal>
		</div>
	);
};

export default TrangNhanVien;
