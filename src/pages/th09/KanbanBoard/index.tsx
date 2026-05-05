import type { TH09 } from '@/models/th09/typing';
import { ClockCircleOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-layout';
import { Card, Space, Tag, Typography } from 'antd';
import moment from 'moment';
import React from 'react';
import { DragDropContext, Draggable, Droppable, DropResult } from 'react-beautiful-dnd';
import { useModel } from 'umi';
import './index.less';

const { Title, Text } = Typography;

const columns = [
	{ id: 'To Do', title: 'Cần làm', color: '#1890ff' },
	{ id: 'In Progress', title: 'Đang làm', color: '#faad14' },
	{ id: 'Done', title: 'Hoàn thành', color: '#52c41a' },
];

const KanbanBoard: React.FC = () => {
	const { tasks, moveTask } = useModel('th09.kanban');

	const onDragEnd = (result: DropResult) => {
		const { source, destination, draggableId } = result;

		// Nếu kéo thả ra ngoài khu vực droppable
		if (!destination) {
			return;
		}

		// Nếu vị trí không thay đổi
		if (source.droppableId === destination.droppableId && source.index === destination.index) {
			return;
		}

		const newStatus = destination.droppableId as TH09.Task['status'];
		moveTask(draggableId, newStatus, destination.index);
	};

	const renderPriority = (priority: string) => {
		let color = 'green';
		if (priority === 'High') color = 'red';
		if (priority === 'Medium') color = 'orange';
		return <Tag color={color}>{priority}</Tag>;
	};

	return (
		<PageContainer title='Kanban Board'>
			<DragDropContext onDragEnd={onDragEnd}>
				<div className='kanban-board'>
					{columns.map((column) => {
						const columnTasks = tasks.filter((t) => t.status === column.id);

						return (
							<div key={column.id} className='kanban-column'>
								<div className='kanban-column-header' style={{ borderTopColor: column.color }}>
									<Title level={4} style={{ margin: 0 }}>
										{column.title}
									</Title>
									<Tag>{columnTasks.length}</Tag>
								</div>

								<Droppable droppableId={column.id}>
									{(provided, snapshot) => (
										<div
											className={`kanban-column-content ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
											ref={provided.innerRef}
											{...provided.droppableProps}
										>
											{columnTasks.map((task, index) => (
												<Draggable key={task.id} draggableId={task.id} index={index}>
													{(dragProvided, dragSnapshot) => {
														const isOverdue = moment(task.deadline).isBefore(moment(), 'day') && task.status !== 'Done';

														return (
															<div
																ref={dragProvided.innerRef}
																{...dragProvided.draggableProps}
																{...dragProvided.dragHandleProps}
																style={{
																	...dragProvided.draggableProps.style,
																	marginBottom: 16,
																}}
															>
																<Card
																	size='small'
																	className={`task-card ${dragSnapshot.isDragging ? 'dragging' : ''}`}
																	hoverable
																>
																	<div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
																		<Text strong>{task.name}</Text>
																	</div>
																	<div style={{ marginBottom: 12 }}>
																		<Text type='secondary' className='task-desc'>
																			{task.description}
																		</Text>
																	</div>
																	<Space wrap>
																		{renderPriority(task.priority)}
																		{task.tag && <Tag color='blue'>{task.tag}</Tag>}
																		<Text type={isOverdue ? 'danger' : 'secondary'} style={{ fontSize: 12 }}>
																			<ClockCircleOutlined style={{ marginRight: 4 }} />
																			{moment(task.deadline).format('DD/MM/YYYY')}
																		</Text>
																	</Space>
																</Card>
															</div>
														);
													}}
												</Draggable>
											))}
											{provided.placeholder}
										</div>
									)}
								</Droppable>
							</div>
						);
					})}
				</div>
			</DragDropContext>
		</PageContainer>
	);
};

export default KanbanBoard;
