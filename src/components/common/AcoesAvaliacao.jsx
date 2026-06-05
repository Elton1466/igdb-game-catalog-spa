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

  const [isModalAvaliacaoVisible, setIsModalAvaliacaoVisible] = useState(false);

  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);

  const handleOpenEdit = () => {
    setIsModalAvaliacaoVisible(true);
  };

  const handleCloseEdit = () => {
    setIsModalAvaliacaoVisible(false);

    if (onActionComplete) onActionComplete();
  };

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


    if (onActionComplete) onActionComplete();
  };

  if (!avaliacao) return null;

  return (
    <>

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
