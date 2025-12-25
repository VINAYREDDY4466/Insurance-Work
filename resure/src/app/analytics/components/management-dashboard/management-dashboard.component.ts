import { Component, OnInit } from '@angular/core';
import { AnalyticsService } from '../../services/analytics.service';
import { ComplianceService } from '../../services/compliance.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-management-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './management-dashboard.component.html',
  styleUrl: './management-dashboard.component.css'
})
export class ManagementDashboardComponent implements OnInit {
  analyticsData: any = {};
  complianceData: any = {};

  constructor(
    private analyticsService: AnalyticsService,
    private complianceService: ComplianceService
  ) {}

  ngOnInit(): void {
    this.analyticsData = this.analyticsService.getAllAnalytics();
    this.complianceData = this.complianceService.getAllCompliance();
  }

  formatCurrency(value: number): string {
    if (value >= 1000000000) {
      return `₹${(value / 1000000000).toFixed(2)}B`;
    } else if (value >= 1000000) {
      return `₹${(value / 1000000).toFixed(2)}M`;
    } else if (value >= 1000) {
      return `₹${(value / 1000).toFixed(2)}K`;
    }
    return `₹${value.toFixed(2)}`;
  }

  formatPercentage(value: number): string {
    return `${value.toFixed(2)}%`;
  }

  getComplianceStatus(value: boolean): string {
    return value ? 'YES' : 'NO';
  }

  getComplianceClass(value: boolean): string {
    return value ? 'compliant' : 'non-compliant';
  }

  calculateProfitability(): number {
    const premium = this.analyticsData.totalPremium;
    const claims = this.analyticsData.totalClaims;
    const recovered = this.analyticsData.recoveredClaims;
    return premium - claims + recovered;
  }
}

