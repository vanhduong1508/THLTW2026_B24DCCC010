import { Button, InputNumber, message } from 'antd';
import { useState } from 'react';

export default function Bai1() {
	const [soBiMat] = useState(Math.floor(Math.random() * 100) + 1);
	const [soDuDoan, setSoDuDoan] = useState<number>();
	const [soLuotConLai, setSoLuotConLai] = useState(10);

	const xuLyDoan = () => {
		if (!soDuDoan || soLuotConLai === 0) return;

		if (soDuDoan === soBiMat) {
			message.success('Chúc mừng! Bạn đã đoán đúng!');
		} else if (soDuDoan < soBiMat) {
			message.warning('Bạn đoán quá thấp!');
		} else {
			message.warning('Bạn đoán quá cao!');
		}

		setSoLuotConLai(soLuotConLai - 1);

		if (soLuotConLai - 1 === 0 && soDuDoan !== soBiMat) {
			message.error(`Hết lượt! Số đúng là ${soBiMat}`);
		}
	};

	return (
		<div>
			<h2>Trò chơi đoán số</h2>
			<p>Lượt còn lại: {soLuotConLai}</p>

			<InputNumber min={1} max={100} onChange={(value) => setSoDuDoan(value || 0)} />

			<Button type='primary' onClick={xuLyDoan}>
				Đoán
			</Button>
		</div>
	);
}
