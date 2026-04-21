import { FacebookOutlined, GithubOutlined, LinkedinOutlined, TwitterOutlined } from '@ant-design/icons';
import { Card, Col, Divider, Row, Space, Tag, Typography } from 'antd';
import { useModel } from 'umi';

const { Title, Paragraph, Text } = Typography;

const AboutPage = () => {
	const { author } = useModel('th07.blog' as any) as any;

	const socialIcons = {
		facebook: <FacebookOutlined />,
		github: <GithubOutlined />,
		linkedin: <LinkedinOutlined />,
		twitter: <TwitterOutlined />,
	};

	return (
		<div style={{ padding: '40px 20px', maxWidth: '1000px', margin: '0 auto' }}>
			<Card
				bordered={false}
				style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
			>
				<Row gutter={[40, 40]} align='middle'>
					<Col xs={24} md={8} style={{ textAlign: 'center' }}>
						<img
							src={author.avatar}
							alt={author.name}
							style={{
								width: '200px',
								height: '200px',
								borderRadius: '50%',
								objectFit: 'cover',
								border: '8px solid #f0f2f5',
							}}
						/>
						<div style={{ marginTop: '24px' }}>
							<Title level={3}>{author.name}</Title>
							<Text type='secondary'>Software Engineer & Blogger</Text>
						</div>
						<Divider />
						<Space size='large'>
							{Object.entries(author.socialLinks || {}).map(([key, url]) => (
								<a
									key={key}
									href={url as string}
									target='_blank'
									rel='noreferrer'
									style={{ fontSize: '24px', color: '#595959' }}
								>
									{socialIcons[key as keyof typeof socialIcons]}
								</a>
							))}
						</Space>
					</Col>
					<Col xs={24} md={16}>
						<Title level={2}>Về tôi</Title>
						<Paragraph style={{ fontSize: '16px', lineHeight: '1.8' }}>{author.bio}</Paragraph>

						<Divider orientation='left'>Kỹ năng</Divider>
						<Space wrap size={[12, 12]}>
							{author.skills.map((skill: any) => (
								<Tag key={skill} color='blue' style={{ padding: '4px 12px', fontSize: '14px', borderRadius: '20px' }}>
									{skill}
								</Tag>
							))}
						</Space>

						<div style={{ marginTop: '40px' }}>
							<Title level={4}>Kinh nghiệm & Mục tiêu</Title>
							<Paragraph>
								Hơn 5 năm làm việc trong lĩnh vực phát triển phần mềm, tôi luôn tìm kiếm những giải pháp tối ưu nhất cho
								các vấn đề kỹ thuật phức tạp. Blog này là nơi tôi chia sẻ những kinh nghiệm, bài học và cả những sai lầm
								trong quá trình làm nghề để giúp đỡ cộng đồng lập trình viên Việt Nam.
							</Paragraph>
						</div>
					</Col>
				</Row>
			</Card>
		</div>
	);
};

export default AboutPage;
