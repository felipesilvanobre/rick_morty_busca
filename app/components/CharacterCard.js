export default function CharacterCard({ personagem }) {
  return (
    <article>
      <img src={personagem.image} alt={personagem.name} />
      <h2>{personagem.name}</h2>
      <p>Status: {personagem.status}</p>
      <p>Espécie: {personagem.species}</p>
      <p>Gênero: {personagem.gender}</p>
      <p>Origem: {personagem.origin.name}</p>
      <p>Localização: {personagem.location.name}</p>
    </article>
  );
}