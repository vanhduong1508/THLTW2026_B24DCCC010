import { message } from 'antd';
import { useState } from 'react';

const KEY = 'TH05_DANG_KY';

export default () => {
	const [danhSach, setDanhSach] = useState<TH05.DangKy[]>([]);
	const [loading, setLoading] = useState<boolean>(false);
	const [visibleForm, setVisibleForm] = useState<boolean>(false);
	const [edit, setEdit] = useState<boolean>(false);
	const [isView, setIsView] = useState<boolean>(false);
	const [record, setRecord] = useState<TH05.DangKy>();
	const [page, setPage] = useState<number>(1);
	const [limit, setLimit] = useState<number>(10);
	const [total, setTotal] = useState<number>(0);
	const [filters, setFilters] = useState<any[]>([]);
	const [condition, setCondition] = useState<any>({});
	const [selectedIds, setSelectedIds] = useState<string[]>();
	const [formSubmiting, setFormSubmiting] = useState<boolean>(false);
	const [sort, setSort] = useState<any>();

	const getAllModel = async () => {
		setLoading(true);
		const data = localStorage.getItem(KEY);
		const result: TH05.DangKy[] = data ? JSON.parse(data) : [];
		setDanhSach(result);
		setTotal(result.length);
		setLoading(false);
		return result;
	};

	const getModel = async () => getAllModel();

	const postModel = async (payload: Partial<TH05.DangKy>) => {
		setFormSubmiting(true);
		try {
			const data = await getAllModel();
			const newItem = { ...payload, _id: Date.now().toString(), trangThai: 'Pending', lichSu: [] } as TH05.DangKy;
			const newData = [...data, newItem];
			localStorage.setItem(KEY, JSON.stringify(newData));
			message.success('Thêm mới thành công');
			getAllModel();
			setVisibleForm(false);
			return newItem;
		} finally {
			setFormSubmiting(false);
		}
	};

	const putModel = async (id: string, payload: Partial<TH05.DangKy>) => {
		setFormSubmiting(true);
		try {
			const data = await getAllModel();
			const newData = data.map((item) => (item._id === id ? { ...item, ...payload } : item));
			localStorage.setItem(KEY, JSON.stringify(newData));
			message.success('Cập nhật thành công');
			getAllModel();
			setVisibleForm(false);
			return payload;
		} finally {
			setFormSubmiting(false);
		}
	};

	const deleteModel = async (id: string) => {
		setLoading(true);
		try {
			const data = await getAllModel();
			const newData = data.filter((item) => item._id !== id);
			localStorage.setItem(KEY, JSON.stringify(newData));
			message.success('Xóa thành công');
			getAllModel();
			return true;
		} finally {
			setLoading(false);
		}
	};

	const updateStatus = async (ids: string[], status: 'Approved' | 'Rejected', reason?: string) => {
		setFormSubmiting(true);
		try {
			const data = await getAllModel();
			const now = new Date();
			const timeStr = `${now.getHours()}:${now.getMinutes()} ${now.getDate()}/${
				now.getMonth() + 1
			}/${now.getFullYear()}`;
			let logMsg = `Admin đã ${status} vào lúc ${timeStr}`;
			if (status === 'Rejected' && reason) {
				logMsg += ` với lý do: ${reason}`;
			}

			const newData = data.map((item) => {
				if (ids.includes(item._id)) {
					const lichSu = item.lichSu || [];
					return { ...item, trangThai: status, ghiChu: reason || item.ghiChu, lichSu: [logMsg, ...lichSu] };
				}
				return item;
			});
			localStorage.setItem(KEY, JSON.stringify(newData));
			message.success('Cập nhật trạng thái thành công');
			getAllModel();
			setSelectedIds([]); // Clear selection after action
			return true;
		} finally {
			setFormSubmiting(false);
		}
	};

	const changeClub = async (ids: string[], newClubId: string) => {
		setFormSubmiting(true);
		try {
			const data = await getAllModel();
			const newData = data.map((item) => {
				if (ids.includes(item._id)) {
					const lichSu = item.lichSu || [];
					const now = new Date();
					const timeStr = `${now.getHours()}:${now.getMinutes()} ${now.getDate()}/${
						now.getMonth() + 1
					}/${now.getFullYear()}`;
					return {
						...item,
						idCauLacBo: newClubId,
						lichSu: [`Admin đã chuyển CLB mới vào lúc ${timeStr}`, ...lichSu],
					};
				}
				return item;
			});
			localStorage.setItem(KEY, JSON.stringify(newData));
			message.success('Chuyển CLB thành công');
			getAllModel();
			setSelectedIds([]);
			return true;
		} finally {
			setFormSubmiting(false);
		}
	};

	const handleEdit = (rec: TH05.DangKy) => {
		setRecord(rec);
		setEdit(true);
		setIsView(false);
		setVisibleForm(true);
	};

	const handleView = (rec: TH05.DangKy) => {
		setRecord(rec);
		setEdit(false);
		setIsView(true);
		setVisibleForm(true);
	};

	const danhSachThanhVien = danhSach.filter((x: TH05.DangKy) => x.trangThai === 'Approved');

	return {
		danhSach,
		danhSachThanhVien,
		loading,
		visibleForm,
		setVisibleForm,
		edit,
		setEdit,
		record,
		setRecord,
		isView,
		setIsView,
		sort,
		setSort,
		page,
		setPage,
		limit,
		setLimit,
		total,
		setTotal,
		filters,
		setFilters,
		condition,
		setCondition,
		selectedIds,
		setSelectedIds,
		formSubmiting,
		setFormSubmiting,
		getAllModel,
		getModel,
		postModel,
		putModel,
		deleteModel,
		updateStatus,
		changeClub,
		handleEdit,
		handleView,
	};
};
