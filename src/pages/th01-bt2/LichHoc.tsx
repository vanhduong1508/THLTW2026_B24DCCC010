import { Button, DatePicker, Form, Input, InputNumber, message, Popconfirm, Select, Table } from 'antd';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { lay, luu } from './storage';
import type { Lich, Mon } from './types';

const taoId = () => Date.now().toString();

export default function LichHoc() {
	const [dsMon, setDsMon] = useState<Mon[]>([]);
	const [ds, setDs] = useState<Lich[]>([]);
	const [dangSua, setDangSua] = useState<string | null>(null);
	const [form] = Form.useForm();

	useEffect(() => {
		setDsMon(lay('mon'));
		setDs(lay('lich'));
	}, []);

	const submit = (v: any) => {
		if (dangSua) {
			// CẬP NHẬT
			const list = ds.map((l) =>
				l.id === dangSua
					? {
							...l,
							monId: v.monId,
							ngay: v.ngay.toISOString(),
							tg: v.tg,
							noiDung: v.noiDung,
							ghiChu: v.ghiChu,
					  }
					: l,
			);

			setDs(list);
			luu('lich', list);
			message.success('Đã cập nhật');
			setDangSua(null);
		} else {
			// THÊM
			const moi: Lich = {
				id: taoId(),
				monId: v.monId,
				ngay: v.ngay.toISOString(),
				tg: v.tg,
				noiDung: v.noiDung,
				ghiChu: v.ghiChu,
			};

			const list = [...ds, moi];
			setDs(list);
			luu('lich', list);
			message.success('Đã thêm');
		}

		form.resetFields();
	};

	const xoa = (id: string) => {
		const list = ds.filter((l) => l.id !== id);
		setDs(list);
		luu('lich', list);
		message.success('Đã xoá');
	};

	const sua = (r: Lich) => {
		setDangSua(r.id);

		form.setFieldsValue({
			monId: r.monId,
			ngay: dayjs(r.ngay),
			tg: r.tg,
			noiDung: r.noiDung,
			ghiChu: r.ghiChu,
		});
	};

	const huySua = () => {
		setDangSua(null);
		form.resetFields();
	};

	const cot = [
		{
			title: 'Môn',
			render: (_: any, r: Lich) => dsMon.find((m) => m.id === r.monId)?.ten,
			align: 'center',
		},
		{
			title: 'Ngày',
			render: (r: Lich) => dayjs(r.ngay).format('DD/MM/YYYY HH:mm'),
			align: 'center',
		},
		{ title: 'Phút', dataIndex: 'tg', align: 'center' },
		{ title: 'Nội dung', dataIndex: 'noiDung', align: 'center' },
		{
			title: 'Hành động',
			render: (_: any, r: Lich) => (
				<>
					<Button type='link' onClick={() => sua(r)} style={{ padding: 0, marginRight: 8 }}>
						Sửa
					</Button>

					<Popconfirm title='Xoá lịch này?' onConfirm={() => xoa(r.id)}>
						<Button danger type='link' style={{ padding: 0 }}>
							Xoá
						</Button>
					</Popconfirm>
				</>
			),
			align: 'center',
		},
	];

	return (
		<>
			<h2>Quản lý lịch học</h2>

			<Form form={form} layout='vertical' onFinish={submit}>
				<Form.Item name='monId' label='Môn' rules={[{ required: true }]}>
					<Select>
						{dsMon.map((m) => (
							<Select.Option key={m.id} value={m.id}>
								{m.ten}
							</Select.Option>
						))}
					</Select>
				</Form.Item>

				<Form.Item name='ngay' label='Ngày học' rules={[{ required: true }]}>
					<DatePicker showTime />
				</Form.Item>

				<Form.Item name='tg' label='Thời lượng (phút)'>
					<InputNumber min={1} />
				</Form.Item>

				<Form.Item name='noiDung' label='Nội dung'>
					<Input />
				</Form.Item>

				<Form.Item name='ghiChu' label='Ghi chú'>
					<Input />
				</Form.Item>

				<Button type='primary' htmlType='submit'>
					{dangSua ? 'Cập nhật' : 'Thêm lịch'}
				</Button>

				{dangSua && (
					<Button style={{ marginLeft: 8 }} onClick={huySua}>
						Huỷ
					</Button>
				)}
			</Form>

			<Table style={{ marginTop: 20 }} rowKey='id' dataSource={ds} columns={cot} />
		</>
	);
}
