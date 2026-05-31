import React, { useState } from "react";
import { Space, Button, message } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import db from "../../assets/data.json";

import ModalAvaliacoes from "../listagem-jogos/ModalAvaliacoes";
import ModalExclusao from "../perfil/ModalExclusao";

export default function AcoesAvaliacao({
  avaliacao,
  isMobile,
  onActionComplete,
}) {
  // Estados do Modal de Edição
  const [isModalAvaliacaoVisible, setIsModalAvaliacaoVisible] = useState(false);

  // Estados do Modal de Exclusão
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);

  // ==========================================
  // LÓGICA DO UPDATE (Editar)
  // ==========================================
  const handleOpenEdit = () => {
    setIsModalAvaliacaoVisible(true);
  };

  const handleCloseEdit = () => {
    setIsModalAvaliacaoVisible(false);
    // Avisa o pai que a edição terminou (para ele recarregar a lista)
    if (onActionComplete) onActionComplete();
  };

  // ==========================================
  // LÓGICA DO DELETE (Excluir)
  // ==========================================
  const handleOpenDelete = () => {
    setIsDeleteModalVisible(true);
  };

  const handleCloseDelete = () => {
    setIsDeleteModalVisible(false);
  };

  const handleConfirmDelete = () => {
    const indexDb = db.avaliacoes.findIndex((a) => a.id === avaliacao.id);
    if (indexDb !== -1) db.avaliacoes.splice(indexDb, 1);

    message.success("Avaliação excluída com sucesso!");
    setIsDeleteModalVisible(false);

    // Avisa o pai que a exclusão terminou
    if (onActionComplete) onActionComplete();
  };

  if (!avaliacao) return null;

  return (
    <>
      {/* OS BOTÕES */}
      <Space size="large">
        <Button
          type="text"
          icon={<EditOutlined style={{ fontSize: "20px" }} />}
          onClick={handleOpenEdit}
          style={{ color: "#66c0f4", padding: 0 }}
          aria-label="Editar avaliação"
        />
        <Button
          type="text"
          danger
          icon={<DeleteOutlined style={{ fontSize: "20px" }} />}
          style={{ padding: 0 }}
          aria-label="Remover avaliação"
          onClick={handleOpenDelete}
        />
      </Space>

      {/* OS MODAIS MODULARES AGORA VIVEM AQUI */}
      <ModalAvaliacoes
        jogo={avaliacao.jogo || db.jogos.find((j) => j.id === avaliacao.jogoId)}
        avaliacao={avaliacao}
        visible={isModalAvaliacaoVisible}
        onClose={handleCloseEdit}
      />

      <ModalExclusao
        visible={isDeleteModalVisible}
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
        tituloJogo={avaliacao.jogo?.titulo}
        isMobile={isMobile}
      />
    </>
  );
}
