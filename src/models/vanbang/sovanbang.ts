import { message } from 'antd';
import { useState } from 'react';

const KEY = 'VB_SO_VAN_BANG';

export default () => {
	const [danhSach, setDanhSach] = useState<SoVanBang.IRecord[]>([]);
	const [loading, setLoading] = useState<boolean>(false);
	const [visibleForm, setVisibleForm] = useState<boolean>(false);
	const [edit, setEdit] = useState<boolean>(false);
	const [isView, setIsView] = useState<boolean>(false);
	const [record, setRecord] = useState<SoVanBang.IRecord>();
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
		const result = data ? JSON.parse(data) : [];
		setDanhSach(result);
		setTotal(result.length);
		setLoading(false);
		return result;
	};

	const getModel = async () => getAllModel();

	const postModel = async (payload: Partial<SoVanBang.IRecord>) => {
		setFormSubmiting(true);
		try {
			const data = await getAllModel();
			const newItem = { ...payload, _id: Date.now().toString() } as SoVanBang.IRecord;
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

	const putModel = async (id: string, payload: Partial<SoVanBang.IRecord>) => {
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

	const handleEdit = (rec: SoVanBang.IRecord) => {
		setRecord(rec);
		setEdit(true);
		setIsView(false);
		setVisibleForm(true);
	};

	const handleView = (rec: SoVanBang.IRecord) => {
		setRecord(rec);
		setEdit(false);
		setIsView(true);
		setVisibleForm(true);
	};

	return {
		danhSach,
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
		handleEdit,
		handleView,
	};
};
