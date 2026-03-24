import TableBase from '@/components/Table';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Popconfirm, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import Form from './components/Form';

const ThongTinVanBangPage = () => {
	const { page, limit, deleteModel, handleEdit } = useModel('vanbang.thongtinvanbang');
	const { getAllModel: getAllCauHinhPhuLuc } = useModel('vanbang.cauhinhphuluc');
	const [cauHinhPhuLuc, setCauHinhPhuLuc] = useState<any[]>([]);

	useEffect(() => {
		getAllCauHinhPhuLuc().then(setCauHinhPhuLuc);
	}, []);

	const columns: any[] = [
		{
			title: 'Số vào sổ',
			dataIndex: 'soVaoSo',
			width: 100,
			align: 'center',
			sortable: true,
			filterType: 'number',
		},
		{
			title: 'Số hiệu văn bằng',
			dataIndex: 'soHieuVanBang',
			width: 150,
			filterType: 'string',
			sortable: true,
		},
		{
			title: 'Mã SV',
			dataIndex: 'maSinhVien',
			width: 100,
			filterType: 'string',
		},
		{
			title: 'Họ tên',
			dataIndex: 'hoTen',
			width: 200,
			filterType: 'string',
		},
		{
			title: 'Ngày sinh',
			dataIndex: 'ngaySinh',
			width: 120,
			align: 'center',
			render: (val: any) => val && new Date(val).toLocaleDateString('vi-VN'),
			filterType: 'date',
		},
		{
			title: 'Quyết định',
			dataIndex: 'idQuyetDinh',
			width: 150,
			render: (val: any, record: any) => record.quyetDinhTotNghiep?.soQuyetDinh,
		},
		...cauHinhPhuLuc.map((item) => ({
			title: item.tenTruong,
			dataIndex: ['duLieuPhuLuc', item.maTruong],
			width: 150,
			render: (val: any) => {
				if (item.kieuDuLieu === 'Date') return val && new Date(val).toLocaleDateString('vi-VN');
				return val;
			},
		})),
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
							onConfirm={() => deleteModel(record._id)}
							title='Bạn có chắc chắn muốn xóa thông tin văn bằng này?'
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
			modelName='vanbang.thongtinvanbang'
			title='Thông tin văn bằng'
			Form={Form}
		/>
	);
};

export default ThongTinVanBangPage;
