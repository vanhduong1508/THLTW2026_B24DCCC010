import { Button, Input, List, message, Popconfirm } from 'antd';
import { useEffect, useState } from 'react';
import { lay, luu } from './storage';
import type { Mon } from './types';

const taoId = () => Date.now().toString();

export default function MonHoc() {
	const [ds, setDs] = useState<Mon[]>([]);
	const [ten, setTen] = useState('');

	useEffect(() => {
		setDs(lay('mon'));
	}, []);

	const them = () => {
		if (!ten.trim()) return;

		const moi = [...ds, { id: taoId(), ten }];
		setDs(moi);
		luu('mon', moi);
		setTen('');
		message.success('Đã thêm môn');
	};

	const xoa = (id: string) => {
		const moi = ds.filter((m) => m.id !== id);
		setDs(moi);
		luu('mon', moi);
		message.success('Đã xoá');
	};

	return (
		<>
			<h2>Quản lý môn học</h2>

			<Input placeholder='Nhập tên môn' value={ten} onChange={(e) => setTen(e.target.value)} />

			<Button type='primary' onClick={them} style={{ marginTop: 8 }}>
				Thêm
			</Button>

			<List
				style={{ marginTop: 16 }}
				bordered
				dataSource={ds}
				renderItem={(item) => (
					<List.Item
						actions={[
							<Popconfirm key='xoa' title='Xoá môn này?' onConfirm={() => xoa(item.id)}>
								<Button danger>Xoá</Button>
							</Popconfirm>,
						]}
					>
						{item.ten}
					</List.Item>
				)}
			/>
		</>
	);
}
