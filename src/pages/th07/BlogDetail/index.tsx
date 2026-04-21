import { parseMarkdown } from '@/utils/markdown';
import { ArrowLeftOutlined, CalendarOutlined, EyeOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Card, Col, Divider, List, Row, Space, Tag, Typography } from 'antd';
import moment from 'moment';
import { useEffect, useMemo } from 'react';
import { useHistory, useModel, useParams } from 'umi';

const { Title, Text, Paragraph } = Typography;

const BlogDetailPage = () => {
	const { slug } = useParams<{ slug: string }>();
	const { posts, incrementViewCount } = useModel('th07.blog' as any) as any;
	const history = useHistory();

	const post = useMemo(() => posts.find((p: any) => p.slug === slug), [posts, slug]);

	const relatedPosts = useMemo(() => {
		if (!post) return [];
		return posts
			.filter(
				(p: any) => p.id !== post.id && p.status === 'Published' && p.tags.some((t: any) => post.tags.includes(t)),
			)
			.slice(0, 5);
	}, [posts, post]);

	useEffect(() => {
		if (post) {
			incrementViewCount(post.id);
		}
	}, [slug]);

	if (!post) {
		return (
			<div style={{ padding: '100px', textAlign: 'center' }}>
				<Title level={2}>Không tìm thấy bài viết</Title>
				<Button type='primary' onClick={() => history.push('/thuc-hanh-07/blog')}>
					Quay lại danh sách
				</Button>
			</div>
		);
	}

	return (
		<div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
			<Button
				icon={<ArrowLeftOutlined />}
				style={{ marginBottom: '24px' }}
				onClick={() => history.push('/thuc-hanh-07/blog')}
			>
				Quay lại danh sách
			</Button>

			<Row gutter={[40, 40]}>
				<Col xs={24} lg={17}>
					<Card bordered={false} style={{ borderRadius: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
						<img
							src={post.thumbnail}
							alt={post.title}
							style={{
								width: '100%',
								maxHeight: '450px',
								objectFit: 'cover',
								borderRadius: '12px',
								marginBottom: '32px',
							}}
						/>

						<Title level={1}>{post.title}</Title>

						<Space size='large' style={{ marginBottom: '24px', opacity: 0.7 }}>
							<span>
								<UserOutlined /> {post.author}
							</span>
							<span>
								<CalendarOutlined /> {moment(post.createdAt).format('DD/MM/YYYY')}
							</span>
							<span>
								<EyeOutlined /> {post.viewCount} lượt xem
							</span>
						</Space>

						<div style={{ marginBottom: '40px' }}>
							{post.tags.map((tag: any) => (
								<Tag key={tag} color='blue' style={{ padding: '4px 12px', borderRadius: '4px' }}>
									{tag}
								</Tag>
							))}
						</div>

						<Divider />

						<div
							className='markdown-content'
							style={{ fontSize: '18px', lineHeight: '1.8' }}
							dangerouslySetInnerHTML={{ __html: parseMarkdown(post.content) }}
						/>
					</Card>
				</Col>

				<Col xs={24} lg={7}>
					<Card
						title='Bài viết liên quan'
						bordered={false}
						style={{ borderRadius: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
					>
						<List
							itemLayout='vertical'
							dataSource={relatedPosts}
							renderItem={(item: any) => (
								<List.Item
									key={item.id}
									style={{ cursor: 'pointer', padding: '16px 0' }}
									onClick={() => history.push(`/thuc-hanh-07/blog/${item.slug}`)}
								>
									<img
										src={item.thumbnail}
										alt={item.title}
										style={{
											width: '100%',
											height: '120px',
											objectFit: 'cover',
											borderRadius: '8px',
											marginBottom: '12px',
										}}
									/>
									<Title level={5} style={{ margin: 0 }}>
										{item.title}
									</Title>
									<Text type='secondary' style={{ fontSize: '12px' }}>
										{moment(item.createdAt).format('DD MMMM, YYYY')}
									</Text>
								</List.Item>
							)}
						/>
						{relatedPosts.length === 0 && <Text type='secondary'>Không có bài viết liên quan.</Text>}
					</Card>
				</Col>
			</Row>
		</div>
	);
};

export default BlogDetailPage;
