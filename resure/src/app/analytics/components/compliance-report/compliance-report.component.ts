import { Component, OnInit } from '@angular/core';
import { ComplianceService } from '../../services/compliance.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-compliance-report',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './compliance-report.component.html',
  styleUrl: './compliance-report.component.css'
})
export class ComplianceReportComponent implements OnInit {
  complianceData: any = {};

  constructor(private complianceService: ComplianceService) {}

  ngOnInit(): void {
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

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  getComplianceStatus(value: boolean): string {
    return value ? 'YES' : 'NO';
  }

  getComplianceClass(value: boolean): string {
    return value ? 'compliant' : 'non-compliant';
  }
}

