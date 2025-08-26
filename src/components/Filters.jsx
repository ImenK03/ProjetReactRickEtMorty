import { useState, useEffect } from 'react';

export default function Filters({ onChange }) {
  const [form, setForm] = useState({ name: '', status: '', species: '', gender: '' });

  useEffect(() => {
    const timer = setTimeout(() => onChange(form), 400);
    return () => clearTimeout(timer);
  }, [form]);

  return (
    <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-4 p-2">
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className="border rounded p-1"
      />
      <select
        value={form.status}
        onChange={(e) => setForm({ ...form, status: e.target.value })}
        className="border rounded p-1"
      >
        <option value="">All Status</option>
        <option value="Alive">Alive</option>
        <option value="Dead">Dead</option>
        <option value="unknown">unknown</option>
      </select>
      <input
        placeholder="Species"
        value={form.species}
        onChange={(e) => setForm({ ...form, species: e.target.value })}
        className="border rounded p-1"
      />
      <select
        value={form.gender}
        onChange={(e) => setForm({ ...form, gender: e.target.value })}
        className="border rounded p-1"
      >
        <option value="">All Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Genderless">Genderless</option>
        <option value="unknown">unknown</option>
      </select>
    </div>
  );
}
