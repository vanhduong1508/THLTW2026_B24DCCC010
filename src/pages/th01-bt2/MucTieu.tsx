import { Button, InputNumber, message, Select } from 'antd';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
// eslint-disable-next-line @typescript-eslint/consistent-type-imports
import { lay, luu } from './storage';
import { Lich, Mon, Muc } from './types';

const taoId = () => Date.now().toString();

export default function MucTieu() {
	const [dsMon, setDsMon] = useState<Mon[]>([]);
	const [dsLich, setDsLich] = useState<Lich[]>([]);
	const [monId, setMonId] = useState<string | undefined>();
	const [muc, setMuc] = useState(0);

	const thang = dayjs().format('YYYY-MM');

	useEffect(() => {
		setDsMon(lay('mon'));
		setDsLich(lay('lich'));
	}, []);

	const tong = dsLich
		.filter((l) => dayjs(l.ngay).format('YYYY-MM') === thang && (!monId || l.monId === monId))
		.reduce((s, l) => s + l.tg, 0);

	const luuMuc = () => {
		const ds = lay('muc');
		const moi: Muc = { id: taoId(), monId, thang, mucTieu: muc };
		luu('muc', [...ds, moi]);
		message.success('Đã lưu mục tiêu');
	};

	return (
		<>
			<h2>Mục tiêu tháng</h2>

			<Select allowClear placeholder='Chọn môn (trống = tổng)' onChange={setMonId} style={{ width: 220 }}>
				{dsMon.map((m) => (
					<Select.Option key={m.id} value={m.id}>
						{m.ten}
					</Select.Option>
				))}
			</Select>

			<InputNumber
				placeholder='Phút mục tiêu'
				value={muc}
				onChange={(v) => setMuc(v || 0)}
				style={{ marginLeft: 10 }}
			/>

			<Button type='primary' onClick={luuMuc} style={{ marginLeft: 10 }}>
				Lưu
			</Button>

			<div style={{ marginTop: 20 }}>
				<p>Đã học: {tong} phút</p>
				<p>Trạng thái: {tong >= muc ? ' Hoàn thành' : ' Chưa đạt'}</p>
			</div>
		</>
	);
}
