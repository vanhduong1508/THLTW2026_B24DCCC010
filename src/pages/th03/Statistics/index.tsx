import { Card, Col, Row, Statistic, Table } from 'antd';
import React, { useMemo } from 'react';
import { useModel } from 'umi';

const TrangThongKe: React.FC = () => {
	const { dsLichHen, dsDichVu, dsNhanVien } = useModel('booking');

	// Tính toán các số liệu thống kê
	const thongKe = useMemo(() => {
		const lichXong = dsLichHen.filter((l) => l.trangThai === 'COMPLETED');
		const tongDoanhThu = lichXong.reduce((tong, l) => tong + (dsDichVu.find((d) => d.id === l.idDichVu)?.gia || 0), 0);

		// Doanh thu theo dịch vụ
		const theoDichVu = dsDichVu.map((d) => ({
			ten: d.ten,
			doanhThu: lichXong.filter((l) => l.idDichVu === d.id).reduce((sum, l) => sum + d.gia, 0),
		}));

		// Doanh thu theo nhân viên
		const theoNhanVien = dsNhanVien.map((n) => ({
			ten: n.ten,
			doanhThu: lichXong
				.filter((l) => l.idNhanVien === n.id)
				.reduce((sum, l) => sum + (dsDichVu.find((d) => d.id === l.idDichVu)?.gia || 0), 0),
		}));

		return { tongDoanhThu, soLichXong: lichXong.length, theoDichVu, theoNhanVien };
	}, [dsLichHen, dsDichVu, dsNhanVien]);

	return (
		<div style={{ padding: 24 }}>
			<Row gutter={16}>
				<Col span={12}>
					<Card>
						<Statistic title='Tổng doanh thu' value={thongKe.tongDoanhThu} suffix='VND' />
					</Card>
				</Col>
				<Col span={12}>
					<Card>
						<Statistic title='Lịch hẹn hoàn thành' value={thongKe.soLichXong} />
					</Card>
				</Col>
			</Row>

			<Row gutter={16} style={{ marginTop: 24 }}>
				<Col span={12}>
					<Card title='Doanh thu theo dịch vụ'>
						<Table
							dataSource={thongKe.theoDichVu}
							pagination={false}
							rowKey='ten'
							columns={[
								{ title: 'Dịch vụ', dataIndex: 'ten' },
								{ title: 'Doanh thu', dataIndex: 'doanhThu', render: (g) => g.toLocaleString() },
							]}
						/>
					</Card>
				</Col>
				<Col span={12}>
					<Card title='Doanh thu theo nhân viên'>
						<Table
							dataSource={thongKe.theoNhanVien}
							pagination={false}
							rowKey='ten'
							columns={[
								{ title: 'Nhân viên', dataIndex: 'ten' },
								{ title: 'Doanh thu', dataIndex: 'doanhThu', render: (g) => g.toLocaleString() },
							]}
						/>
					</Card>
				</Col>
			</Row>
		</div>
	);
};

export default TrangThongKe;
