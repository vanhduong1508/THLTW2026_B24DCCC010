import { Form, Input, Modal } from 'antd';
import { useModel } from 'umi';

const RejectModal = ({ visible, setVisible }: { visible: boolean; setVisible: (v: boolean) => void }) => {
	const [form] = Form.useForm();
	const { updateStatus, selectedIds } = useModel('th05.dangky');

	const onFinish = async (values: any) => {
		if (!selectedIds || selectedIds.length === 0) return;
		await updateStatus(selectedIds, 'Rejected', values.ghiChu);
		form.resetFields();
		setVisible(false);
	};

	return (
		<Modal
			title={`Từ chối ${selectedIds?.length || 0} đơn đăng ký`}
			visible={visible}
			onCancel={() => {
				form.resetFields();
				setVisible(false);
			}}
			onOk={() => form.submit()}
			okText='Xác nhận từ chối'
			okButtonProps={{ danger: true }}
		>
			<Form form={form} layout='vertical' onFinish={onFinish}>
				<Form.Item
					name='ghiChu'
					label='Lý do từ chối'
					rules={[{ required: true, message: 'Bắt buộc phải nhập lý do từ chối!' }]}
				>
					<Input.TextArea rows={4} placeholder='Nhập lý do chi tiết...' />
				</Form.Item>
			</Form>
		</Modal>
	);
};

export default RejectModal;
