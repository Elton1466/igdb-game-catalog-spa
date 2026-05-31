import { useContext } from "react";
import { Typography, Row, Col, Card, Button, message } from "antd";
import { HeartFilled } from "@ant-design/icons";
import { Link } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";

const { Title, Text } = Typography;

export default function Favoritos({ jogosFavoritos, isMobile }) {
  const { toggleFavorito } = useContext(AuthContext);

  const handleRemoveFavorito = (e, jogo) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorito(jogo);
    message.info(`"${jogo.titulo}" foi removido dos favoritos.`);
  };

  return (
    <section
      aria-label="Lista dos seus jogos favoritos"
      style={{ marginTop: "16px" }}
    >
      <Row gutter={[isMobile ? 12 : 16, isMobile ? 12 : 16]}>
        {jogosFavoritos.length > 0 ? (
          jogosFavoritos.map((jogo) => (
            <Col xs={12} sm={8} md={6} key={jogo.id}>
              <Link
                to={`/jogo/${jogo.id}`}
                style={{ textDecoration: "none", display: "block" }}
                aria-label={`Ver detalhes de ${jogo.titulo}`}
              >
                <Card
                  hoverable
                  cover={
                    <div style={{ position: "relative" }}>
                      <img
                        alt={`Capa do jogo ${jogo.titulo}`}
                        src={jogo.capa}
                        style={{
                          height: isMobile ? "110px" : "140px",
                          width: "100%",
                          objectFit: "cover",
                          display: "block",
                        }}
                      />
                      <Button
                        type="text"
                        icon={
                          <HeartFilled
                            aria-hidden="true"
                            style={{ fontSize: isMobile ? "14px" : "16px" }}
                          />
                        }
                        onClick={(e) => handleRemoveFavorito(e, jogo)}
                        aria-label={`Remover ${jogo.titulo} dos favoritos`}
                        style={{
                          position: "absolute",
                          bottom: "6px",
                          right: "6px",
                          background: "rgba(0, 0, 0, 0.7)",
                          color: "#ff4d4f",
                          border: "none",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: isMobile ? "30px" : "36px",
                          height: isMobile ? "30px" : "36px",
                          padding: 0,
                          zIndex: 2,
                        }}
                      />
                    </div>
                  }
                  style={{
                    background: "#1a1f26",
                    borderColor: "#2a475e",
                    overflow: "hidden",
                  }}
                  bodyStyle={{ padding: isMobile ? "8px" : "12px" }}
                >
                  <Card.Meta
                    title={
                      <span
                        style={{
                          color: "#fff",
                          fontSize: isMobile ? "13px" : "16px",
                          display: "block",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {jogo.titulo}
                      </span>
                    }
                    description={
                      <span
                        style={{
                          color: "#8f98a0",
                          fontSize: isMobile ? "12px" : "14px",
                        }}
                      >
                        {new Date(jogo.dataLancamento).getFullYear()}
                      </span>
                    }
                  />
                </Card>
              </Link>
            </Col>
          ))
        ) : (
          <Col span={24}>
            <div
              style={{
                textAlign: "center",
                padding: isMobile ? "20px" : "40px",
                background: "rgba(26, 31, 38, 0.5)",
                borderRadius: "8px",
                border: "1px dashed #2a475e",
              }}
            >
              <HeartFilled
                style={{
                  fontSize: "40px",
                  color: "#2a475e",
                  marginBottom: "16px",
                }}
              />
              <Title
                level={4}
                style={{
                  color: "#8f98a0",
                  margin: 0,
                  fontSize: isMobile ? "16px" : "20px",
                }}
              >
                Você ainda não tem jogos favoritos.
              </Title>
              <Text
                style={{
                  color: "#8f98a0",
                  fontSize: isMobile ? "13px" : "14px",
                }}
              >
                Navegue pelo catálogo e clique no coração para salvá-los aqui!
              </Text>
            </div>
          </Col>
        )}
      </Row>
    </section>
  );
}
