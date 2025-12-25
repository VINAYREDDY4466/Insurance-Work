import { Component, OnInit } from '@angular/core';
import { AnalyticsService } from '../../services/analytics.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-analytics-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './analytics-dashboard.component.html',
  styleUrl: './analytics-dashboard.component.css'
})
export class AnalyticsDashboardComponent implements OnInit {
  analyticsData: any = {};

  constructor(private analyticsService: AnalyticsService) {}

  ngOnInit(): void {
    this.analyticsData = this.analyticsService.getAllAnalytics();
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
}

