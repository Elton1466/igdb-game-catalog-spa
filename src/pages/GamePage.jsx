import { useParams } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { Grid } from "antd";
import { AuthContext } from "../contexts/AuthContext";
import db from "../assets/data.json";

import PainelJogo from "../components/jogo/PainelJogo";
import AvaliacoesComunidade from "../components/jogo/AvaliacoesComunidade";
import NotFoundPage from "../pages/NotFoundPage";

const { useBreakpoint } = Grid;

export default function GamePage() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const screens = useBreakpoint();
  const isMobile = !screens.md;

  const jogoEncontrado = db.jogos.find((jogo) => jogo.id === id);

  // NOVO: Estado real para armazenar as avaliações da página
  const [avaliacoesDoJogo, setAvaliacoesDoJogo] = useState([]);

  // Função dedicada a buscar as avaliações mais recentes no DB
  const carregarAvaliacoes = () => {
    if (!jogoEncontrado) return;

    const avaliacoesAtualizadas = db.avaliacoes
      .filter((aval) => aval.jogoId === jogoEncontrado.id)
      .sort((a, b) => new Date(b.data) - new Date(a.data));

    // Ao atualizar este estado, o React renderiza a tela com as informações novas
    setAvaliacoesDoJogo(avaliacoesAtualizadas);
  };

  // Carrega as avaliações a primeira vez que a página abre
  useEffect(() => {
    carregarAvaliacoes();
  }, [id, jogoEncontrado]);

  if (!jogoEncontrado) {
    return <NotFoundPage />;
  }

  // Agora separamos as listas baseando-se no nosso Estado (avaliacoesDoJogo)
  const avaliacaoDoUsuario = user
    ? avaliacoesDoJogo.find((a) => a.usuarioId === user.id)
    : null;

  const avaliacoesDaComunidade = avaliacoesDoJogo.filter(
    (a) => a.usuarioId !== user?.id,
  );

  return (
    <div
      style={{
        maxWidth: "85rem",
        margin: "0 auto",
        paddingBottom: "40px",
        padding: isMobile ? "0 16px" : "0",
      }}
    >
      <PainelJogo
        jogo={jogoEncontrado}
        onAvaliacaoMudou={carregarAvaliacoes} // Ao salvar nova avaliação, chama a função!
      />

      {/* SEÇÃO 3: AVALIAÇÃO DO USUÁRIO LOGADO */}
      <AvaliacoesComunidade
        avaliacoes={avaliacaoDoUsuario ? [avaliacaoDoUsuario] : []}
        isMobile={isMobile}
        isUsuario={true}
        onActionComplete={carregarAvaliacoes} // Ao editar/deletar, chama a função!
      />

      {/* SEÇÃO 4: AVALIAÇÕES DA COMUNIDADE */}
      <AvaliacoesComunidade
        avaliacoes={avaliacoesDaComunidade}
        isMobile={isMobile}
        isUsuario={false}
      />
    </div>
  );
}
