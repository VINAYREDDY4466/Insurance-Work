import { Injectable } from '@angular/core';
import analyticsData from '../data/analytics-data.json';

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {
  private data = analyticsData;
  
  // Dummy data for analytics metrics
  getTotalRisk(): number {
    return this.data.totalRisk;
  }

  getCededRisk(): number {
    return this.data.cededRisk;
  }

  getRetainedRisk(): number {
    return this.getTotalRisk() - this.getCededRisk();
  }

  getTotalPremium(): number {
    return this.data.totalPremium;
  }

  getTotalClaims(): number {
    return this.data.totalClaims;
  }

  getRecoveredClaims(): number {
    return this.data.recoveredClaims;
  }

  getLossRatio(): number {
    const premium = this.getTotalPremium();
    const claims = this.getTotalClaims();
    return premium > 0 ? (claims / premium) * 100 : 0;
  }

  getReinsuredLossRatio(): number {
    const cededPremium = this.getCededRisk() * this.data.premiumRate;
    const recovered = this.getRecoveredClaims();
    return cededPremium > 0 ? (recovered / cededPremium) * 100 : 0;
  }

  getTreatyUtilization(): number {
    const totalCapacity = this.data.treatyCapacity;
    const utilized = this.getCededRisk();
    return totalCapacity > 0 ? (utilized / totalCapacity) * 100 : 0;
  }

  // Convenience method to get all analytics data
  getAllAnalytics() {
    return {
      totalRisk: this.getTotalRisk(),
      cededRisk: this.getCededRisk(),
      retainedRisk: this.getRetainedRisk(),
      totalPremium: this.getTotalPremium(),
      totalClaims: this.getTotalClaims(),
      recoveredClaims: this.getRecoveredClaims(),
      lossRatio: this.getLossRatio(),
      reinsuredLossRatio: this.getReinsuredLossRatio(),
      treatyUtilization: this.getTreatyUtilization()
    };
  }
}

