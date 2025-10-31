import { Component, OnInit, NgZone } from '@angular/core';
import { Chart, registerables } from 'chart.js';
import { ApiService } from '../services/api.service'; 
import { jwtDecode } from 'jwt-decode';


// Register all required chart.js components
Chart.register(...registerables);

@Component({
  selector: 'app-inspector-dashboard',
  templateUrl: './inspector-dashboard.component.html',
  styleUrls: ['./inspector-dashboard.component.scss']
})
export class InspectorDashboardComponent implements OnInit {

  /** =======================
   *   INSPECTOR INFO
   * ======================= */
userMail: string | null = null;
  inspectorCode: string | null = null; 
  /** =======================
   *   DASHBOARD STATS DATA
   * ======================= */
  stats = [
    { label: 'Scheduled Jobs', value: 4, icon: 'event', bg: 'linear-gradient(135deg, #42a5f5, #478ed1)' },
    { label: 'In Progress', value: 9, icon: 'hourglass_bottom', bg: 'linear-gradient(135deg, #ff9800, #f57c00)' },
    { label: 'Certificate QR', value: 1, icon: 'qr_code_2', bg: 'linear-gradient(135deg, #4caf50, #66bb6a)' },
    { label: 'Delivery', value: 0, icon: 'local_shipping', bg: 'linear-gradient(135deg, #ab47bc, #8e24aa)' },
    { label: 'Report Hub', value: 12, icon: 'assignment', bg: 'linear-gradient(135deg, #29b6f6, #0288d1)' },
    { label: 'Post Inspection', value: 5, icon: 'fact_check', bg: 'linear-gradient(135deg, #8bc34a, #689f38)' },
    { label: 'Document View', value: 15, icon: 'description', bg: 'linear-gradient(135deg, #ef5350, #e53935)' },
    { label: 'Analysis', value: 6, icon: 'analytics', bg: 'linear-gradient(135deg, #26a69a, #00796b)' }
  ];

  /** =======================
   *   ACTIVITY DATA
   * ======================= */
  activities = [
    { date: '22 Nov', message: 'Inspected Unit #32', time: '5 mins ago' },
    { date: '17 Nov', message: 'Certificate issued for Tower B', time: '15 mins ago' },
    { date: '15 Nov', message: 'Report updated for Site X', time: '30 mins ago' },
    { date: '12 Nov', message: 'Feedback received from Client Z', time: '1 hr ago' }
  ];

  inspectorData: any;

  constructor(private ngZone: NgZone, private api: ApiService) {} // ✅ Inject ApiService

  ngOnInit(): void {
     this.loaduserMail();
    // 🧠 Initialize charts
    this.ngZone.runOutsideAngular(() => {
      setTimeout(() => {
        this.initInspectionChart();
        this.initCompletionBarChart();
      }, 300);
    });

    // 🟢 Fetch backend data securely using Cognito token
    this.loadInspectorData();
  }
   loaduserMail() {
    const idToken = localStorage.getItem('idToken');
    if (idToken) {
      try {
        const decoded: any = jwtDecode(idToken);
        console.log('✅ Decoded ID Token:', decoded);

        // ✅ Extract email or username
        this.userMail = decoded.email || decoded['cognito:username'] || 'Unknown User';
      } catch (error) {
        console.error('❌ Error decoding token:', error);
        this.userMail = 'Invalid Token';
      }
    } else {
      console.warn('⚠️ No ID Token found — user might not be logged in.');
      this.userMail = 'Guest User';
    }
  }

  /** =======================
   *   FETCH DATA (via ApiService)
   * ======================= */
  loadInspectorData() {
    this.api.getInspectorData().subscribe({
      next: (res) => {
        console.log('✅ Inspector Data:', res);
        this.inspectorData = res;
      },
      error: (err) => {
        console.error('❌ API Error:', err);
      }
    });
  }

  /** =======================
   *   LINE CHART
   * ======================= */
  initInspectionChart() {
    const ctx = document.getElementById('inspectionChart') as HTMLCanvasElement;

    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        datasets: [
          {
            label: 'Inspections',
            data: [4, 7, 6, 9, 10, 12],
            borderColor: '#64b5f6',
            backgroundColor: 'rgba(100, 181, 246, 0.15)',
            borderWidth: 2,
            fill: true,
            tension: 0.4,
            pointRadius: 3,
            pointBackgroundColor: '#90caf9'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: {
            ticks: { color: '#b0bec5', font: { size: 12 } },
            grid: { color: 'rgba(255,255,255,0.05)' }
          },
          y: {
            ticks: { color: '#b0bec5', font: { size: 12 } },
            grid: { color: 'rgba(255,255,255,0.05)' }
          }
        }
      }
    });
  }

  /** =======================
   *   BAR CHART
   * ======================= */
  initCompletionBarChart() {
    const ctx = document.getElementById('completionBarChart') as HTMLCanvasElement;

    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Completed', 'Pending', 'In Progress'],
        datasets: [
          {
            label: 'Status',
            data: [75, 15, 10],
            backgroundColor: [
              'rgba(76, 175, 80, 0.85)',
              'rgba(255, 193, 7, 0.85)',
              'rgba(33, 150, 243, 0.85)'
            ],
            borderRadius: 8,
            borderSkipped: false,
            barThickness: 35,
            categoryPercentage: 0.6,
            barPercentage: 0.7
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#1a1e2d',
            titleColor: '#ffffff',
            bodyColor: '#b0bec5',
            borderColor: '#64b5f6',
            borderWidth: 1
          }
        },
        scales: {
          x: {
            ticks: {
              color: '#b0bec5',
              font: { size: 13, weight: 500 }
            },
            grid: { color: 'rgba(255,255,255,0.05)' }
          },
          y: {
            ticks: { color: '#b0bec5', stepSize: 20 },
            grid: { color: 'rgba(255,255,255,0.05)' },
            beginAtZero: true
          }
        }
      }
    });
  }

}
