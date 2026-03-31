import TableBase from '@/components/Table';
import { DeleteOutlined, EditOutlined, TeamOutlined } from '@ant-design/icons';
import { Avatar, Button, Popconfirm, Tag, Tooltip } from 'antd';
import { history, useModel } from 'umi';
import Form from './components/Form';

const CauLacBoPage = () => {
	const { page, limit, deleteModel, handleEdit } = useModel('th05.caulacbo');

	const columns: any[] = [
		{
			title: 'Ảnh',
			dataIndex: 'anhDaiDien',
			width: 80,
			align: 'center',
			render: (val: string) => <Avatar src={val || 'https://joeschmoe.io/api/v1/random'} size='large' />,
		},
		{
			title: 'Tên câu lạc bộ',
			dataIndex: 'ten',
			width: 250,
			filterType: 'string', // Cho phép tìm kiếm
			sortable: true, // Cho phép sort
		},
		{
			title: 'Ngày thành lập',
			dataIndex: 'ngayThanhLap',
			width: 150,
			align: 'center',
			sortable: true,
		},
		{
			title: 'Chủ nhiệm',
			dataIndex: 'chuNhiem',
			width: 200,
			filterType: 'string',
		},
		{
			title: 'Hoạt động',
			dataIndex: 'hoatDong',
			width: 120,
			align: 'center',
			render: (val: boolean) => <Tag color={val ? 'green' : 'red'}>{val ? 'Có' : 'Không'}</Tag>,
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 140,
			fixed: 'right',
			render: (record: TH05.CauLacBo) => (
				<>
					<Tooltip title='Thành viên CLB'>
						<Button
							onClick={() => {
								// Chuyển hướng sang trang thành viên, truyền ID CLB qua URL hoặc state
								history.push(`/thuc-hanh-05/thanh-vien?idCauLacBo=${record._id}`);
							}}
							type='link'
							icon={<TeamOutlined />}
						/>
					</Tooltip>
					<Tooltip title='Chỉnh sửa'>
						<Button onClick={() => handleEdit(record)} type='link' icon={<EditOutlined />} />
					</Tooltip>
					<Tooltip title='Xóa'>
						<Popconfirm
							onConfirm={() => deleteModel(record._id)}
							title='Bạn có chắc chắn muốn xóa Câu lạc bộ này?'
							placement='topLeft'
						>
							<Button danger type='link' icon={<DeleteOutlined />} />
						</Popconfirm>
					</Tooltip>
				</>
			),
		},
	];

	return (
		<TableBase
			columns={columns}
			dependencies={[page, limit]}
			modelName='th05.caulacbo'
			title='Danh sách câu lạc bộ'
			Form={Form}
		/>
	);
};

export default CauLacBoPage;
