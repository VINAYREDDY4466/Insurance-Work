import { Component } from '@angular/core';
import { AnalyticsDashboardComponent } from './analytics/components/analytics-dashboard/analytics-dashboard.component';
import { ComplianceReportComponent } from './analytics/components/compliance-report/compliance-report.component';
import { ManagementDashboardComponent } from './analytics/components/management-dashboard/management-dashboard.component';

@Component({
  selector: 'app-root',
  imports: [
    AnalyticsDashboardComponent,
    ComplianceReportComponent,
    ManagementDashboardComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  currentView: string = 'management';
  
  setView(view: string): void {
    this.currentView = view;
  }
}
