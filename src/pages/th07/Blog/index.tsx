import { CalendarOutlined, EyeOutlined, SearchOutlined, UserOutlined } from '@ant-design/icons';
import { Card, Col, Empty, Input, Pagination, Row, Space, Tag, Typography } from 'antd';
import { debounce } from 'lodash';
import moment from 'moment';
import { useEffect, useMemo, useState } from 'react';
import { useHistory, useModel } from 'umi';

const { Title, Text, Paragraph } = Typography;

const BlogPage = () => {
	const { posts, tags } = useModel('th07.blog' as any) as any;
	const history = useHistory();

	const [searchText, setSearchText] = useState('');
	const [selectedTag, setSelectedTag] = useState<string | null>(null);
	const [currentPage, setCurrentPage] = useState(1);
	const pageSize = 9;

	useEffect(() => {
		setCurrentPage(1);
	}, [searchText, selectedTag]);

	const filteredPosts = useMemo(() => {
		return posts.filter((post: any) => {
			if (post.status !== 'Published') return false;
			const matchesSearch =
				post.title.toLowerCase().includes(searchText.toLowerCase()) ||
				post.summary.toLowerCase().includes(searchText.toLowerCase());
			const matchesTag = selectedTag ? post.tags.includes(selectedTag) : true;
			return matchesSearch && matchesTag;
		});
	}, [posts, searchText, selectedTag]);

	const paginatedPosts = useMemo(() => {
		const start = (currentPage - 1) * pageSize;
		return filteredPosts.slice(start, start + pageSize);
	}, [filteredPosts, currentPage]);

	const handleSearch = useMemo(
		() =>
			debounce((value: string) => {
				setSearchText(value);
			}, 300),
		[],
	);

	return (
		<div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
			<div style={{ textAlign: 'center', marginBottom: '40px' }}>
				<Title level={1}>Blog Cá Nhân</Title>
				<Paragraph type='secondary' style={{ fontSize: '18px' }}>
					Chia sẻ kiến thức, kinh nghiệm và những câu chuyện về thế giới lập trình.
				</Paragraph>
			</div>

			<Row gutter={[24, 24]} style={{ marginBottom: '40px' }}>
				<Col xs={24} md={16}>
					<Input
						size='large'
						placeholder='Tìm kiếm bài viết...'
						prefix={<SearchOutlined />}
						onChange={(e) => handleSearch(e.target.value)}
						allowClear
					/>
				</Col>
				<Col xs={24} md={8}>
					<Space wrap>
						<Tag
							color={selectedTag === null ? 'blue' : 'default'}
							style={{ cursor: 'pointer', padding: '4px 12px' }}
							onClick={() => setSelectedTag(null)}
						>
							Tất cả
						</Tag>
						{tags.map((tag: any) => (
							<Tag
								key={tag.id}
								color={selectedTag === tag.name ? 'blue' : 'default'}
								style={{ cursor: 'pointer', padding: '4px 12px' }}
								onClick={() => setSelectedTag(tag.name)}
							>
								{tag.name}
							</Tag>
						))}
					</Space>
				</Col>
			</Row>

			{paginatedPosts.length > 0 ? (
				<>
					<Row gutter={[24, 24]}>
						{paginatedPosts.map((post: any) => (
							<Col xs={24} sm={12} lg={8} key={post.id}>
								<Card
									hoverable
									cover={
										<img
											alt={post.title}
											src={post.thumbnail}
											style={{ height: '200px', objectFit: 'cover' }}
											onClick={() => history.push(`/thuc-hanh-07/blog/${post.slug}`)}
										/>
									}
									bodyStyle={{ padding: '24px' }}
									onClick={() => history.push(`/thuc-hanh-07/blog/${post.slug}`)}
								>
									<div style={{ marginBottom: '12px' }}>
										{post.tags.map((tag: any) => (
											<Tag
												key={tag}
												color='cyan'
												style={{ cursor: 'pointer' }}
												onClick={(e) => {
													e.stopPropagation();
													setSelectedTag(tag);
												}}
											>
												{tag}
											</Tag>
										))}
									</div>
									<Title level={4} style={{ marginBottom: '12px' }}>
										{post.title}
									</Title>
									<Paragraph ellipsis={{ rows: 2 }} type='secondary' style={{ marginBottom: '20px' }}>
										{post.summary}
									</Paragraph>
									<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
										<Space size='middle' style={{ fontSize: '12px', opacity: 0.7 }}>
											<span>
												<UserOutlined /> {post.author}
											</span>
											<span>
												<CalendarOutlined /> {moment(post.createdAt).format('DD/MM/YYYY')}
											</span>
										</Space>
										<Text type='secondary' style={{ fontSize: '12px' }}>
											<EyeOutlined /> {post.viewCount}
										</Text>
									</div>
								</Card>
							</Col>
						))}
					</Row>

					<div style={{ textAlign: 'center', marginTop: '60px' }}>
						<Pagination
							current={currentPage}
							total={filteredPosts.length}
							pageSize={pageSize}
							onChange={(page) => setCurrentPage(page)}
							showSizeChanger={false}
						/>
					</div>
				</>
			) : (
				<Empty description='Không tìm thấy bài viết nào' style={{ marginTop: '100px' }} />
			)}
		</div>
	);
};

export default BlogPage;
