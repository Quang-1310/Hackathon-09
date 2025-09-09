import { Card, Input, Button, Typography, Space, Form } from "antd";
import TablePage from "./TablePage";
import { useEffect, useState } from "react";

const { Title } = Typography;

export type Vocal = {
  id: number;
  english: string;
  vietnam: string;
};

export default function VocabularyManager() {
  const [form] = Form.useForm();
  const [data, setData] = useState<Vocal[]>(() => {
    const listVocal = localStorage.getItem("vocals");
    return listVocal ? JSON.parse(listVocal) : [];
  });

  useEffect(() => {
    localStorage.setItem("vocals", JSON.stringify(data));
  }, [data]);

  const handleAdd = () => {
    form.validateFields().then((values) => {
      const newWord: Vocal = {
        id: Date.now(),
        english: values.english,
        vietnam: values.vietnam,
      };
      setData((prev) => [...prev, newWord]);
      form.resetFields();
    });
  };

  return (
    <div style={{ maxWidth: 800, margin: "50px auto", padding: "0" }}>
      <Card
        style={{
          backgroundColor: "#2e8b57",
          color: "#fff",
          borderRadius: "8px",
          marginBottom: "20px",
          overflow: "hidden",
          width: "100%",
        }}
        styles={{ body: { padding: "0px" } }}
      >
        <Title
          level={3}
          style={{
            color: "#fff",
            margin: "20px 0px",
            padding: "10px 20px",
            textAlign: "center",
          }}
        >
          📖 Quản Lý Từ Vựng
        </Title>
        <Card
          style={{
            backgroundColor: "#fff",
            borderRadius: "0 0 8px 8px",
            padding: "20px",
            margin: 0,
            border: "none",
            width: "100%",
          }}
        >
          <div
            style={{ marginBottom: "20px", fontSize: "18px", color: "#2e8b57" }}
          >
            ⨁ Thêm từ mới
          </div>
          <Space
            style={{
              marginBottom: "20px",
            }}
          >
            <Form form={form} style={{ display: "flex", gap: "10px" }}>
              <Form.Item
                name="english"
                rules={[
                  { required: true, message: "Không được bỏ trống!" },
                  {
                    validator: (_, value) => {
                      if (!value) {
                        return Promise.resolve();
                      }
                      const isCheck = data.some(
                        (item) =>
                          item.english.toLowerCase() ===
                          value.trim().toLowerCase()
                      );
                      return isCheck
                        ? Promise.reject("Từ tiếng anh đã tồn tại !")
                        : Promise.resolve();
                    },
                  },
                ]}
              >
                <Input style={{ width: "300px" }} placeholder="Từ tiếng Anh" />
              </Form.Item>
              <Form.Item
                name="vietnam"
                rules={[{ required: true, message: "Không được bỏ trống !" }]}
              >
                <Input
                  style={{ width: "300px" }}
                  placeholder="Nghĩa tiếng Việt"
                />
              </Form.Item>
              <Button
                style={{
                  backgroundColor: "#2e8b57",
                  color: "#fff",
                  borderColor: "#2e8b57",
                }}
                onClick={handleAdd}
              >
                Thêm
              </Button>
            </Form>
          </Space>
        </Card>
      </Card>

      <Card
        style={{
          borderRadius: "8px",
          padding: "20px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          width: "100%",
        }}
      >
        <div
          style={{ marginBottom: "10px", fontSize: "18px", color: "#2e8b57" }}
        >
          📋 Danh sách từ vựng
        </div>
        <TablePage data={data} setData={setData}></TablePage>
      </Card>
    </div>
  );
}