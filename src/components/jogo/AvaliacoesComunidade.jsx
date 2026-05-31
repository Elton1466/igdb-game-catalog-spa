import { Typography, List, Space, Avatar } from "antd";
import { StarFilled } from "@ant-design/icons";
import db from "../../assets/data.json";

// Importa o componente modular que tem o lápis, lixeira e seus respectivos modais
import AcoesAvaliacao from "../common/AcoesAvaliacao";

const { Title, Text, Paragraph } = Typography;

export default function AvaliacoesComunidade({
  avaliacoes,
  isMobile,
  isUsuario,
  onActionComplete,
}) {
  // Se for a seção do usuário logado e não houver avaliação, simplesmente não renderiza a seção
  if (isUsuario && avaliacoes.length === 0) return null;

  return (
    <div style={{ marginTop: isUsuario ? "30px" : "60px" }}>
      <Title
        level={2}
        style={{
          color: "#fff",
          marginBottom: "24px",
          fontSize: isMobile ? "24px" : "28px",
        }}
      >
        {isUsuario
          ? "Sua Avaliação"
          : `Avaliações da Comunidade (${avaliacoes.length})`}
      </Title>

      <List
        itemLayout="horizontal"
        dataSource={avaliacoes}
        locale={{
          emptyText: (
            <Text style={{ color: "#8f98a0", fontSize: "16px" }}>
              Ninguém avaliou este jogo ainda. Seja o primeiro a deixar a sua
              opinião!
            </Text>
          ),
        }}
        renderItem={(aval) => {
          // Busca o nome de quem fez a avaliação
          const usuarioDaAvaliacao = db.usuarios?.find(
            (u) => u.id === aval.usuarioId,
          );

          // Se for "Sua Avaliação", forçamos o nome para refletir isso visualmente
          const nomeUsuario = isUsuario
            ? `${usuarioDaAvaliacao?.nome || "Você"} (Você)`
            : usuarioDaAvaliacao?.nome || "Membro da Comunidade";

          return (
            <div
              style={{
                background: "rgba(26, 31, 38, 0.5)",
                borderRadius: "8px",
                marginBottom: "16px",
                padding: isMobile ? "20px" : "24px",
                border: "1px solid rgba(255, 255, 255, 0.05)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: "12px",
                  marginBottom: "16px",
                }}
              >
                {/* Perfil de quem avaliou */}
                <Space size="middle" align="center">
                  <Avatar
                    size={48}
                    style={{
                      backgroundColor: isUsuario ? "#66c0f4" : "#2a475e",
                      color: isUsuario ? "#0a141d" : "#66c0f4",
                      fontWeight: "bold",
                      fontSize: "20px",
                    }}
                  >
                    {nomeUsuario.charAt(0).toUpperCase()}
                  </Avatar>
                  <div>
                    <Text
                      style={{
                        color: "#fff",
                        margin: 0,
                        fontSize: "16px",
                        fontWeight: "bold",
                        display: "block",
                      }}
                    >
                      {nomeUsuario}
                    </Text>
                    <Text style={{ color: "#8f98a0", fontSize: "13px" }}>
                      {new Date(aval.data).toLocaleDateString("pt-BR")}
                    </Text>
                  </div>
                </Space>

                {/* Bloco da Direita: Nota e (Se for usuário) Botões de Ação */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end",
                    gap: "8px",
                  }}
                >
                  <Space
                    style={{
                      background: "rgba(245, 197, 24, 0.1)",
                      padding: "4px 12px",
                      borderRadius: "16px",
                    }}
                  >
                    <StarFilled
                      aria-hidden="true"
                      style={{ color: "#f5c518", fontSize: "16px" }}
                    />
                    <Text strong style={{ color: "#f5c518", fontSize: "16px" }}>
                      {aval.nota.toFixed(1)}
                    </Text>
                  </Space>

                  {/* Aqui entra a mágica: Renderiza os botões só se for o dono da avaliação */}
                  {isUsuario && (
                    <div style={{ marginTop: "4px" }}>
                      <AcoesAvaliacao
                        avaliacao={aval}
                        isMobile={isMobile}
                        onActionComplete={onActionComplete} // Passa o recarregamento pra cima
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Comentário escrito */}
              <Paragraph
                style={{
                  color: "#c7d5e0",
                  fontSize: "15px",
                  margin: 0,
                  fontStyle: aval.comentario ? "normal" : "italic",
                }}
              >
                {aval.comentario || (
                  <span style={{ opacity: 0.6 }}>
                    O utilizador deixou apenas a nota sem comentário.
                  </span>
                )}
              </Paragraph>
            </div>
          );
        }}
      />
    </div>
  );
}
