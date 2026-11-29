"use client";
import CharacterCard from "./components/CharacterCard";
import { useState, useEffect } from "react";

const url = "https://rickandmortyapi.com/api/character";

export default function Home() {
  const [personagens, setPersonagens] = useState([]);
  const [busca, setBusca] = useState("");
  const [erro, setErro] = useState("");


  useEffect(() => {
    const buscarPersonagens = async () => {
      const resposta = await fetch(url);
      const dados = await resposta.json();
      setPersonagens(dados.results);
    };
    buscarPersonagens();
  }, []);

  const buscarPorNome = async () => {
    setErro("");
  const nome = encodeURIComponent(busca.trim());
  const resposta = await fetch(`${url}/?name=${nome}`);

  if (!resposta.ok) {
    setPersonagens([]);
    setErro("Nenhum personagem encontrado");
    return;
  }

  const dados = await resposta.json();
  setPersonagens(dados.results);
};

  return (
    <main>
      <h1>Personagens de Rick and Morty</h1>
      <input
        type="text"
        placeholder="Digite um nome"
        value={busca}
        onChange={(evento) => setBusca(evento.target.value)}
      />
      <button onClick={buscarPorNome}>Buscar</button>
      {erro && <p>{erro}</p>}
      {personagens.map((personagem) => (
        <CharacterCard key={personagem.id} personagem={personagem} />
      ))}
    </main>
  );
}