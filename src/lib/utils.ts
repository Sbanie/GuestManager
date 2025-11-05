export function generateQRCode(): string {
  const timestamp = Date.now().toString(36);
  const randomStr = Math.random().toString(36).substring(2, 15);
  return `GBVF-${timestamp}-${randomStr}`.toUpperCase();
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-ZA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

export function formatDateTime(date: string): string {
  return new Date(date).toLocaleString('en-ZA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export function getTierColor(tier: string): { primary: string; secondary: string; accent: string } {
  const colors = {
    platinum: { primary: '#D4AF37', secondary: '#000000', accent: '#FFD700' },
    gold: { primary: '#1E3A8A', secondary: '#FFFFFF', accent: '#3B82F6' },
    silver: { primary: '#C0C0C0', secondary: '#6B7280', accent: '#9CA3AF' }
  };
  return colors[tier as keyof typeof colors] || colors.silver;
}

export function getTierDisplayName(tier: string): string {
  const names = {
    platinum: 'Platinum',
    gold: 'Gold',
    silver: 'Silver'
  };
  return names[tier as keyof typeof names] || tier;
}

export function getMarchRoleDisplayName(role: string): string {
  const names = {
    civil_society: 'Civil Society',
    faith_based: 'Faith-Based Organization',
    student_group: 'Student Group',
    amabutho: 'Amabutho',
    corporate: 'Corporate',
    individual: 'Individual'
  };
  return names[role as keyof typeof names] || role;
}

export function getStatusColor(status: string): string {
  const colors = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-green-100 text-green-800',
    declined: 'bg-red-100 text-red-800',
    cancelled: 'bg-gray-100 text-gray-800'
  };
  return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
}

export function downloadCSV(data: any[], filename: string): void {
  if (data.length === 0) return;

  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => headers.map(header => {
      const value = row[header];
      return typeof value === 'string' && value.includes(',')
        ? `"${value}"`
        : value;
    }).join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${filename}.csv`;
  a.click();
  window.URL.revokeObjectURL(url);
}
