import React, { useState } from "react";
import { Table, Typography, Space, Button } from "antd";
import { StarFilled, StarOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import db from "../../assets/data.json";

// Importando os componentes modulares
import ModalPesquisaJogo from "./ModalPesquisaJogo";
import ModalAvaliacoes from "../listagem-jogos/ModalAvaliacoes";
import AcoesAvaliacao from "../common/AcoesAvaliacao"; // O nosso novo botão inteligente!

const { Title, Text, Paragraph } = Typography;

export default function Avaliacoes({ avaliacoes, isMobile }) {
  const [dadosTabela, setDadosTabela] = useState(avaliacoes);

  // Estados para o fluxo de NOVA AVALIAÇÃO (Create)
  const [isSearchModalVisible, setIsSearchModalVisible] = useState(false);
  const [isCreateModalVisible, setIsCreateModalVisible] = useState(false);
  const [novoJogoAlvo, setNovoJogoAlvo] = useState(null);

  // Recarrega os dados do JSON (Chamado após Create, Update ou Delete)
  const recarregarDados = () => {
    if (avaliacoes.length > 0) {
      const usuarioId = avaliacoes[0].usuarioId;
      const avaliacoesAtualizadas = db.avaliacoes
        .filter((a) => a.usuarioId === usuarioId)
        .map((aval) => ({
          ...aval,
          jogo: db.jogos.find((j) => j.id === aval.jogoId),
        }));
      setDadosTabela(avaliacoesAtualizadas);
    }
  };

  // ==========================================
  // LÓGICA DO CREATE (Pesquisa -> Avalia)
  // ==========================================
  const handleOpenSearch = () => setIsSearchModalVisible(true);

  const handleSelectGameToCreate = (jogoSelecionado) => {
    setIsSearchModalVisible(false);
    setNovoJogoAlvo(jogoSelecionado);
    setIsCreateModalVisible(true);
  };

  const handleCloseCreateModal = () => {
    setIsCreateModalVisible(false);
    setNovoJogoAlvo(null);
    recarregarDados(); // Recarrega para mostrar a nova avaliação
  };

  // ==========================================
  // COLUNAS DA TABELA
  // ==========================================
  const columns = [
    {
      title: "Jogo",
      key: "jogo",
      width: isMobile ? "100%" : "35%",
      render: (_, record) => (
        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          <div
            style={{
              width: isMobile ? "100px" : "160px",
              flexShrink: 0,
              aspectRatio: "16/9",
              borderRadius: "4px",
              overflow: "hidden",
            }}
          >
            <Link to={`/jogo/${record.jogo?.id}`}>
              <img
                src={record.jogo?.capa}
                alt={`Capa de ${record.jogo?.titulo}`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  transition: "opacity 0.2s",
                }}
                onMouseOver={(e) => (e.currentTarget.style.opacity = "0.7")}
                onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
              />
            </Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <Link
              to={`/jogo/${record.jogo?.id}`}
              style={{ textDecoration: "none" }}
            >
              <Title
                level={4}
                style={{
                  color: "#fff",
                  margin: 0,
                  fontSize: isMobile ? "16px" : "20px",
                  transition: "color 0.2s",
                }}
                onMouseOver={(e) => (e.currentTarget.style.color = "#66c0f4")}
                onMouseOut={(e) => (e.currentTarget.style.color = "#fff")}
              >
                {record.jogo?.titulo}
              </Title>
            </Link>
            <Text style={{ color: "#8f98a0", fontSize: "13px" }}>
              Avaliado em: {new Date(record.data).toLocaleDateString("pt-BR")}
            </Text>
          </div>
        </div>
      ),
    },
    {
      title: "Análise",
      dataIndex: "comentario",
      key: "comentario",
      width: isMobile ? "100%" : "45%",
      render: (comentario) => (
        <div
          className="custom-scroll"
          style={{ maxHeight: "90px", overflowY: "auto", paddingRight: "8px" }}
        >
          <Paragraph
            style={{
              color: "#c7d5e0",
              fontSize: "14px",
              margin: 0,
              fontStyle: comentario ? "normal" : "italic",
            }}
          >
            {comentario
              ? `"${comentario}"`
              : "Nenhuma análise escrita para este jogo."}
          </Paragraph>
        </div>
      ),
    },
    {
      title: "Avaliação & Ações",
      key: "acoes",
      width: isMobile ? "100%" : "20%",
      align: "center",
      render: (_, record) => (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <Space
            style={{
              background: "rgba(245, 197, 24, 0.1)",
              padding: "4px 16px",
              borderRadius: "16px",
            }}
          >
            <StarFilled style={{ color: "#f5c518", fontSize: "16px" }} />
            <Text strong style={{ color: "#f5c518", fontSize: "16px" }}>
              {record.nota.toFixed(1)}
            </Text>
          </Space>

          {/* INJETANDO O COMPONENTE MODULAR DE AÇÕES */}
          <AcoesAvaliacao
            avaliacao={record}
            isMobile={isMobile}
            onActionComplete={recarregarDados} // Manda recarregar a tabela se editou/apagou
          />
        </div>
      ),
    },
  ];

  return (
    <section
      aria-label="Gerenciamento das suas avaliações"
      style={{ marginTop: "24px" }}
    >
      <style>{`
        .igdb-card-table .ant-table { background: transparent !important; }
        .igdb-card-table .ant-table-thead > tr > th { background: rgba(42, 71, 94, 0.2) !important; color: #66c0f4 !important; border-bottom: 2px solid #2a475e !important; font-weight: 700; text-transform: uppercase; font-size: 13px; letter-spacing: 1.5px; padding: 16px 20px !important; }
        .igdb-card-table .ant-table-thead > tr > th:first-child { border-top-left-radius: 6px !important; border-bottom-left-radius: 6px !important; }
        .igdb-card-table .ant-table-thead > tr > th:last-child { border-top-right-radius: 6px !important; border-bottom-right-radius: 6px !important; }
        .igdb-card-table table { border-collapse: separate !important; border-spacing: 0 16px !important; }
        .igdb-card-table .ant-table-tbody > tr > td { background: rgba(26, 31, 38, 0.5) !important; border-top: 1px solid rgba(255, 255, 255, 0.05) !important; border-bottom: 1px solid rgba(255, 255, 255, 0.05) !important; padding: 20px !important; vertical-align: top; }
        .igdb-card-table .ant-table-tbody > tr > td:first-child { border-left: 1px solid rgba(255, 255, 255, 0.05) !important; border-top-left-radius: 8px !important; border-bottom-left-radius: 8px !important; }
        .igdb-card-table .ant-table-tbody > tr > td:last-child { border-right: 1px solid rgba(255, 255, 255, 0.05) !important; border-top-right-radius: 8px !important; border-bottom-right-radius: 8px !important; }
        .igdb-card-table .ant-table-tbody > tr:hover > td { background: rgba(42, 71, 94, 0.3) !important; }
        .custom-scroll { scrollbar-width: thin; scrollbar-color: #2a475e transparent; }
        .custom-scroll::-webkit-scrollbar { width: 6px; }
        .custom-scroll::-webkit-scrollbar-track { background: transparent; }
        .custom-scroll::-webkit-scrollbar-thumb { background: #2a475e; border-radius: 10px; }
        .custom-scroll::-webkit-scrollbar-thumb:hover { background: #3d6a99; }
        .custom-scroll::-webkit-scrollbar-button { display: none; }
      `}</style>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "8px",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <div>
          <Title
            level={2}
            style={{
              color: "#fff",
              margin: 0,
              fontSize: isMobile ? "20px" : "24px",
            }}
          >
            Minhas Avaliações
          </Title>
          <Text type="secondary" style={{ fontSize: "14px" }}>
            Gerencie as notas e análises que você deu aos jogos.
          </Text>
        </div>

        <Button
          type="primary"
          onClick={handleOpenSearch}
          icon={
            <StarOutlined aria-hidden="true" style={{ color: "#0a141d" }} />
          }
          style={{
            background: "#66c0f4",
            borderColor: "#66c0f4",
            color: "#0a141d",
            fontWeight: "bold",
            height: "44px",
            padding: "0 24px",
            borderRadius: "6px",
          }}
        >
          Nova Avaliação
        </Button>
      </div>

      <Table
        className="igdb-card-table"
        dataSource={dadosTabela}
        columns={columns}
        rowKey="id"
        pagination={{ pageSize: 5 }}
        scroll={{ x: isMobile ? 800 : undefined }}
        locale={{
          emptyText: (
            <Text style={{ color: "#8f98a0" }}>
              Nenhum registro encontrado.
            </Text>
          ),
        }}
      />

      {/* MODAIS DE CRIAÇÃO (CREATE) */}
      <ModalPesquisaJogo
        visible={isSearchModalVisible}
        onClose={() => setIsSearchModalVisible(false)}
        onSelectGame={handleSelectGameToCreate}
        isMobile={isMobile}
      />
      <ModalAvaliacoes
        jogo={novoJogoAlvo}
        avaliacao={null}
        visible={isCreateModalVisible}
        onClose={handleCloseCreateModal}
      />
    </section>
  );
}
