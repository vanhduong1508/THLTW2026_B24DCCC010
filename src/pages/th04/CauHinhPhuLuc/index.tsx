import TableBase from '@/components/Table';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Popconfirm, Tooltip } from 'antd';
import { useModel } from 'umi';
import Form from './components/Form';

const CauHinhPhuLucPage = () => {
	const { getModel, page, limit, deleteModel, handleEdit } = useModel('vanbang.cauhinhphuluc');

	const columns: any[] = [
		{
			title: 'Tên trường',
			dataIndex: 'tenTruong',
			width: 200,
			filterType: 'string',
			sortable: true,
		},
		{
			title: 'Mã trường',
			dataIndex: 'maTruong',
			width: 150,
			filterType: 'string',
			sortable: true,
		},
		{
			title: 'Kiểu dữ liệu',
			dataIndex: 'kieuDuLieu',
			width: 150,
			filterType: 'select',
			filterData: ['String', 'Number', 'Date'],
			sortable: true,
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
							title='Bạn có chắc chắn muốn xóa trường thông tin này?'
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
			modelName='vanbang.cauhinhphuluc'
			title='Cấu hình phụ lục văn bằng'
			Form={Form}
		/>
	);
};

export default CauHinhPhuLucPage;
