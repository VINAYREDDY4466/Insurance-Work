# Analytics Data Folder

This folder contains all the dummy/mock data used by the Reinsurance Analytics & Compliance module.

## Files

### analytics-data.json
Contains all analytics-related dummy data:
- `totalRisk`: Total risk exposure (500M)
- `cededRisk`: Risk transferred to reinsurers (200M)
- `totalPremium`: Total premium collected (45M)
- `totalClaims`: Total claims paid (18M)
- `recoveredClaims`: Claims recovered from reinsurers (7.2M)
- `treatyCapacity`: Total treaty capacity (250M)
- `premiumRate`: Premium rate percentage (0.09 = 9%)

**Calculated Values:**
- `retainedRisk` = totalRisk - cededRisk
- `lossRatio` = (totalClaims / totalPremium) * 100
- `reinsuredLossRatio` = (recoveredClaims / cededPremium) * 100
- `treatyUtilization` = (cededRisk / treatyCapacity) * 100

### compliance-data.json
Contains all compliance-related dummy data:
- `solvencyCompliant`: Solvency II compliance status (true/false)
- `irdaiCompliant`: IRDAI compliance status (true/false)
- `outstandingRecovery`: Outstanding recovery amount (2.5M)
- `totalRecovery`: Total recovery amount (10M)

**Calculated Values:**
- `outstandingPercentage` = (outstandingRecovery / totalRecovery) * 100
- `generatedDate`: Current date (generated dynamically)

## Usage

The services (`analytics.service.ts` and `compliance.service.ts`) import these JSON files directly and use the data to provide metrics to the components.

## Modifying Data

To change the dummy data values, simply edit the JSON files. The services will automatically use the updated values.

