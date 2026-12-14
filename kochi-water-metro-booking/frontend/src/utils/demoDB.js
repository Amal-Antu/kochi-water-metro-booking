export const getData = (key) => {

  const data = localStorage.getItem(key);

  if (!data) return [];

  return JSON.parse(data);

};

export const saveData = (key, value) => {

  localStorage.setItem(key, JSON.stringify(value));

};

export const addItem = (key, item) => {

  const data = getData(key);

  const newItem = {
    ...item,
    id: item.id || Date.now()
  };

  data.push(newItem);

  saveData(key, data);

  return newItem;

};

export const updateItem = (key, id, updatedItem) => {

  const data = getData(key);

  const updated = data.map(item =>
    item.id === id ? { ...item, ...updatedItem } : item
  );

  saveData(key, updated);

};

export const deleteItem = (key, id) => {

  const data = getData(key);

  const filtered = data.filter(item => item.id !== id);

  saveData(key, filtered);

};