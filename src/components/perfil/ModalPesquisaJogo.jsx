import React from "react";
import { Modal, Typography } from "antd";
import BarraPesquisa from "../common/BarraPesquisa";

const { Title, Text } = Typography;

export default function ModalPesquisaJogo({
  visible,
  onClose,
  onSelectGame,
  isMobile,
}) {
  return (
    <Modal
      open={visible}
      onCancel={onClose}
      footer={null}
      centered
      width={700}
      destroyOnClose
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
            padding: isMobile ? "40px 20px" : "50px 40px",
            overflow: "visible",
            border: "1px solid rgba(87, 153, 239, 0.2)",
            borderRadius: "12px",
          },
        })
      }
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          marginBottom: "24px",
          textAlign: "center",
        }}
      >
        <Title
          level={3}
          style={{
            color: "#fff",
            margin: 0,
            letterSpacing: "1px",
          }}
        >
          Procure o jogo para avaliar
        </Title>
        <Text style={{ color: "#8f98a0", fontSize: "14px" }}>
          Digite o nome do jogo que você deseja avaliar abaixo.
        </Text>
      </div>
      <div style={{ minHeight: "150px" }}>
        <BarraPesquisa isMobile={isMobile} onSelectGame={onSelectGame} />
      </div>
    </Modal>
  );
}
