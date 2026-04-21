import type { TH07 } from '@/models/th07/typing';
import { DeleteOutlined, EditOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Card, Col, Form, Input, Modal, Popconfirm, Row, Select, Space, Table, Tag, Typography } from 'antd';
import moment from 'moment';
import { useState } from 'react';
import { useModel } from 'umi';

const { Title } = Typography;
const { Option } = Select;

const AdminPosts = () => {
	const { posts, tags, author, addPost, updatePost, deletePost } = useModel('th07.blog' as any) as any;
	const [form] = Form.useForm();
	const [isModalVisible, setIsModalVisible] = useState(false);
	const [editingPost, setEditingPost] = useState<TH07.Post | null>(null);

	const [searchText, setSearchText] = useState('');
	const [statusFilter, setStatusFilter] = useState<'All' | 'Draft' | 'Published'>('All');

	const filteredData = posts.filter((post: any) => {
		const matchesSearch = post.title.toLowerCase().includes(searchText.toLowerCase());
		const matchesStatus = statusFilter === 'All' ? true : post.status === statusFilter;
		return matchesSearch && matchesStatus;
	});

	const showModal = (post?: TH07.Post) => {
		if (post) {
			setEditingPost(post);
			form.setFieldsValue(post);
		} else {
			setEditingPost(null);
			form.resetFields();
			form.setFieldsValue({ status: 'Published', author: author.name });
		}
		setIsModalVisible(true);
	};

	const handleOk = () => {
		form.validateFields().then((values) => {
			if (editingPost) {
				updatePost(editingPost.id, values);
			} else {
				addPost(values);
			}
			setIsModalVisible(false);
		});
	};

	const columns = [
		{
			title: 'Tiêu đề',
			dataIndex: 'title',
			key: 'title',
			width: '30%',
			render: (text: string, record: TH07.Post) => (
				<div style={{ fontWeight: 500 }}>
					{text}
					<br />
					<small style={{ color: '#8c8c8c' }}>/{record.slug}</small>
				</div>
			),
		},
		{
			title: 'Trạng thái',
			dataIndex: 'status',
			key: 'status',
			render: (status: string) => (
				<Tag color={status === 'Published' ? 'green' : 'orange'}>{status === 'Published' ? 'Đã đăng' : 'Nháp'}</Tag>
			),
		},
		{
			title: 'Thẻ',
			dataIndex: 'tags',
			key: 'tags',
			render: (tagsList: string[]) => (
				<>
					{tagsList.map((tag) => (
						<Tag key={tag} color='blue' style={{ marginBottom: '4px' }}>
							{tag}
						</Tag>
					))}
				</>
			),
		},
		{
			title: 'Lượt xem',
			dataIndex: 'viewCount',
			key: 'viewCount',
			align: 'center' as const,
		},
		{
			title: 'Ngày tạo',
			dataIndex: 'createdAt',
			key: 'createdAt',
			render: (date: string) => moment(date).format('DD/MM/YYYY HH:mm'),
		},
		{
			title: 'Thao tác',
			key: 'action',
			render: (_: any, record: TH07.Post) => (
				<Space size='middle'>
					<Button type='text' icon={<EditOutlined />} onClick={() => showModal(record)} />
					<Popconfirm
						title='Bạn có chắc chắn muốn xóa bài viết này?'
						onConfirm={() => deletePost(record.id)}
						okText='Xóa'
						cancelText='Hủy'
					>
						<Button type='text' danger icon={<DeleteOutlined />} />
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<div style={{ padding: '24px' }}>
			<Card bordered={false} style={{ borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
				<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
					<Title level={3} style={{ margin: 0 }}>
						Quản lý Bài viết
					</Title>
					<Button type='primary' icon={<PlusOutlined />} onClick={() => showModal()}>
						Thêm bài viết
					</Button>
				</div>

				<Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
					<Col xs={24} sm={16} md={12} lg={8}>
						<Input
							placeholder='Tìm kiếm theo tiêu đề...'
							prefix={<SearchOutlined />}
							value={searchText}
							onChange={(e) => setSearchText(e.target.value)}
							allowClear
						/>
					</Col>
					<Col xs={24} sm={8} md={6} lg={4}>
						<Select style={{ width: '100%' }} value={statusFilter} onChange={(val) => setStatusFilter(val)}>
							<Option value='All'>Tất cả trạng thái</Option>
							<Option value='Published'>Đã đăng</Option>
							<Option value='Draft'>Nháp</Option>
						</Select>
					</Col>
				</Row>

				<Table
					columns={columns}
					dataSource={filteredData}
					rowKey='id'
					pagination={{ pageSize: 10 }}
					style={{ borderRadius: '8px', overflow: 'hidden' }}
				/>
			</Card>

			<Modal
				title={editingPost ? 'Chỉnh sửa bài viết' : 'Thêm bài viết mới'}
				visible={isModalVisible}
				onOk={handleOk}
				onCancel={() => setIsModalVisible(false)}
				width={800}
				destroyOnClose
			>
				<Form form={form} layout='vertical'>
					<Row gutter={16}>
						<Col span={16}>
							<Form.Item name='title' label='Tiêu đề' rules={[{ required: true, message: 'Vui lòng nhập tiêu đề!' }]}>
								<Input placeholder='Ví dụ: Cách sử dụng Hooks trong React' />
							</Form.Item>
						</Col>
						<Col span={8}>
							<Form.Item name='slug' label='Slug' rules={[{ required: true, message: 'Vui lòng nhập slug!' }]}>
								<Input placeholder='cach-su-dung-hooks' />
							</Form.Item>
						</Col>
					</Row>

					<Form.Item name='summary' label='Tóm tắt' rules={[{ required: true, message: 'Vui lòng nhập tóm tắt!' }]}>
						<Input.TextArea rows={2} placeholder='Viết một câu tóm tắt ngắn gọn cho bài viết' />
					</Form.Item>

					<Form.Item
						name='content'
						label='Nội dung (Markdown)'
						rules={[{ required: true, message: 'Vui lòng nhập nội dung!' }]}
					>
						<Input.TextArea rows={10} placeholder='Nhập nội dung bài viết hỗ trợ định dạng Markdown' />
					</Form.Item>

					<Row gutter={16}>
						<Col span={16}>
							<Form.Item
								name='thumbnail'
								label='URL Ảnh đại diện'
								rules={[{ required: true, message: 'Vui lòng nhập URL ảnh!' }]}
							>
								<Input placeholder='https://example.com/image.jpg' />
							</Form.Item>
						</Col>
						<Col span={8}>
							<Form.Item name='status' label='Trạng thái' rules={[{ required: true }]}>
								<Select>
									<Option value='Published'>Đã đăng</Option>
									<Option value='Draft'>Nháp</Option>
								</Select>
							</Form.Item>
						</Col>
					</Row>

					<Row gutter={16}>
						<Col span={12}>
							<Form.Item
								name='tags'
								label='Thẻ bài viết'
								rules={[{ required: true, message: 'Vui lòng chọn ít nhất một thẻ!' }]}
							>
								<Select mode='multiple' placeholder='Chọn thẻ'>
									{tags.map((tag: any) => (
										<Option key={tag.name} value={tag.name}>
											{tag.name}
										</Option>
									))}
								</Select>
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item name='author' label='Tác giả' rules={[{ required: true }]}>
								<Input disabled />
							</Form.Item>
						</Col>
					</Row>
				</Form>
			</Modal>
		</div>
	);
};

export default AdminPosts;
