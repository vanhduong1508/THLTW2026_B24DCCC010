import { Form, Modal, Select } from 'antd';
import { useModel } from 'umi';

const ChangeClubModal = ({ visible, setVisible }: { visible: boolean; setVisible: (v: boolean) => void }) => {
	const [form] = Form.useForm();
	const { changeClub, selectedIds } = useModel('th05.dangky');
	const caulacboModel = useModel('th05.caulacbo');

	const onFinish = async (values: any) => {
		if (!selectedIds || selectedIds.length === 0) return;
		await changeClub(selectedIds, values.idCauLacBoMoi);
		form.resetFields();
		setVisible(false);
	};

	return (
		<Modal
			title={`Chuyển đơn vị cho ${selectedIds?.length || 0} thành viên`}
			visible={visible}
			onCancel={() => {
				form.resetFields();
				setVisible(false);
			}}
			onOk={() => form.submit()}
			okText='Xác nhận'
		>
			<Form form={form} layout='vertical' onFinish={onFinish}>
				<Form.Item
					name='idCauLacBoMoi'
					label='Chọn Câu lạc bộ mới'
					rules={[{ required: true, message: 'Vui lòng chọn Câu lạc bộ muốn chuyển đến!' }]}
				>
					<Select placeholder='Chọn một câu lạc bộ...' allowClear size='large'>
						{caulacboModel.danhSach
							.filter((c) => c.hoatDong)
							.map((c) => (
								<Select.Option key={c._id} value={c._id}>
									{c.ten} ({c.chuNhiem})
								</Select.Option>
							))}
					</Select>
				</Form.Item>
			</Form>
		</Modal>
	);
};

export default ChangeClubModal;
