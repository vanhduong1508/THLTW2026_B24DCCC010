import { Tabs } from 'antd';
import LichHoc from './LichHoc';
import MonHoc from './MonHoc';
import MucTieu from './MucTieu';

const { TabPane } = Tabs;

export default function Th01Bt2() {
	return (
		<Tabs defaultActiveKey='1'>
			<TabPane tab='Môn học' key='1'>
				<MonHoc />
			</TabPane>

			<TabPane tab='Lịch học' key='2'>
				<LichHoc />
			</TabPane>

			<TabPane tab='Mục tiêu tháng' key='3'>
				<MucTieu />
			</TabPane>
		</Tabs>
	);
}
