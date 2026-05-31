import { useState, useContext, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Typography, Tabs, Grid } from "antd";
import { AuthContext } from "../contexts/AuthContext";
import db from "../assets/data.json";

// Importando os nossos novos componentes modulares
import MeusDados from "../components/perfil/MeusDados";
import Avaliacoes from "../components/perfil/Avaliacoes";
import Favoritos from "../components/perfil/Favoritos";

const { Title, Text } = Typography;
const { useBreakpoint } = Grid;

export default function PerfilPage() {
  const { user, favoritos } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("1");

  const screens = useBreakpoint();
  const isMobile = !screens.md;

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tab = params.get("tab");
    if (tab && ["1", "2", "3"].includes(tab)) {
      setActiveTab(tab);
    }
  }, [location]);

  const handleTabChange = (key) => {
    setActiveTab(key);
    navigate(`/perfil?tab=${key}`, { replace: true });
  };

  // Preparando dados da Tab 2 (Avaliações)
  const minhasAvaliacoes = db.avaliacoes.filter(
    (avaliacao) => avaliacao.usuarioId === user?.id,
  );
  const listaAvaliacoes = minhasAvaliacoes.map((aval) => {
    const jogoInfo = db.jogos.find((j) => j.id === aval.jogoId);
    return { ...aval, jogo: jogoInfo };
  });

  // Preparando dados da Tab 3 (Favoritos)
  const meusIdsFavoritos = (favoritos || [])
    .filter((fav) => fav.usuarioId === user?.id)
    .map((fav) => fav.jogoId);
  const meusFavoritos = db.jogos.filter((jogo) =>
    meusIdsFavoritos.includes(jogo.id),
  );

  const items = [
    {
      key: "1",
      label: isMobile ? "Dados" : "Meus Dados",
      children: <MeusDados user={user} isMobile={isMobile} />,
    },
    {
      key: "2",
      label: isMobile
        ? `Avaliações (${listaAvaliacoes.length})`
        : `Minhas Avaliações (${listaAvaliacoes.length})`,
      children: <Avaliacoes avaliacoes={listaAvaliacoes} isMobile={isMobile} />,
    },
    {
      key: "3",
      label: isMobile
        ? `Favoritos (${meusFavoritos.length})`
        : `Meus Favoritos (${meusFavoritos.length})`,
      children: (
        <Favoritos jogosFavoritos={meusFavoritos} isMobile={isMobile} />
      ),
    },
  ];

  return (
    <main
      aria-labelledby="titulo-pagina-perfil"
      style={{
        maxWidth: "1000px",
        margin: isMobile ? "20px auto" : "40px auto",
        padding: isMobile ? "0 12px" : "0 20px",
      }}
    >
      <style>{`
        .ant-tabs-nav-operations { display: none !important; }
        .ant-tabs-nav-list { flex: 1; display: flex; justify-content: ${isMobile ? "space-between" : "flex-start"}; width: 100%; }
      `}</style>

      <div style={{ marginBottom: "20px" }}>
        <Title
          id="titulo-pagina-perfil"
          level={1}
          style={{
            color: "#fff",
            margin: 0,
            fontSize: isMobile ? "26px" : "32px",
          }}
        >
          Meu Perfil
        </Title>
        <Text
          style={{ color: "#8f98a0", fontSize: isMobile ? "14px" : "16px" }}
        >
          Gerencie sua conta e suas atividades no IGDb.
        </Text>
      </div>

      <Tabs
        activeKey={activeTab}
        onChange={handleTabChange}
        items={items}
        size={isMobile ? "small" : "large"}
      />
    </main>
  );
}
