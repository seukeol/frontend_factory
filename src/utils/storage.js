export const saveToStorage = (data) => {
  localStorage.setItem('auth', JSON.stringify(data));
};

export const loadFromStorage = () => {
  const data = localStorage.getItem('auth');
  return data ? JSON.parse(data) : null;
};