import { Button, Card, Space, Table, Typography } from 'antd';
import { useState } from 'react';

const { Title } = Typography;

type LuaChon = 'Kéo' | 'Búa' | 'Bao';

interface KetQua {
	key: number;
	player: LuaChon;
	computer: LuaChon;
	result: string;
}

export default function OanTuTi() {
	const [history, setHistory] = useState<KetQua[]>([]);

	const choices: LuaChon[] = ['Kéo', 'Búa', 'Bao'];

	const play = (playerChoice: LuaChon) => {
		const computerChoice = choices[Math.floor(Math.random() * 3)];

		let result = '';

		if (playerChoice === computerChoice) {
			result = 'Hòa';
		} else if (
			(playerChoice === 'Kéo' && computerChoice === 'Bao') ||
			(playerChoice === 'Búa' && computerChoice === 'Kéo') ||
			(playerChoice === 'Bao' && computerChoice === 'Búa')
		) {
			result = 'Thắng';
		} else {
			result = 'Thua';
		}

		const newRound: KetQua = {
			key: Date.now(),
			player: playerChoice,
			computer: computerChoice,
			result,
		};

		setHistory([newRound, ...history]);
	};

	const columns = [
		{ title: 'Người chơi', dataIndex: 'player' },
		{ title: 'Máy', dataIndex: 'computer' },
		{ title: 'Kết quả', dataIndex: 'result' },
	];

	return (
		<Card>
			<Title level={3}>Trò chơi Oẳn Tù Tì</Title>

			<Space style={{ marginBottom: 20 }}>
				<Button type='primary' onClick={() => play('Kéo')}>
					Kéo
				</Button>

				<Button type='primary' onClick={() => play('Búa')}>
					Búa
				</Button>

				<Button type='primary' onClick={() => play('Bao')}>
					Bao
				</Button>
			</Space>

			<Table columns={columns} dataSource={history} pagination={false} />
		</Card>
	);
}
