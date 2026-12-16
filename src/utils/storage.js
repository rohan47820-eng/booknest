export function getData(key, fallback = []) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

export function saveData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error("Unable to save data:", error);
    return false;
  }
}

export function addData(key, item) {
  const current = getData(key, []);
  const updated = [...current, item];
  saveData(key, updated);
  return updated;
}

export function updateData(key, id, changes) {
  const current = getData(key, []);
  const updated = current.map(item =>
    item.id === id ? { ...item, ...changes } : item
  );
  saveData(key, updated);
  return updated;
}

export function deleteData(key, id) {
  const current = getData(key, []);
  const updated = current.filter(item => item.id !== id);
  saveData(key, updated);
  return updated;
}
