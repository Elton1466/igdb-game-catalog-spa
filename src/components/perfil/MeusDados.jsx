import React, { useState, useContext } from "react";
import {
  Typography,
  Space,
  Card,
  Avatar,
  Button,
  Modal,
  Form,
  Input,
  message,
} from "antd";
import {
  UserOutlined,
  MailOutlined,
  EditOutlined,
  LockOutlined,
} from "@ant-design/icons";
import { AuthContext } from "../../contexts/AuthContext";

const { Title, Text } = Typography;

export default function MeusDados({ user, isMobile }) {
  const { atualizarPerfil } = useContext(AuthContext);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  const handleUpdate = (values) => {
    const result = atualizarPerfil(values);
    if (result.success) {
      message.success("Perfil atualizado com sucesso!");
      setIsModalVisible(false);
    }
  };

  return (
    <>
      <Card
        style={{
          background: "rgba(26, 31, 38, 0.5)",
          borderColor: "#2a475e",
          marginTop: "16px",
        }}
      >
        <Space direction="vertical" size="large" style={{ width: "100%" }}>
          <div
            style={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              justifyContent: "space-between",
              alignItems: isMobile ? "flex-start" : "center",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <Space size="middle" align="center">
              <Avatar
                size={isMobile ? 50 : 64}
                style={{
                  backgroundColor: "#66c0f4",
                  color: "#0a141d",
                  fontSize: isMobile ? "20px" : "24px",
                  fontWeight: "bold",
                }}
              >
                {user?.nome ? (
                  user.nome.charAt(0).toUpperCase()
                ) : (
                  <UserOutlined aria-hidden="true" />
                )}
              </Avatar>
              <div>
                <Title
                  level={2}
                  style={{
                    color: "#fff",
                    margin: 0,
                    fontSize: isMobile ? "20px" : "24px",
                  }}
                >
                  {user?.nome}
                </Title>
                <Text
                  style={{
                    color: "#8f98a0",
                    fontSize: isMobile ? "13px" : "14px",
                  }}
                >
                  Membro da Comunidade
                </Text>
              </div>
            </Space>

            <Button
              type="primary"
              icon={<EditOutlined aria-hidden="true" />}
              onClick={() => {
                form.setFieldsValue({ nome: user?.nome, email: user?.email });
                setIsModalVisible(true);
              }}
              style={{
                background: "#2a475e",
                borderColor: "#2a475e",
                color: "#fff",
                width: isMobile ? "100%" : "auto",
              }}
            >
              Editar Perfil
            </Button>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              marginTop: "10px",
            }}
          >
            <Text
              style={{ color: "#c7d5e0", fontSize: isMobile ? "14px" : "16px" }}
            >
              <UserOutlined
                aria-hidden="true"
                style={{ marginRight: "10px", color: "#66c0f4" }}
              />
              <strong>Nome:</strong> {user?.nome}
            </Text>
            <Text
              style={{
                color: "#c7d5e0",
                fontSize: isMobile ? "14px" : "16px",
                wordBreak: "break-all",
              }}
            >
              <MailOutlined
                aria-hidden="true"
                style={{ marginRight: "10px", color: "#66c0f4" }}
              />
              <strong>E-mail:</strong> {user?.email}
            </Text>
          </div>
        </Space>
      </Card>

      <Modal
        title={<span id="titulo-modal-edicao">Editar Perfil</span>}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
        aria-labelledby="titulo-modal-edicao"
        styles={{ body: { padding: "10px 0" } }}
        modalRender={(node) =>
          React.cloneElement(node, {
            style: {
              ...node.props.style,
              background: "linear-gradient(180deg, #1e2c3a 0%, #0d131a 100%)",
              boxShadow:
                "0 0 80px rgba(87, 153, 239, 0.15), 0 20px 50px rgba(0, 0, 0, 0.9), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
              padding: isMobile ? "50px 20px 30px 20px" : "50px 40px 40px 40px",
              overflow: "visible",
            },
          })
        }
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleUpdate}
          size="large"
          style={{ marginTop: "20px" }}
        >
          <Form.Item
            name="nome"
            label={<Text style={{ color: "#c7d5e0" }}>Nome Completo</Text>}
            rules={[{ required: true, message: "Por favor, insira seu nome!" }]}
          >
            <Input
              autoFocus
              prefix={
                <UserOutlined aria-hidden="true" style={{ color: "#8f98a0" }} />
              }
            />
          </Form.Item>
          <Form.Item
            name="email"
            label={<Text style={{ color: "#c7d5e0" }}>E-mail</Text>}
            rules={[
              { required: true, message: "Por favor, insira seu e-mail!" },
              { type: "email", message: "Insira um e-mail válido!" },
            ]}
          >
            <Input
              prefix={
                <MailOutlined aria-hidden="true" style={{ color: "#8f98a0" }} />
              }
            />
          </Form.Item>
          <Form.Item
            name="senha"
            label={<Text style={{ color: "#c7d5e0" }}>Nova Senha</Text>}
            extra={
              <span style={{ color: "#8f98a0" }}>
                Deixe em branco se não quiser alterar a senha.
              </span>
            }
          >
            <Input.Password
              prefix={
                <LockOutlined aria-hidden="true" style={{ color: "#8f98a0" }} />
              }
              placeholder="Nova senha"
            />
          </Form.Item>
          <Form.Item
            style={{ marginBottom: 0, marginTop: "30px", textAlign: "right" }}
          >
            <Space>
              <Button onClick={() => setIsModalVisible(false)}>Cancelar</Button>
              <Button
                type="primary"
                htmlType="submit"
                style={{
                  background: "#66c0f4",
                  color: "#0a141d",
                  fontWeight: "bold",
                }}
              >
                Salvar Alterações
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}
