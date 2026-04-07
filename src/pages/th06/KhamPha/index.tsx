/* eslint-disable react/jsx-key */
import { ClockCircleOutlined, DollarOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import {
	Button,
	Card,
	Col,
	DatePicker,
	Divider,
	Input,
	message,
	Modal,
	Rate,
	Row,
	Select,
	Space,
	Tag,
	Typography as AntTypography,
} from 'antd';
import moment from 'moment';
import { useMemo, useState } from 'react';
import { useModel } from 'umi';
import styles from './index.less';

const { Title, Text, Paragraph } = AntTypography;
const { Option } = Select;

const KhamPha = () => {
	const { destinations } = useModel('th06.destinations');
	const { addItineraryItem } = useModel('th06.itinerary') as any;

	const [isAddModalVisible, setIsAddModalVisible] = useState(false);
	const [selectedDestId, setSelectedDestId] = useState<string | null>(null);
	const [selectedDate, setSelectedDate] = useState<string>(moment().format('YYYY-MM-DD'));

	const [searchText, setSearchText] = useState('');
	const [filterType, setFilterType] = useState<string>('All');
	const [filterRating, setFilterRating] = useState<number>(0);

	const filteredDestinations = useMemo(() => {
		return destinations.filter((dest) => {
			const matchName = dest.name.toLowerCase().includes(searchText.toLowerCase());
			const matchType = filterType === 'All' ? true : dest.type === filterType;
			const matchRating = filterRating === 0 ? true : dest.rating >= filterRating;
			return matchName && matchType && matchRating;
		});
	}, [destinations, searchText, filterType, filterRating]);

	const showAddModal = (id: string) => {
		setSelectedDestId(id);
		setSelectedDate(moment().format('YYYY-MM-DD'));
		setIsAddModalVisible(true);
	};

	const handleConfirmAdd = () => {
		if (selectedDestId) {
			addItineraryItem(selectedDestId, selectedDate);
			message.success(`Đã thêm vào lịch trình (Ngày ${moment(selectedDate).format('DD/MM/YYYY')})`);
		}
		setIsAddModalVisible(false);
	};

	const typeColors: Record<string, string> = {
		Biển: 'blue',
		Núi: 'green',
		'Thành phố': 'purple',
		'Văn hóa': 'orange',
		Khác: 'default',
	};

	return (
		<div className={styles.container}>
			<div className={styles.header}>
				<Title level={2}>Khám phá Điểm đến</Title>
				<Text type='secondary'>Tìm kiếm và chọn các địa điểm tuyệt vời cho chuyến đi của bạn.</Text>
			</div>

			<Card className={styles.filterCard} bordered={false}>
				<Row gutter={[16, 16]} align='middle'>
					<Col xs={24} sm={8} md={8}>
						<Input
							placeholder='Tìm kiếm theo tên...'
							prefix={<SearchOutlined />}
							value={searchText}
							onChange={(e) => setSearchText(e.target.value)}
							allowClear
						/>
					</Col>
					<Col xs={12} sm={8} md={8}>
						<Select style={{ width: '100%' }} value={filterType} onChange={(val) => setFilterType(val)}>
							<Option value='All'>Tất cả loại hình</Option>
							<Option value='Biển'>Biển</Option>
							<Option value='Núi'>Núi</Option>
							<Option value='Thành phố'>Thành phố</Option>
							<Option value='Văn hóa'>Văn hóa</Option>
							<Option value='Khác'>Khác</Option>
						</Select>
					</Col>
					<Col xs={12} sm={8} md={8}>
						<Select style={{ width: '100%' }} value={filterRating} onChange={(val) => setFilterRating(val as number)}>
							<Option value={0}>Tất cả đánh giá</Option>
							<Option value={4}>Từ 4 sao trở lên</Option>
							<Option value={4.5}>Từ 4.5 sao trở lên</Option>
						</Select>
					</Col>
				</Row>
			</Card>

			<Divider />

			<Row gutter={[24, 24]}>
				{filteredDestinations.map((dest) => {
					const totalCost = dest.costs.food + dest.costs.stay + dest.costs.travel;
					return (
						<Col xs={24} sm={12} md={8} lg={6} xl={6} key={dest.id}>
							<Card
								hoverable
								className={styles.destinationCard}
								cover={<img alt={dest.name} src={dest.image} className={styles.cardImage} />}
								actions={[
									<Button type='primary' icon={<PlusOutlined />} onClick={() => showAddModal(dest.id)}>
										Thêm lịch trình
									</Button>,
								]}
							>
								<Card.Meta
									title={
										<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
											<span style={{ whiteSpace: 'normal', display: 'block', marginBottom: 4 }}>{dest.name}</span>
											<Tag color={typeColors[dest.type] || 'default'}>{dest.type}</Tag>
										</div>
									}
									description={
										<div>
											<Space align='center' style={{ marginBottom: 8 }}>
												<Rate disabled allowHalf defaultValue={dest.rating} className={styles.rateIcon} />
												<Text strong>{dest.rating}</Text>
											</Space>
											<Paragraph ellipsis={{ rows: 2 }} className={styles.desc}>
												{dest.description}
											</Paragraph>

											<Space direction='vertical' size={2} style={{ width: '100%' }}>
												<Text type='secondary'>
													<ClockCircleOutlined /> Thời gian: {dest.visitTime} giờ
												</Text>
												<Text type='secondary'>
													<DollarOutlined /> Chi phí (Ước tính):{' '}
													<Text strong type='danger'>
														{totalCost.toLocaleString('vi-VN')} đ
													</Text>
												</Text>
											</Space>
										</div>
									}
								/>
							</Card>
						</Col>
					);
				})}
			</Row>

			{filteredDestinations.length === 0 && (
				<div style={{ textAlign: 'center', marginTop: 50 }}>
					<Text type='secondary'>Không tìm thấy địa điểm nào phù hợp.</Text>
				</div>
			)}

			<Modal
				title='Chọn ngày cho lịch trình'
				visible={isAddModalVisible}
				onOk={handleConfirmAdd}
				onCancel={() => setIsAddModalVisible(false)}
				okText='Thêm'
				cancelText='Hủy'
			>
				<div style={{ padding: '20px 0' }}>
					<Text>Bạn muốn tham quan địa điểm này vào ngày nào?</Text>
					<div style={{ marginTop: 16 }}>
						<DatePicker
							value={moment(selectedDate)}
							style={{ width: '100%' }}
							allowClear={false}
							onChange={(_, dateStr) => setSelectedDate(dateStr)}
						/>
					</div>
				</div>
			</Modal>
		</div>
	);
};

export default KhamPha;
