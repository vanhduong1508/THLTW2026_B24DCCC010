export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	///////////////////////////////////
	// DEFAULT MENU
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
	},
	{
		path: '/gioi-thieu',
		name: 'About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		path: '/random-user',
		name: 'RandomUser',
		component: './RandomUser',
		icon: 'ArrowsAltOutlined',
	},
	{
		path: '/todo-list',
		name: 'TodoList',
		icon: 'OrderedListOutlined',
		component: './TodoList',
	},
	{
		path: '/baitap1',
		name: 'BaiTap1',
		icon: 'OrderedListOutlined',
		component: './BaiTap1',
	},

	// {
	// 	path: '/baitap2',
	// 	name: 'BaiTap2',
	// 	icon: 'OrderedListOutlined',
	// 	component: './BaiTap2',
	// },

	{
		path: '/quan-ly-khoa-hoc',
		name: 'KTGK - Quản lý khóa học',
		icon: 'BookOutlined',
		component: './KTGK',
	},

	{
		path: '/thuc-hanh-01',
		name: 'Thực hành 01',
		icon: 'ReadOutlined',
		routes: [
			{
				path: '/thuc-hanh-01/bt1',
				name: 'Bài tập 1',
				component: './th01-bt1',
			},
			{
				path: '/thuc-hanh-01/bt2',
				name: 'Bài tập 2',
				component: './th01-bt2',
			},
		],
	},
	{
		path: '/thuc-hanh-02',
		name: 'Thực hành 02',
		icon: 'ReadOutlined',
		routes: [
			{
				path: '/thuc-hanh-02/bt1',
				name: 'Bài tập 1',
				component: './th02-bt1',
			},
			{
				path: '/thuc-hanh-02/bt2',
				name: 'Bài tập 2',
				component: './th02-bt2',
			},
		],
	},

	// DANH MUC HE THONG
	// {
	// 	name: 'DanhMuc',
	// 	path: '/danh-muc',
	// 	icon: 'copy',
	// 	routes: [
	// 		{
	// 			name: 'ChucVu',
	// 			path: 'chuc-vu',
	// 			component: './DanhMuc/ChucVu',
	// 		},
	// 	],
	// },

	{
		path: '/booking',
		name: 'Thực hành 03 - Quản lý lịch hẹn',
		icon: 'CalendarOutlined',
		routes: [
			{
				path: '/booking/staff',
				name: 'Nhân viên',
				component: './th03/Staff',
			},
			{
				path: '/booking/services',
				name: 'Dịch vụ',
				component: './th03/Services',
			},
			{
				path: '/booking/appointments',
				name: 'Lịch hẹn',
				component: './th03/Appointments',
			},
			{
				path: '/booking/reviews',
				name: 'Đánh giá',
				component: './th03/Reviews',
			},
			{
				path: '/booking/statistics',
				name: 'Thống kê',
				component: './th03/Statistics',
			},
		],
	},

	{
		path: '/van-bang',
		name: 'Thực hành 04 - Quản lý văn bằng',
		icon: 'SolutionOutlined',
		routes: [
			{
				path: '/van-bang/so-van-bang',
				name: 'Sổ văn bằng',
				component: './th04/SoVanBang',
			},
			{
				path: '/van-bang/quyet-dinh',
				name: 'Quyết định tốt nghiệp',
				component: './th04/QuyetDinhTotNghiep',
			},
			{
				path: '/van-bang/cau-hinh',
				name: 'Cấu hình phụ lục',
				component: './th04/CauHinhPhuLuc',
			},
			{
				path: '/van-bang/thong-tin',
				name: 'Thông tin văn bằng',
				component: './th04/ThongTinVanBang',
			},
			{
				path: '/van-bang/tra-cuu',
				name: 'Tra cứu văn bằng',
				component: './th04/TraCuu',
			},
		],
	},

	{
		path: '/thuc-hanh-05',
		name: 'Thực hành 05 - Quản lý CLB',
		icon: 'TeamOutlined',
		routes: [
			{
				path: '/thuc-hanh-05/cau-lac-bo',
				name: 'Danh sách CLB',
				component: './th05/CauLacBo',
			},
			{
				path: '/thuc-hanh-05/dang-ky',
				name: 'Đơn đăng ký',
				component: './th05/DangKy',
			},
			{
				path: '/thuc-hanh-05/thanh-vien',
				name: 'Thành viên CLB',
				component: './th05/ThanhVien',
			},
			{
				path: '/thuc-hanh-05/thong-ke',
				name: 'Báo cáo thống kê',
				component: './th05/ThongKe',
			},
		],
	},

	{
		path: '/thuc-hanh-06',
		name: 'Thực hành 06 - Lập kế hoạch du lịch',
		icon: 'CompassOutlined',
		routes: [
			{
				path: '/thuc-hanh-06/kham-pha',
				name: 'Khám phá',
				component: './th06/KhamPha',
			},
			{
				path: '/thuc-hanh-06/lich-trinh',
				name: 'Lịch trình',
				component: './th06/LichTrinh',
			},
			{
				path: '/thuc-hanh-06/ngan-sach',
				name: 'Ngân sách',
				component: './th06/NganSach',
			},
			{
				path: '/thuc-hanh-06/admin-diem-den',
				name: 'QL Điểm đến',
				component: './th06/AdminDiemDen',
			},
			{
				path: '/thuc-hanh-06/admin-thong-ke',
				name: 'Thống kê',
				component: './th06/AdminThongKe',
			},
		],
	},

	{
		path: '/thuc-hanh-07',
		name: 'Thực hành 07 - Blog Cá nhân',
		icon: 'SolutionOutlined',
		routes: [
			{
				path: '/thuc-hanh-07/blog',
				name: 'Blog',
				component: './th07/Blog',
			},
			{
				path: '/thuc-hanh-07/blog/:slug',
				name: 'Chi tiết bài viết',
				component: './th07/BlogDetail',
				hideInMenu: true,
			},
			{
				path: '/thuc-hanh-07/about',
				name: 'Giới thiệu',
				component: './th07/About',
			},
			{
				path: '/thuc-hanh-07/admin-posts',
				name: 'Quản lý bài viết',
				component: './th07/Admin/Posts',
			},
			{
				path: '/thuc-hanh-07/admin-tags',
				name: 'Quản lý thẻ',
				component: './th07/Admin/Tags',
			},
		],
	},

	{
		path: '/fitness',
		name: 'Thực hành 08 - Theo dõi sức khỏe',
		icon: 'HeartOutlined',
		routes: [
			{
				path: '/fitness/dashboard',
				name: 'Dashboard',
				component: './th08/Dashboard',
			},
			{
				path: '/fitness/workout-log',
				name: 'Nhật ký tập luyện',
				component: './th08/WorkoutLog',
			},
			{
				path: '/fitness/health-log',
				name: 'Chỉ số sức khỏe',
				component: './th08/HealthLog',
			},
			{
				path: '/fitness/goals',
				name: 'Quản lý mục tiêu',
				component: './th08/GoalManagement',
			},
			{
				path: '/fitness/exercises',
				name: 'Thư viện bài tập',
				component: './th08/ExerciseLibrary',
			},
		],
	},
	{
		path: '/thuc-hanh-09',
		name: 'Thực hành 09 - Kanban Board',
		icon: 'ProjectOutlined',
		routes: [
			{
				path: '/thuc-hanh-09/dashboard',
				name: 'Dashboard',
				component: './th09/Dashboard',
			},
			{
				path: '/thuc-hanh-09/kanban',
				name: 'Kanban Board',
				component: './th09/KanbanBoard',
			},
			{
				path: '/thuc-hanh-09/tasks',
				name: 'Danh sách Task',
				component: './th09/TaskList',
			},
		],
	},
	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},
	{
		path: '/',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},
];
