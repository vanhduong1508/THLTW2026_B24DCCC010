import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Card, Form, Input, Modal, Popconfirm, Space, Table, Typography } from 'antd';
import { useMemo, useState } from 'react';
import { useModel } from 'umi';

const { Title } = Typography;

const AdminTags = () => {
	const { tags, posts, addTag, updateTag, deleteTag } = useModel('th07.blog' as any) as any;
	const [form] = Form.useForm();
	const [isModalVisible, setIsModalVisible] = useState(false);
	const [editingTag, setEditingTag] = useState<{ id: string; name: string } | null>(null);

	const tagData = useMemo(() => {
		return tags.map((tag: any) => ({
			...tag,
			postCount: posts.filter((post: any) => post.tags.includes(tag.name)).length,
		}));
	}, [tags, posts]);

	const showModal = (tag?: { id: string; name: string }) => {
		if (tag) {
			setEditingTag(tag);
			form.setFieldsValue(tag);
		} else {
			setEditingTag(null);
			form.resetFields();
		}
		setIsModalVisible(true);
	};

	const handleOk = () => {
		form.validateFields().then((values) => {
			if (editingTag) {
				updateTag(editingTag.id, values.name);
			} else {
				addTag(values.name);
			}
			setIsModalVisible(false);
		});
	};

	const columns = [
		{
			title: 'ID',
			dataIndex: 'id',
			key: 'id',
			width: '100px',
		},
		{
			title: 'Tên thẻ',
			dataIndex: 'name',
			key: 'name',
			render: (text: string) => <span>{text}</span>,
		},
		{
			title: 'Số lượng bài viết',
			dataIndex: 'postCount',
			key: 'postCount',
			align: 'center' as const,
			render: (count: number) => <span>{count} bài viết</span>,
		},
		{
			title: 'Thao tác',
			key: 'action',
			width: '150px',
			render: (_: any, record: any) => (
				<Space size='middle'>
					<Button type='text' icon={<EditOutlined />} onClick={() => showModal(record)} />
					<Popconfirm
						title='Xóa thẻ này sẽ không xóa bài viết, nhưng bài viết sẽ mất thẻ này. Bạn có chắc chắn?'
						onConfirm={() => deleteTag(record.id)}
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
		<div style={{ padding: '24px', maxWidth: '800px', margin: '0 auto' }}>
			<Card bordered={false} style={{ borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
				<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
					<Title level={3} style={{ margin: 0 }}>
						Quản lý Thẻ bài viết
					</Title>
					<Button type='primary' icon={<PlusOutlined />} onClick={() => showModal()}>
						Thêm thẻ mới
					</Button>
				</div>

				<Table
					columns={columns}
					dataSource={tagData}
					rowKey='id'
					pagination={{ pageSize: 15 }}
					style={{ borderRadius: '8px', overflow: 'hidden' }}
				/>
			</Card>

			<Modal
				title={editingTag ? 'Chỉnh sửa thẻ' : 'Thêm thẻ mới'}
				visible={isModalVisible}
				onOk={handleOk}
				onCancel={() => setIsModalVisible(false)}
				destroyOnClose
			>
				<Form form={form} layout='vertical'>
					<Form.Item
						name='name'
						label='Tên thẻ'
						rules={[
							{ required: true, message: 'Vui lòng nhập tên thẻ!' },
							{
								validator: (_, value) => {
									if (value && tags.some((t: any) => t.name === value && t.id !== editingTag?.id)) {
										return Promise.reject('Tên thẻ đã tồn tại!');
									}
									return Promise.resolve();
								},
							},
						]}
					>
						<Input placeholder='Ví dụ: React, TypeScript, ...' />
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};

export default AdminTags;
