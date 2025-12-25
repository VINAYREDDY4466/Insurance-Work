import { Injectable } from '@angular/core';
import complianceData from '../data/compliance-data.json';

@Injectable({
  providedIn: 'root'
})
export class ComplianceService {
  private data = complianceData;
  
  // Dummy data for compliance metrics
  getSolvencyCompliant(): boolean {
    return this.data.solvencyCompliant;
  }

  getIrdaiCompliant(): boolean {
    return this.data.irdaiCompliant;
  }

  getOutstandingRecovery(): number {
    return this.data.outstandingRecovery;
  }

  getTotalRecovery(): number {
    return this.data.totalRecovery;
  }

  getOutstandingPercentage(): number {
    const total = this.getTotalRecovery();
    const outstanding = this.getOutstandingRecovery();
    return total > 0 ? (outstanding / total) * 100 : 0;
  }

  getGeneratedDate(): Date {
    return new Date(); // Current date
  }

  // Convenience method to get all compliance data
  getAllCompliance() {
    return {
      solvencyCompliant: this.getSolvencyCompliant(),
      irdaiCompliant: this.getIrdaiCompliant(),
      outstandingRecovery: this.getOutstandingRecovery(),
      totalRecovery: this.getTotalRecovery(),
      outstandingPercentage: this.getOutstandingPercentage(),
      generatedDate: this.getGeneratedDate()
    };
  }
}

