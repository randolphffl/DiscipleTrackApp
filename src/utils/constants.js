export const STATUSES = [
  { value: 'interested', label: 'Interested', color: 'bg-blue-100 text-blue-800' },
  { value: 'gospel_shared', label: 'Gospel Shared', color: 'bg-purple-100 text-purple-800' },
  { value: 'decided', label: 'Decided for Jesus', color: 'bg-green-100 text-green-800' },
  { value: 'baptized', label: 'Baptized', color: 'bg-cyan-100 text-cyan-800' },
  { value: 'discipling', label: 'Discipling', color: 'bg-emerald-100 text-emerald-800' },
];

export const getStatusColor = (status) => {
  const statusObj = STATUSES.find(s => s.value === status);
  return statusObj ? statusObj.color : 'bg-gray-100 text-gray-800';
};

export const getStatusLabel = (status) => {
  const statusObj = STATUSES.find(s => s.value === status);
  return statusObj ? statusObj.label : status;
};

export const TAG_COLORS = [
  'bg-red-100 text-red-800',
  'bg-orange-100 text-orange-800',
  'bg-amber-100 text-amber-800',
  'bg-yellow-100 text-yellow-800',
  'bg-lime-100 text-lime-800',
  'bg-green-100 text-green-800',
  'bg-emerald-100 text-emerald-800',
  'bg-teal-100 text-teal-800',
  'bg-cyan-100 text-cyan-800',
  'bg-sky-100 text-sky-800',
  'bg-blue-100 text-blue-800',
  'bg-indigo-100 text-indigo-800',
  'bg-violet-100 text-violet-800',
  'bg-purple-100 text-purple-800',
  'bg-fuchsia-100 text-fuchsia-800',
  'bg-pink-100 text-pink-800',
  'bg-rose-100 text-rose-800',
];

export const getTagColor = (tag) => {
  const hash = tag.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return TAG_COLORS[hash % TAG_COLORS.length];
};
