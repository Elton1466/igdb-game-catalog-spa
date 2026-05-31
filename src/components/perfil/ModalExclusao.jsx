import React from "react";
import { Modal, Typography, Button } from "antd";

const { Title, Text } = Typography;

export default function ModalExclusao({
  visible,
  onClose,
  onConfirm,
  tituloJogo,
  isMobile,
}) {
  return (
    <Modal
      open={visible}
      onCancel={onClose}
      footer={null}
      centered
      closeIcon={<span style={{ color: "#8f98a0", fontSize: "20px" }}>✕</span>}
      styles={{
        mask: {
          background: "rgba(0, 0, 0, 0.65)",
          backdropFilter: "blur(4px)",
        },
      }}
      modalRender={(node) =>
        React.cloneElement(node, {
          style: {
            ...node.props.style,
            background: "linear-gradient(180deg, #1e2c3a 0%, #0d131a 100%)",
            boxShadow:
              "0 0 80px rgba(87, 153, 239, 0.15), 0 20px 50px rgba(0, 0, 0, 0.9), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
            padding: isMobile ? "50px 20px 30px 20px" : "50px 40px 40px 40px",
            overflow: "visible",
            border: "1px solid rgba(87, 153, 239, 0.2)",
            borderRadius: "12px",
          },
        })
      }
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <Title
          level={3}
          style={{
            color: "#fff",
            margin: 0,
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <span style={{ color: "#f5c518", fontSize: "24px" }}>⚠</span> Excluir
          avaliação?
        </Title>

        <Text
          style={{ color: "#c7d5e0", fontSize: "16px", marginBottom: "16px" }}
        >
          Essa ação é permanente. Tem certeza que deseja remover a avaliação de{" "}
          <strong style={{ color: "#fff" }}>{tituloJogo}</strong>?
        </Text>

        <div
          style={{ display: "flex", justifyContent: "flex-end", gap: "12px" }}
        >
          <Button
            onClick={onClose}
            style={{
              background: "transparent",
              color: "#66c0f4",
              borderColor: "#66c0f4",
              height: "40px",
              fontWeight: "bold",
            }}
          >
            Cancelar
          </Button>
          <Button
            type="primary"
            danger
            onClick={onConfirm}
            style={{ height: "40px", fontWeight: "bold" }}
          >
            Excluir
          </Button>
        </div>
      </div>
    </Modal>
  );
}
