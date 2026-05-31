import { useState, useRef, useEffect } from "react";
import { Input, Typography } from "antd";
import { Link, useNavigate } from "react-router-dom";
import db from "../../assets/data.json";

const { Text } = Typography;

export default function BarraPesquisa({
  isMobile,
  onSearchComplete,
  onSelectGame,
}) {
  const [termoBusca, setTermoBusca] = useState("");
  const [resultadosBusca, setResultadosBusca] = useState([]);
  const [mostrarDropdown, setMostrarDropdown] = useState(false);
  const searchContainerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target)
      ) {
        setMostrarDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    const valor = e.target.value;
    setTermoBusca(valor);

    if (valor.trim() !== "") {
      const resultados = db.jogos
        .filter((jogo) =>
          jogo.titulo.toLowerCase().includes(valor.toLowerCase()),
        )
        .slice(0, 5);

      setResultadosBusca(resultados);
      setMostrarDropdown(true);
    } else {
      setMostrarDropdown(false);
    }
  };

  const handleSearch = (value) => {
    if (value.trim() !== "" && !onSelectGame) {
      setMostrarDropdown(false);
      navigate(`/jogos?busca=${encodeURIComponent(value)}`);
      if (onSearchComplete) onSearchComplete();
    }
  };

  return (
    <div
      ref={searchContainerRef}
      style={{
        width: "100%",
        position: "relative",
      }}
    >
      <Input.Search
        placeholder="Pesquisar jogos, categorias..."
        enterButton
        size="large"
        value={termoBusca}
        onChange={handleInputChange}
        onSearch={handleSearch}
        aria-label="Campo de pesquisa de jogos"
        style={{ width: "100%" }}
      />

      {mostrarDropdown && resultadosBusca.length > 0 && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: isMobile ? "0" : "24px",
            right: isMobile ? "0" : "24px",
            marginTop: "4px",
            backgroundColor: "rgba(27, 40, 56)",
            borderRadius: "4px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.6)",
            zIndex: 1000,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "8px 12px",
              fontSize: "12px",
              color: "#8f98a0",
              textTransform: "uppercase",
              fontWeight: "bold",
            }}
          >
            Resultados da pesquisa
          </div>

          {resultadosBusca.map((jogo) => (
            <Link
              key={jogo.id}
              to={onSelectGame ? "#" : `/jogo/${jogo.id}`}
              className="live-search-item"
              onClick={() => {
                if (onSelectGame) {
                  onSelectGame(jogo);
                  setMostrarDropdown(false);
                  setTermoBusca("");
                } else {
                  setMostrarDropdown(false);
                  setTermoBusca("");
                  if (onSearchComplete) onSearchComplete();
                }
              }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "8px",
                borderBottom: "1px solid #2a475e",
                textDecoration: "none",
                transition: "background-color 0.2s",
              }}
            >
              <img
                src={jogo.capa}
                alt=""
                aria-hidden="true"
                style={{
                  width: "120px",
                  height: "45px",
                  objectFit: "cover",
                  borderRadius: "2px",
                }}
              />
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <Text
                  className="game-title"
                  style={{
                    color: "#fff",
                    fontWeight: "600",
                    fontSize: "15px",
                    lineHeight: "1.2",
                  }}
                >
                  {jogo.titulo}
                </Text>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
