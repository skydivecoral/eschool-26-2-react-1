const CATEGORIES = [
  { value: '', label: 'любая' },
  { value: 'wisdom', label: 'мудрость' },
  { value: 'life', label: 'жизнь' },
  { value: 'love', label: 'любовь' },
  { value: 'humor', label: 'юмор' },
  { value: 'success', label: 'успех' },
  { value: 'courage', label: 'смелость' },
  { value: 'happiness', label: 'счастье' },
];

function CategorySelect({ value, onChange }) {
  return (
    <label>
      Категория:{' '}
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {CATEGORIES.map((category) => (
          <option key={category.value} value={category.value}>
            {category.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default CategorySelect;
