import { Typography, List, Row, Col, Space } from "antd";
import { StarFilled } from "@ant-design/icons";
import { Link } from "react-router-dom";

const { Title, Text, Paragraph } = Typography;

export default function Avaliacoes({ avaliacoes, isMobile }) {
  return (
    <section
      aria-label="Lista das suas avaliações"
      style={{ marginTop: "16px" }}
    >
      <List
        itemLayout="horizontal"
        dataSource={avaliacoes}
        locale={{
          emptyText: (
            <Text style={{ color: "#8f98a0" }}>
              Você ainda não avaliou nenhum jogo.
            </Text>
          ),
        }}
        renderItem={(item) => (
          <div
            style={{
              background: "rgba(26, 31, 38, 0.5)",
              borderRadius: "8px",
              marginBottom: "16px",
              padding: isMobile ? "16px" : "20px",
              border: "1px solid rgba(255, 255, 255, 0.05)",
            }}
          >
            <Row gutter={[isMobile ? 0 : 24, 16]}>
              <Col xs={24} sm={6} md={4}>
                <Link
                  to={`/jogo/${item.jogoId}`}
                  aria-label={`Ver detalhes de ${item.jogo?.titulo}`}
                >
                  <img
                    src={item.jogo?.capa}
                    alt={`Capa do jogo ${item.jogo?.titulo}`}
                    style={{
                      width: "100%",
                      borderRadius: "4px",
                      objectFit: "cover",
                      aspectRatio: isMobile ? "16/9" : "auto",
                      marginBottom: isMobile ? "12px" : "0",
                      transition: "opacity 0.2s",
                    }}
                    onMouseOver={(e) => (e.currentTarget.style.opacity = "0.7")}
                    onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
                  />
                </Link>
              </Col>
              <Col xs={24} sm={18} md={20}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                    gap: "12px",
                    marginBottom: "8px",
                  }}
                >
                  <Link
                    to={`/jogo/${item.jogoId}`}
                    style={{ textDecoration: "none" }}
                  >
                    <Title
                      level={3}
                      style={{
                        color: "#fff",
                        margin: 0,
                        fontSize: isMobile ? "18px" : "20px",
                        transition: "color 0.2s",
                      }}
                      onMouseOver={(e) =>
                        (e.currentTarget.style.color = "#66c0f4")
                      }
                      onMouseOut={(e) => (e.currentTarget.style.color = "#fff")}
                    >
                      {item.jogo?.titulo}
                    </Title>
                  </Link>
                  <Space
                    style={{
                      background: "rgba(245, 197, 24, 0.1)",
                      padding: "4px 12px",
                      borderRadius: "16px",
                    }}
                  >
                    <StarFilled
                      aria-hidden="true"
                      style={{ color: "#f5c518", fontSize: "14px" }}
                    />
                    <Text
                      strong
                      aria-label={`Sua nota foi ${item.nota.toFixed(1)}`}
                      style={{ color: "#f5c518", fontSize: "14px" }}
                    >
                      {item.nota.toFixed(1)}
                    </Text>
                  </Space>
                </div>
                <Text
                  style={{
                    color: "#8f98a0",
                    fontSize: "13px",
                    display: "block",
                    marginBottom: "12px",
                  }}
                >
                  Avaliado em: {new Date(item.data).toLocaleDateString("pt-BR")}
                </Text>
                <Paragraph
                  style={{
                    color: "#c7d5e0",
                    fontSize: isMobile ? "14px" : "15px",
                    margin: 0,
                    fontStyle: "italic",
                  }}
                >
                  "{item.comentario}"
                </Paragraph>
              </Col>
            </Row>
          </div>
        )}
      />
    </section>
  );
}
