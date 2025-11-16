import { useState } from 'react';
import { Download, FileText, Calendar } from 'lucide-react';

export function ExportData() {
  const [exportType, setExportType] = useState('csv');
  const [dateRange, setDateRange] = useState('today');

  const handleExport = () => {
    // Mock export functionality
    const data = [
      ['Transaction ID', 'Amount', 'Status', 'Risk Score', 'Timestamp'],
      ['TXN001', '$1,250', 'Flagged', '85%', new Date().toISOString()],
      ['TXN002', '$89', 'Approved', '15%', new Date().toISOString()],
    ];

    if (exportType === 'csv') {
      const csvContent = data.map(row => row.join(',')).join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `fraud_report_${dateRange}.csv`;
      a.click();
    } else {
      // Mock PDF export
      alert(`Exporting ${dateRange} data as ${exportType.toUpperCase()}...`);
    }
  };

  return (
    <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
      <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
        <Download className="w-5 h-5" />
        Export Data
      </h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm text-slate-400 mb-2">Export Format</label>
          <select
            value={exportType}
            onChange={(e) => setExportType(e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white"
          >
            <option value="csv">CSV</option>
            <option value="pdf">PDF</option>
            <option value="excel">Excel</option>
          </select>
        </div>

        <div>
          <label className="block text-sm text-slate-400 mb-2">Date Range</label>
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white"
          >
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
          </select>
        </div>

        <button
          onClick={handleExport}
          className="w-full flex items-center justify-center gap-2 bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <FileText className="w-4 h-4" />
          Export Report
        </button>
      </div>
    </div>
  );
}