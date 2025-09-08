export const PRIORITY_LEVELS = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' }
];

export const FILTER_STATUS = {
  ALL: 'all',
  PENDING: 'pending',
  COMPLETED: 'completed'
};

export const PRIORITY_CONFIGS = {
  high: { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-200' },
  medium: { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-200' },
  low: { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-200' }
};