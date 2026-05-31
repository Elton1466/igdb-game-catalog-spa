import React, { useState } from "react";
import { Table, Typography, Space, Button, message } from "antd";
import {
  StarFilled,
  StarOutlined,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import { Link } from "react-router-dom";
import db from "../../assets/data.json";

// Importando os modais modulares!
import ModalAvaliacoes from "../listagem-jogos/ModalAvaliacoes";
import ModalExclusao from "./ModalExclusao";
import ModalPesquisaJogo from "./ModalPesquisaJogo";

const { Title, Text, Paragraph } = Typography;

export default function Avaliacoes({ avaliacoes, isMobile }) {
  const [dadosTabela, setDadosTabela] = useState(avaliacoes);

  // Estados do Modal de Edição/Criação
  const [isModalAvaliacaoVisible, setIsModalAvaliacaoVisible] = useState(false);
  const [jogoParaAvaliar, setJogoParaAvaliar] = useState(null);
  const [avaliacaoParaEditar, setAvaliacaoParaEditar] = useState(null);

  // Estados do Modal de Exclusão
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const [registroParaDeletar, setRegistroParaDeletar] = useState(null);

  // Estados do Fluxo de Criação (Search -> Create)
  const [isSearchModalVisible, setIsSearchModalVisible] = useState(false);

  // ==========================================
  // LÓGICA DO CRUD (CREATE - FLUXO DE NOVA AVALIAÇÃO)
  // ==========================================
  const handleOpenSearch = () => {
    setIsSearchModalVisible(true);
  };

  const handleSelectGame = (jogoSelecionado) => {
    setIsSearchModalVisible(false); // Fecha a busca
    setAvaliacaoParaEditar(null); // Garante que é uma criação (limpa campos antigos)
    setJogoParaAvaliar(jogoSelecionado); // Define o novo jogo alvo
    setIsModalAvaliacaoVisible(true); // Abre o formulário de nota/comentário
  };

  // ==========================================
  // LÓGICA DO CRUD (DELETE)
  // ==========================================
  const openDeleteModal = (record) => {
    setRegistroParaDeletar(record);
    setIsDeleteModalVisible(true);
  };

  const cancelDelete = () => {
    setIsDeleteModalVisible(false);
    setRegistroParaDeletar(null);
  };

  const confirmDelete = () => {
    if (registroParaDeletar) {
      handleDelete(registroParaDeletar.id);
      cancelDelete();
    }
  };

  const handleDelete = (idAvaliacao) => {
    const indexDb = db.avaliacoes.findIndex((a) => a.id === idAvaliacao);
    if (indexDb !== -1) db.avaliacoes.splice(indexDb, 1);

    setDadosTabela((prev) => prev.filter((item) => item.id !== idAvaliacao));
    message.success("Avaliação excluída com sucesso!");
  };

  // ==========================================
  // LÓGICA DO CRUD (UPDATE - ABRIR MODAL)
  // ==========================================
  const handleOpenEdit = (record) => {
    setJogoParaAvaliar(record.jogo);
    setAvaliacaoParaEditar(record);
    setIsModalAvaliacaoVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalAvaliacaoVisible(false);
    setJogoParaAvaliar(null);
    setAvaliacaoParaEditar(null);

    // Atualiza a tabela caso o modal tenha feito alterações no db.json (Create ou Update)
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

          <Space size="large">
            <Button
              type="text"
              icon={<EditOutlined style={{ fontSize: "20px" }} />}
              onClick={() => handleOpenEdit(record)}
              style={{ color: "#66c0f4", padding: 0 }}
              aria-label="Editar avaliação"
            />
            <Button
              type="text"
              danger
              icon={<DeleteOutlined style={{ fontSize: "20px" }} />}
              style={{ padding: 0 }}
              aria-label="Remover avaliação"
              onClick={() => openDeleteModal(record)}
            />
          </Space>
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
        .igdb-card-table .ant-table-thead > tr > th {
          background: transparent !important; color: #8f98a0 !important; border-bottom: 1px solid #2a475e !important;
          font-weight: 600; text-transform: uppercase; font-size: 12px; letter-spacing: 1px;
        }
        .igdb-card-table table { border-collapse: separate !important; border-spacing: 0 16px !important; }
        .igdb-card-table .ant-table-tbody > tr > td {
          background: rgba(26, 31, 38, 0.5) !important;
          border-top: 1px solid rgba(255, 255, 255, 0.05) !important; border-bottom: 1px solid rgba(255, 255, 255, 0.05) !important;
          padding: 20px !important; vertical-align: top;
        }
        .igdb-card-table .ant-table-tbody > tr > td:first-child {
          border-left: 1px solid rgba(255, 255, 255, 0.05) !important; border-top-left-radius: 8px !important; border-bottom-left-radius: 8px !important;
        }
        .igdb-card-table .ant-table-tbody > tr > td:last-child {
          border-right: 1px solid rgba(255, 255, 255, 0.05) !important; border-top-right-radius: 8px !important; border-bottom-right-radius: 8px !important;
        }
        .igdb-card-table .ant-table-tbody > tr:hover > td { background: rgba(42, 71, 94, 0.3) !important; }
        
        .custom-scroll { scrollbar-width: thin; scrollbar-color: #2a475e transparent; }
        .custom-scroll::-webkit-scrollbar { width: 6px; }
        .custom-scroll::-webkit-scrollbar-track { background: transparent; }
        .custom-scroll::-webkit-scrollbar-thumb { background: #2a475e; border-radius: 10px; }
        .custom-scroll::-webkit-scrollbar-thumb:hover { background: #3d6a99; }
        .custom-scroll::-webkit-scrollbar-button { display: none; }
      `}</style>

      {/* Cabeçalho da Seção */}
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
          onClick={handleOpenSearch} // Ativa a busca ao clicar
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

      {/* MODAL DE CRIAÇÃO/EDIÇÃO */}
      <ModalAvaliacoes
        jogo={jogoParaAvaliar}
        avaliacao={avaliacaoParaEditar}
        visible={isModalAvaliacaoVisible}
        onClose={handleCloseModal}
      />

      {/* MODAL DE CONFIRMAÇÃO DE EXCLUSÃO */}
      <ModalExclusao
        visible={isDeleteModalVisible}
        onClose={cancelDelete}
        onConfirm={confirmDelete}
        tituloJogo={registroParaDeletar?.jogo?.titulo}
        isMobile={isMobile}
      />

      {/* NOVO: MODAL DE PESQUISA PARA SELEÇÃO DE UM NOVO JOGO */}
      <ModalPesquisaJogo
        visible={isSearchModalVisible}
        onClose={() => setIsSearchModalVisible(false)}
        onSelectGame={handleSelectGame}
        isMobile={isMobile}
      />
    </section>
  );
}
