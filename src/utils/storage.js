export const saveItem = (type, item) => {
  const key = `lfc_${type}`; // "lost" or "found"
  const items = JSON.parse(localStorage.getItem(key)) || [];
  items.push(item);
  localStorage.setItem(key, JSON.stringify(items));
};

export const getItems = (type) => {
  const key = `lfc_${type}`;
  return JSON.parse(localStorage.getItem(key)) || [];
};
