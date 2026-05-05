import type { TH09 } from '@/models/th09/typing';
import { DeleteOutlined, EditOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-layout';
import { Button, Input, Popconfirm, Select, Space, Table, Tag } from 'antd';
import moment from 'moment';
import React, { useState } from 'react';
import { useModel } from 'umi';
import TaskForm from '../components/TaskForm';

const TaskList: React.FC = () => {
	const { tasks, addTask, updateTask, deleteTask } = useModel('th09.kanban');
	const [formVisible, setFormVisible] = useState(false);
	const [editingTask, setEditingTask] = useState<TH09.Task | null>(null);

	// Filters
	const [searchText, setSearchText] = useState('');
	const [statusFilter, setStatusFilter] = useState<string>('All');

	// Lọc dữ liệu
	const filteredTasks = tasks.filter((task) => {
		const matchName = task.name.toLowerCase().includes(searchText.toLowerCase());
		const matchStatus = statusFilter === 'All' || task.status === statusFilter;
		return matchName && matchStatus;
	});

	const handleAdd = () => {
		setEditingTask(null);
		setFormVisible(true);
	};

	const handleEdit = (task: TH09.Task) => {
		setEditingTask(task);
		setFormVisible(true);
	};

	const handleSubmit = (values: any) => {
		if (editingTask) {
			updateTask(editingTask.id, values);
		} else {
			addTask(values);
		}
		setFormVisible(false);
	};

	const columns = [
		{
			title: 'Tên công việc',
			dataIndex: 'name',
			key: 'name',
		},
		{
			title: 'Mô tả',
			dataIndex: 'description',
			key: 'description',
			ellipsis: true,
		},
		{
			title: 'Deadline',
			dataIndex: 'deadline',
			key: 'deadline',
			sorter: (a: TH09.Task, b: TH09.Task) => moment(a.deadline).valueOf() - moment(b.deadline).valueOf(),
			render: (text: string) => {
				const isOverdue = moment(text).isBefore(moment(), 'day');
				return <span style={{ color: isOverdue ? 'red' : 'inherit' }}>{text}</span>;
			},
		},
		{
			title: 'Mức độ',
			dataIndex: 'priority',
			key: 'priority',
			render: (priority: string) => {
				let color = 'green';
				if (priority === 'High') color = 'red';
				if (priority === 'Medium') color = 'orange';
				return <Tag color={color}>{priority}</Tag>;
			},
		},
		{
			title: 'Trạng thái',
			dataIndex: 'status',
			key: 'status',
			render: (status: string) => {
				let color = 'default';
				if (status === 'To Do') color = 'processing';
				if (status === 'In Progress') color = 'warning';
				if (status === 'Done') color = 'success';
				return <Tag color={color}>{status}</Tag>;
			},
		},
		{
			title: 'Thao tác',
			key: 'action',
			render: (_: any, record: TH09.Task) => (
				<Space size='middle'>
					<Button type='link' icon={<EditOutlined />} onClick={() => handleEdit(record)}>
						Sửa
					</Button>
					<Popconfirm
						title='Bạn có chắc chắn muốn xóa?'
						onConfirm={() => deleteTask(record.id)}
						okText='Xóa'
						cancelText='Hủy'
					>
						<Button type='link' danger icon={<DeleteOutlined />}>
							Xóa
						</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<PageContainer title='Danh sách công việc'>
			<div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
				<Space>
					<Input
						placeholder='Tìm kiếm theo tên'
						value={searchText}
						onChange={(e) => setSearchText(e.target.value)}
						prefix={<SearchOutlined />}
						style={{ width: 200 }}
						allowClear
					/>
					<Select
						value={statusFilter}
						onChange={setStatusFilter}
						style={{ width: 150 }}
						options={[
							{ value: 'All', label: 'Tất cả trạng thái' },
							{ value: 'To Do', label: 'To Do' },
							{ value: 'In Progress', label: 'In Progress' },
							{ value: 'Done', label: 'Done' },
						]}
					/>
				</Space>
				<Button type='primary' icon={<PlusOutlined />} onClick={handleAdd}>
					Thêm công việc
				</Button>
			</div>

			<Table dataSource={filteredTasks} columns={columns} rowKey='id' pagination={{ pageSize: 10 }} />

			<TaskForm
				visible={formVisible}
				onCancel={() => setFormVisible(false)}
				onSubmit={handleSubmit}
				initialValues={editingTask}
			/>
		</PageContainer>
	);
};

export default TaskList;
