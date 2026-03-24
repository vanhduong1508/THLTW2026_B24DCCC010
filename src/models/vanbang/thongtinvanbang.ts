import { message } from 'antd';
import { useState } from 'react';

const KEY = 'VB_THONG_TIN';
const QD_KEY = 'VB_QUYET_DINH';
const SO_VB_KEY = 'VB_SO_VAN_BANG';

export default () => {
	const [danhSach, setDanhSach] = useState<ThongTinVanBang.IRecord[]>([]);
	const [loading, setLoading] = useState<boolean>(false);
	const [visibleForm, setVisibleForm] = useState<boolean>(false);
	const [edit, setEdit] = useState<boolean>(false);
	const [isView, setIsView] = useState<boolean>(false);
	const [record, setRecord] = useState<ThongTinVanBang.IRecord>();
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
		const dataStr = localStorage.getItem(KEY);
		const result: ThongTinVanBang.IRecord[] = dataStr ? JSON.parse(dataStr) : [];

		const qdStr = localStorage.getItem(QD_KEY);
		const qds: QuyetDinhTotNghiep.IRecord[] = qdStr ? JSON.parse(qdStr) : [];

		const joinedResult = result.map((tv) => ({
			...tv,
			quyetDinhTotNghiep: qds.find((q) => q._id === tv.idQuyetDinh),
		}));

		setDanhSach(joinedResult);
		setTotal(joinedResult.length);
		setLoading(false);
		return joinedResult;
	};

	const getModel = async (condParams?: any, _f?: any, _s?: any, _p?: number, _l?: number) => {
		const all = await getAllModel();
		if (!condParams && Object.keys(condition).length === 0) return all;

		const activeCondition = { ...condition, ...condParams };

		let filtered = [...all];
		if (activeCondition.soHieuVanBang)
			filtered = filtered.filter((i) => i.soHieuVanBang.includes(activeCondition.soHieuVanBang));
		if (activeCondition.soVaoSo) filtered = filtered.filter((i) => i.soVaoSo === Number(activeCondition.soVaoSo));
		if (activeCondition.maSinhVien) filtered = filtered.filter((i) => i.maSinhVien === activeCondition.maSinhVien);
		if (activeCondition.hoTen)
			filtered = filtered.filter((i) => i.hoTen.toLowerCase().includes(activeCondition.hoTen.toLowerCase()));
		if (activeCondition.ngaySinh) {
			const d = new Date(activeCondition.ngaySinh).toDateString();
			filtered = filtered.filter((i) => new Date(i.ngaySinh).toDateString() === d);
		}

		setDanhSach(filtered);
		setTotal(filtered.length);
		return filtered;
	};

	const postModel = async (payload: Partial<ThongTinVanBang.IRecord>) => {
		setFormSubmiting(true);
		try {
			const dataStr = localStorage.getItem(KEY);
			const data = dataStr ? JSON.parse(dataStr) : [];
			const newItem = { ...payload, _id: Date.now().toString() } as ThongTinVanBang.IRecord;
			const newData = [...data, newItem];
			localStorage.setItem(KEY, JSON.stringify(newData));

			const qdStr = localStorage.getItem(QD_KEY);
			const qds: QuyetDinhTotNghiep.IRecord[] = qdStr ? JSON.parse(qdStr) : [];
			const qd = qds.find((q) => q._id === newItem.idQuyetDinh);
			if (qd) {
				const svbStr = localStorage.getItem(SO_VB_KEY);
				const svbs: SoVanBang.IRecord[] = svbStr ? JSON.parse(svbStr) : [];
				const svbIndex = svbs.findIndex((s) => s._id === qd.idSoVanBang);
				if (svbIndex > -1) {
					svbs[svbIndex].soVaoSoHienTai += 1;
					localStorage.setItem(SO_VB_KEY, JSON.stringify(svbs));
				}
			}

			message.success('Thêm mới thành công');
			getAllModel();
			setVisibleForm(false);
			return newItem;
		} finally {
			setFormSubmiting(false);
		}
	};

	const putModel = async (id: string, payload: Partial<ThongTinVanBang.IRecord>) => {
		setFormSubmiting(true);
		try {
			const dataStr = localStorage.getItem(KEY);
			const data: ThongTinVanBang.IRecord[] = dataStr ? JSON.parse(dataStr) : [];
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
			const dataStr = localStorage.getItem(KEY);
			const data: ThongTinVanBang.IRecord[] = dataStr ? JSON.parse(dataStr) : [];
			const newData = data.filter((item) => item._id !== id);
			localStorage.setItem(KEY, JSON.stringify(newData));
			message.success('Xóa thành công');
			getAllModel();
			return true;
		} finally {
			setLoading(false);
		}
	};

	const handleEdit = (rec: ThongTinVanBang.IRecord) => {
		setRecord(rec);
		setEdit(true);
		setIsView(false);
		setVisibleForm(true);
	};

	const handleView = (rec: ThongTinVanBang.IRecord) => {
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
