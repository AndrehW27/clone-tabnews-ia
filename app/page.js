const names = ["André", "Bruna", "Cacau", "Toddy", "Embrustao"];

export default function Home() {
  return (
    <ul>
      {names.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}
