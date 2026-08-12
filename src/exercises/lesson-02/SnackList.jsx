export default function SnackList() {
  const snacks = [
    { name: 'Nongu', rank: 5 },
    { name: 'Croissant', rank: 4 },
    { name: 'Muruku', rank: 3 },
    { name: 'Athirasam', rank: 2 },
    { name: 'Thatai', rank: 1 },
  ];

  const sortedSnacks = snacks.toSorted((a, b) => {
    if (a.rank < b.rank) {
      return -1; // a comes first
    }
    if (a.rank > b.rank) {
      return 1; // b comes first
    }
    return 0; // they are equal
  });

  return (
    <ol>
      {sortedSnacks.map((snack) => {
        return <li key={snack.rank}>{snack.name}</li>;
      })}
    </ol>
  );
}
