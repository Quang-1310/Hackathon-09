import { Button, Space, Table, Modal, Form, Input } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { useState } from "react";
import type { Vocal } from "./MainPage";

export default function TablePage({
  data,
  setData,
}: {
  data: Vocal[];
  setData: React.Dispatch<React.SetStateAction<Vocal[]>>;
}) {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingRecord, setEditingRecord] = useState<Vocal | null>(null);
  const [form] = Form.useForm();

  const handleDelete = (record: Vocal) => {
    if (
      window.confirm(`Bạn có chắc chắn muốn xóa từ "${record.english}" không ?`)
    ) {
      setData((prev) => prev.filter((item) => item.id !== record.id));
    }
  };

  const handleEdit = (record: Vocal) => {
    setEditingRecord(record);
    form.setFieldsValue({
      english: record.english,
      vietnam: record.vietnam,
    });
    setIsModalVisible(true);
  };

  const handleUpdate = () => {
    form.validateFields().then((values) => {
      if (editingRecord) {
        setData((prev) =>
          prev.map((item) =>
            item.id === editingRecord.id ? { ...item, ...values } : item
          )
        );
      }
      setIsModalVisible(false);
      setEditingRecord(null);
      form.resetFields();
    });
  };

  const columns = [
    {
      title: "Từ tiếng Anh",
      dataIndex: "english",
      key: "english",
    },
    {
      title: "Nghĩa tiếng Việt",
      dataIndex: "vietnam",
      key: "vietnam",
    },
    {
      title: "Hành động",
      key: "action",
      render: (record: Vocal) => (
        <Space size="small">
          <Button
            type="primary"
            icon={<EditOutlined />}
            style={{ backgroundColor: "#2e8b57", borderColor: "#2e8b57" }}
            onClick={() => handleEdit(record)}
          >
            Sửa
          </Button>
          <Button
            type="primary"
            icon={<DeleteOutlined />}
            danger
            onClick={() => handleDelete(record)}
          >
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      <Table
        rowKey={(record) => record.id}
        columns={columns}
        dataSource={data}
        pagination={{ position: ["bottomCenter"], pageSize: 2 }}
      />

      <Modal
        title="Chỉnh sửa từ vựng"
        open={isModalVisible}
        onOk={handleUpdate}
        onCancel={() => setIsModalVisible(false)}
        okText="Cập nhật"
        cancelText="Hủy"
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="english"
            label="Từ tiếng Anh"
            rules={[
              { required: true, message: "Không được bỏ trống!" },
              {
                validator: (_, value) => {
                  if (!value) {
                    return Promise.resolve();
                  }
                  const isCheck = data.some(
                    (item) =>
                      item.english.toLowerCase() === value.trim().toLowerCase()
                  );
                  return isCheck
                    ? Promise.reject("Từ tiếng anh đã tồn tại !")
                    : Promise.resolve();
                },
              },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="vietnam"
            label="Nghĩa tiếng Việt"
            rules={[{ required: true, message: "Không được bỏ trống!" }]}
          >
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}