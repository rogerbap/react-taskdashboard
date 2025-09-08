export const formatDate = (dateString) => {
  // Parse as local date instead of UTC
  const [year, month, day] = dateString.split('-');
  const localDate = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
  
  return localDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

export const isOverdue = (dueDate, completed) => {
  if (!dueDate || completed) return false;
  
  // Parse as local date for comparison
  const [year, month, day] = dueDate.split('-');
  const taskDate = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Reset time to start of day
  
  return taskDate < today;
};