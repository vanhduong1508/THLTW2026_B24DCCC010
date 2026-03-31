import TableBase from '@/components/Table';
import { EyeOutlined, SyncOutlined } from '@ant-design/icons';
import { Button, message, Select, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import FormComponent from '../DangKy/components/Form';
import ChangeClubModal from './components/ChangeClubModal';

const ThanhVienPage = () => {
	const { page, limit, selectedIds, handleView } = useModel('th05.dangky');
	const caulacboModel = useModel('th05.caulacbo');
	const [changeModalVisible, setChangeModalVisible] = useState(false);

	useEffect(() => {
		caulacboModel.getAllModel();
	}, []);

	const handleChangeClubClick = () => {
		if (selectedIds && selectedIds.length > 0) {
			setChangeModalVisible(true);
		} else {
			message.warning('Vui lòng chọn ít nhất 1 thành viên!');
		}
	};

	const columns: any[] = [
		{
			title: 'Họ tên',
			dataIndex: 'hoTen',
			width: 150,
			filterType: 'string',
		},
		{
			title: 'Câu lạc bộ hiện tại',
			dataIndex: 'idCauLacBo',
			width: 250,
			render: (val: string) => {
				const clb = caulacboModel.danhSach.find((c) => c._id === val);
				return clb ? <b>{clb.ten}</b> : 'Không xác định';
			},
			filterType: 'customselect',
			filterCustomSelect: (
				<Select placeholder='Tất cả CLB' allowClear>
					{caulacboModel.danhSach.map((c) => (
						<Select.Option key={c._id} value={c._id}>
							{c.ten}
						</Select.Option>
					))}
				</Select>
			),
		},
		{
			title: 'Email',
			dataIndex: 'email',
			width: 180,
			filterType: 'string',
		},
		{
			title: 'SĐT',
			dataIndex: 'sdt',
			width: 120,
		},
		{
			title: 'Giới tính',
			dataIndex: 'gioiTinh',
			width: 100,
			align: 'center',
		},
		{
			title: 'Sở trường',
			dataIndex: 'soTruong',
			width: 150,
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 100,
			fixed: 'right',
			render: (record: TH05.DangKy) => (
				<>
					<Tooltip title='Xem hồ sơ'>
						<Button onClick={() => handleView(record)} type='link' icon={<EyeOutlined />} />
					</Tooltip>
				</>
			),
		},
	];

	return (
		<>
			<TableBase
				columns={columns}
				dependencies={[page, limit]}
				modelName='th05.dangky'
				dataState='danhSachThanhVien'
				title='Quản lý Thành viên Câu lạc bộ'
				Form={FormComponent}
				rowSelection={true}
				deleteMany={false}
				buttons={{ create: false }}
				otherButtons={
					selectedIds && selectedIds.length > 0
						? [
								<Button key='change-club' type='primary' icon={<SyncOutlined />} onClick={handleChangeClubClick}>
									Chuyển CLB cho {selectedIds.length} thành viên
								</Button>,
						  ]
						: undefined
				}
			/>
			<ChangeClubModal visible={changeModalVisible} setVisible={setChangeModalVisible} />
		</>
	);
};

export default ThanhVienPage;
