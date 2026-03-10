import { Card, Tabs } from 'antd';
import { useState } from 'react';

import CauHoiTab from './CauHoiTab';
import KhoiTab from './KhoiTab';
import MonTab from './MonTab';
import TaoDeTab from './TaoDeTab';

import type { CauHoi, DeThi, Khoi, MonHoc } from './types';

export default function QuestionBank() {
	const [khois, setKhois] = useState<Khoi[]>([]);
	const [mons, setMons] = useState<MonHoc[]>([]);
	const [questions, setQuestions] = useState<CauHoi[]>([]);
	const [exams, setExams] = useState<DeThi[]>([]);

	return (
		<Card title='Ngân hàng câu hỏi'>
			<Tabs defaultActiveKey='1'>
				<Tabs.TabPane tab='Khối kiến thức' key='1'>
					<KhoiTab khois={khois} setKhois={setKhois} />
				</Tabs.TabPane>

				<Tabs.TabPane tab='Môn học' key='2'>
					<MonTab mons={mons} setMons={setMons} />
				</Tabs.TabPane>

				<Tabs.TabPane tab='Câu hỏi' key='3'>
					<CauHoiTab questions={questions} setQuestions={setQuestions} mons={mons} khois={khois} />
				</Tabs.TabPane>

				<Tabs.TabPane tab='Tạo đề thi' key='4'>
					<TaoDeTab questions={questions} mons={mons} exams={exams} setExams={setExams} />
				</Tabs.TabPane>
			</Tabs>
		</Card>
	);
}
