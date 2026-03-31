import TableBase from '@/components/Table';
import { CheckOutlined, CloseOutlined, DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import { Button, message, Popconfirm, Tag, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import FormComponent from './components/Form';
import RejectModal from './components/RejectModal';

const DangKyPage = () => {
	const { page, limit, deleteModel, handleEdit, handleView, selectedIds, updateStatus } = useModel('th05.dangky');
	const caulacboModel = useModel('th05.caulacbo');
	const [rejectVisible, setRejectVisible] = useState(false);

	useEffect(() => {
		caulacboModel.getAllModel();
	}, []);

	const handleApproveMany = () => {
		if (selectedIds && selectedIds.length > 0) {
			updateStatus(selectedIds, 'Approved');
		} else {
			message.warning('Vui lòng chọn ít nhất 1 đơn!');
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
			title: 'Câu lạc bộ',
			dataIndex: 'idCauLacBo',
			width: 200,
			render: (val: string) => {
				const clb = caulacboModel.danhSach.find((c) => c._id === val);
				return clb?.ten || 'Không xác định';
			},
			filterType: 'select',
			filterData: caulacboModel.danhSach.map((c) => ({ label: c.ten, value: c._id })),
		},
		{
			title: 'SĐT',
			dataIndex: 'sdt',
			width: 120,
		},
		{
			title: 'Trạng thái',
			dataIndex: 'trangThai',
			width: 120,
			align: 'center',
			render: (val: string) => {
				let color = 'default';
				if (val === 'Approved') color = 'success';
				else if (val === 'Rejected') color = 'error';
				else if (val === 'Pending') color = 'processing';
				return <Tag color={color}>{val}</Tag>;
			},
			filterType: 'select',
			filterData: [
				{ label: 'Pending', value: 'Pending' },
				{ label: 'Approved', value: 'Approved' },
				{ label: 'Rejected', value: 'Rejected' },
			],
		},
		{
			title: 'Ghi chú',
			dataIndex: 'ghiChu',
			width: 150,
			ellipsis: true,
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 140,
			fixed: 'right',
			render: (record: TH05.DangKy) => (
				<>
					<Tooltip title='Xem chi tiết'>
						<Button onClick={() => handleView(record)} type='link' icon={<EyeOutlined />} />
					</Tooltip>
					<Tooltip title='Chỉnh sửa'>
						<Button onClick={() => handleEdit(record)} type='link' icon={<EditOutlined />} />
					</Tooltip>
					<Tooltip title='Xóa'>
						<Popconfirm onConfirm={() => deleteModel(record._id)} title='Xóa đơn đăng ký này?' placement='topLeft'>
							<Button danger type='link' icon={<DeleteOutlined />} />
						</Popconfirm>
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
				title='Quản lý Đơn đăng ký'
				Form={FormComponent}
				rowSelection={true}
				deleteMany={false}
				otherButtons={
					selectedIds && selectedIds.length > 0
						? [
								<Button
									key='approve'
									type='primary'
									style={{ backgroundColor: '#52c41a', borderColor: '#52c41a' }}
									icon={<CheckOutlined />}
									onClick={handleApproveMany}
								>
									Duyệt {selectedIds.length} đơn
								</Button>,
								<Button
									key='reject'
									type='primary'
									danger
									icon={<CloseOutlined />}
									onClick={() => setRejectVisible(true)}
								>
									Từ chối {selectedIds.length} đơn
								</Button>,
						  ]
						: []
				}
			/>
			<RejectModal visible={rejectVisible} setVisible={setRejectVisible} />
		</>
	);
};

export default DangKyPage;
