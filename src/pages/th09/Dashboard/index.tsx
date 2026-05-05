import { CheckCircleOutlined, ClockCircleOutlined, ProjectOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-layout';
import { Card, Col, Row, Statistic } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';

const Dashboard = () => {
	const { tasks } = useModel('th09.kanban' as any);

	const totalTasks = tasks.length;
	const completedTasks = tasks.filter((t: any) => t.status === 'Done').length;
	const overdueTasks = tasks.filter(
		(t: any) => t.status !== 'Done' && moment(t.deadline).isBefore(moment(), 'day'),
	).length;

	return (
		<PageContainer title='Dashboard Quản lý công việc'>
			<Row gutter={[16, 16]}>
				<Col xs={24} sm={8}>
					<Card>
						<Statistic
							title='Tổng số Task'
							value={totalTasks}
							prefix={<ProjectOutlined style={{ color: '#1890ff' }} />}
						/>
					</Card>
				</Col>
				<Col xs={24} sm={8}>
					<Card>
						<Statistic
							title='Task đã hoàn thành'
							value={completedTasks}
							valueStyle={{ color: '#52c41a' }}
							prefix={<CheckCircleOutlined />}
						/>
					</Card>
				</Col>
				<Col xs={24} sm={8}>
					<Card>
						<Statistic
							title='Task quá hạn'
							value={overdueTasks}
							valueStyle={{ color: '#cf1322' }}
							prefix={<ClockCircleOutlined />}
						/>
					</Card>
				</Col>
			</Row>
		</PageContainer>
	);
};

export default Dashboard;
