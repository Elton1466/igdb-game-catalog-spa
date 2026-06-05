import { useParams } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { Grid, Typography } from "antd";
import { AuthContext } from "../contexts/AuthContext";
import db from "../assets/data.json";

import PainelJogo from "../components/jogo/PainelJogo";
import AvaliacoesComunidade from "../components/jogo/AvaliacoesComunidade";
import NotFoundPage from "../pages/NotFoundPage";
import TabelaJogos from "../components/listagem-jogos/TabelaJogos";

const { Title } = Typography;
const { useBreakpoint } = Grid;

export default function GamePage() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const screens = useBreakpoint();
  const isMobile = !screens.md;

  const jogoEncontrado = db.jogos.find((jogo) => jogo.id === id);

  const [avaliacoesDoJogo, setAvaliacoesDoJogo] = useState([]);

  const carregarAvaliacoes = () => {
    if (!jogoEncontrado) return;

    const avaliacoesAtualizadas = db.avaliacoes
      .filter((aval) => aval.jogoId === jogoEncontrado.id)
      .sort((a, b) => new Date(b.data) - new Date(a.data));

    setAvaliacoesDoJogo(avaliacoesAtualizadas);
  };

  useEffect(() => {
    carregarAvaliacoes();
  }, [id, jogoEncontrado]);

  if (!jogoEncontrado) {
    return <NotFoundPage />;
  }

  const jogosRecomendados = db.jogos
    .filter(
      (j) =>
        j.desenvolvedoraId === jogoEncontrado.desenvolvedoraId &&
        j.id !== jogoEncontrado.id,
    )
    .slice(0, 3);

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
      
      <PainelJogo jogo={jogoEncontrado} onAvaliacaoMudou={carregarAvaliacoes} />

      {jogosRecomendados.length > 0 && (
        <div style={{ marginTop: "40px", marginBottom: "20px" }}>
          <Title
            level={2}
            style={{
              color: "#fff",
              marginBottom: "16px",
              fontSize: isMobile ? "24px" : "28px",
            }}
          >
            Mais jogos da mesma desenvolvedora
          </Title>
          <TabelaJogos jogos={jogosRecomendados} esconderRanking={true} />
        </div>
      )}

      <AvaliacoesComunidade
        avaliacoes={avaliacaoDoUsuario ? [avaliacaoDoUsuario] : []}
        isMobile={isMobile}
        isUsuario={true}
        onActionComplete={carregarAvaliacoes}
      />

      <AvaliacoesComunidade
        avaliacoes={avaliacoesDaComunidade}
        isMobile={isMobile}
        isUsuario={false}
      />
    </div>
  );
}
