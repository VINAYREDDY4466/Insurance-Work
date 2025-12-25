import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnalyticsDashboardComponent } from './components/analytics-dashboard/analytics-dashboard.component';
import { ComplianceReportComponent } from './components/compliance-report/compliance-report.component';
import { ManagementDashboardComponent } from './components/management-dashboard/management-dashboard.component';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    AnalyticsDashboardComponent,
    ComplianceReportComponent,
    ManagementDashboardComponent
  ],
  exports: [
    AnalyticsDashboardComponent,
    ComplianceReportComponent,
    ManagementDashboardComponent
  ]
})
export class AnalyticsModule { }

