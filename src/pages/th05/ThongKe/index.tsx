import {
	CheckCircleOutlined,
	CloseCircleOutlined,
	ProfileOutlined,
	SyncOutlined,
	TeamOutlined,
} from '@ant-design/icons';
import { Card, Col, Row, Statistic } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const ThongKePage = () => {
	const caulacboModel = useModel('th05.caulacbo');
	const dangkyModel = useModel('th05.dangky');

	useEffect(() => {
		caulacboModel.getAllModel();
		dangkyModel.getAllModel();
	}, []);

	const t_clubs = caulacboModel.danhSach.length;
	const t_applications = dangkyModel.danhSach.length;
	const t_pending = dangkyModel.danhSach.filter((d) => d.trangThai === 'Pending').length;
	const t_approved = dangkyModel.danhSach.filter((d) => d.trangThai === 'Approved').length;
	const t_rejected = dangkyModel.danhSach.filter((d) => d.trangThai === 'Rejected').length;

	return (
		<div style={{ padding: 24 }}>
			<h2>Báo cáo Thống kê</h2>
			<Row gutter={[16, 16]}>
				<Col xs={24} sm={12} md={8}>
					<Card>
						<Statistic
							title='Tổng số Câu lạc bộ'
							value={t_clubs}
							prefix={<TeamOutlined style={{ color: '#1890ff' }} />}
							valueStyle={{ color: '#1890ff' }}
						/>
					</Card>
				</Col>
				<Col xs={24} sm={12} md={8}>
					<Card>
						<Statistic
							title='Tổng số Đơn đăng ký'
							value={t_applications}
							prefix={<ProfileOutlined style={{ color: '#722ed1' }} />}
							valueStyle={{ color: '#722ed1' }}
						/>
					</Card>
				</Col>
			</Row>

			<h3 style={{ marginTop: 24 }}>Thống kê Trạng thái Đơn đăng ký</h3>
			<Row gutter={[16, 16]}>
				<Col xs={24} sm={8}>
					<Card>
						<Statistic
							title='Chờ duyệt'
							value={t_pending}
							prefix={<SyncOutlined spin style={{ color: '#faad14' }} />}
							valueStyle={{ color: '#faad14' }}
						/>
					</Card>
				</Col>
				<Col xs={24} sm={8}>
					<Card>
						<Statistic
							title='Đã duyệt / Tổng Thành viên'
							value={t_approved}
							prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
							valueStyle={{ color: '#52c41a' }}
						/>
					</Card>
				</Col>
				<Col xs={24} sm={8}>
					<Card>
						<Statistic
							title='Từ chối'
							value={t_rejected}
							prefix={<CloseCircleOutlined style={{ color: '#ff4d4f' }} />}
							valueStyle={{ color: '#ff4d4f' }}
						/>
					</Card>
				</Col>
			</Row>
		</div>
	);
};

export default ThongKePage;
