export default function CharacterCard({ c }) {
  return (
    <div className="border rounded p-2 bg-white shadow">
      <img src={c.image} alt={c.name} className="w-full h-40 object-cover rounded" />
      <h3 className="font-bold mt-2">{c.name}</h3>
      <p className="text-sm">Status: {c.status}</p>
      <p className="text-sm">Species: {c.species}</p>
      <p className="text-sm">Gender: {c.gender}</p>
    </div>
  );
}
