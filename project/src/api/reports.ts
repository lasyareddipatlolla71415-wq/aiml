// Mock API for reports
export const reportsAPI = {
  async getReports() {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    return [
      { id: '1', name: 'Daily Fraud Summary', date: '2024-01-15', status: 'Ready', size: '2.3 MB' },
      { id: '2', name: 'Weekly Analytics Report', date: '2024-01-14', status: 'Ready', size: '5.7 MB' },
      { id: '3', name: 'Monthly Compliance Report', date: '2024-01-01', status: 'Processing', size: '12.1 MB' },
      { id: '4', name: 'Risk Assessment Report', date: '2024-01-10', status: 'Ready', size: '3.8 MB' }
    ];
  },

  async generateReport(type: string) {
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    return {
      success: true,
      reportId: Date.now().toString(),
      message: `${type} report generation started`,
      estimatedTime: '5-10 minutes'
    };
  },

  async downloadReport(id: string) {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      success: true,
      downloadUrl: `https://api.example.com/reports/${id}/download`,
      message: 'Report download started'
    };
  }
};