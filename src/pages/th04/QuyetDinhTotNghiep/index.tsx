import TableBase from '@/components/Table';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Popconfirm, Tooltip } from 'antd';
import { useModel } from 'umi';
import Form from './components/Form';

const QuyetDinhTotNghiepPage = () => {
	const { getModel, page, limit, deleteModel, handleEdit } = useModel('vanbang.quyetdinhtotnghiep');

	const columns: any[] = [
		{
			title: 'Số quyết định',
			dataIndex: 'soQuyetDinh',
			width: 150,
			filterType: 'string',
			sortable: true,
		},
		{
			title: 'Ngày ban hành',
			dataIndex: 'ngayBanHanh',
			width: 150,
			align: 'center',
			render: (val: any) => val && new Date(val).toLocaleDateString('vi-VN'),
			filterType: 'date',
			sortable: true,
		},
		{
			title: 'Trích yếu',
			dataIndex: 'trichYeu',
			width: 250,
			filterType: 'string',
		},
		{
			title: 'Sổ văn bằng',
			dataIndex: 'idSoVanBang',
			width: 200,
			render: (val: any, record: any) => record.soVanBang?.ten,
		},
		{
			title: 'Lượt tra cứu',
			dataIndex: 'soLuotTraCuu',
			width: 100,
			align: 'center',
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (record: any) => (
				<>
					<Tooltip title='Chỉnh sửa'>
						<Button onClick={() => handleEdit(record)} type='link' icon={<EditOutlined />} />
					</Tooltip>
					<Tooltip title='Xóa'>
						<Popconfirm
							onConfirm={() => deleteModel(record._id, getModel)}
							title='Bạn có chắc chắn muốn xóa quyết định này?'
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
			modelName='vanbang.quyetdinhtotnghiep'
			title='Quyết định tốt nghiệp'
			Form={Form}
		/>
	);
};

export default QuyetDinhTotNghiepPage;
