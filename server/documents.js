// Synthetic finance documents data - all fictional
export const documents = [
  // Policies
  {
    id: 'pol-001',
    category: 'policies',
    title: 'Fixed Asset Capitalization Policy',
    description: 'Guidelines for determining when expenditures should be capitalized as fixed assets versus expensed immediately',
    lastUpdated: '2024-01-15',
    tags: ['Fixed Assets', 'Controls'],
    accessLevel: 'Internal Only',
    versionHistory: [
      { version: 'v1.0', date: '2023-06-10', note: 'Initial policy draft and approval' },
      { version: 'v2.0', date: '2024-01-15', note: 'Updated capitalization thresholds and asset categories' }
    ],
    content: `# Fixed Asset Capitalization Policy

## Purpose
This policy establishes guidelines for capitalizing fixed assets to ensure consistent accounting treatment across the organization.

## Scope
Applies to all tangible assets with useful lives exceeding one year.

## Capitalization Threshold
- Individual items: $5,000 or more
- Bulk purchases: $10,000 or more in aggregate

## Asset Categories
1. **Buildings and Improvements**: Major structural additions or renovations
2. **Machinery and Equipment**: Production equipment, vehicles, office equipment
3. **Furniture and Fixtures**: Office furniture meeting threshold
4. **Computer Hardware**: Servers, workstations, network equipment
5. **Leasehold Improvements**: Tenant improvements to leased spaces

## Capitalized Costs
Include:
- Purchase price
- Sales taxes and duties
- Freight and delivery charges
- Installation and setup costs
- Professional fees directly attributable to acquisition

## Excluded Costs
Do not capitalize:
- Routine repairs and maintenance
- Training costs
- Operating supplies
- Software licensing (annual subscriptions)

## Approval Requirements
All capital expenditures require:
- Budget approval from Finance Director
- Detailed business justification
- Expected useful life documentation
- Depreciation method recommendation

## Review and Updates
This policy is reviewed annually and updated as needed to reflect changes in accounting standards and business needs.

**Effective Date**: January 1, 2024
**Next Review**: January 1, 2025`
  },
  {
    id: 'pol-002',
    category: 'policies',
    title: 'Expense Approval Policy',
    description: 'Authorization limits and approval workflow for business expenses and reimbursements',
    lastUpdated: '2024-02-20',
    tags: ['Expenses', 'Controls'],
    accessLevel: 'Internal Only',
    versionHistory: [
      { version: 'v1.0', date: '2023-08-05', note: 'Initial policy establishment' },
      { version: 'v1.1', date: '2023-11-20', note: 'Added travel expense guidelines' },
      { version: 'v2.0', date: '2024-02-20', note: 'Revised approval limits and updated per diem rates' }
    ],
    content: `# Expense Approval Policy

## Purpose
To establish clear authorization limits and approval processes for business expenses.

## Approval Limits
| Amount | Approver Required |
|--------|------------------|
| Up to $500 | Direct Manager |
| $501 - $5,000 | Department Director |
| $5,001 - $25,000 | VP Finance |
| Over $25,000 | CFO |

## Expense Categories

### Travel Expenses
- Airfare: Economy class for domestic, business class for international flights over 6 hours
- Hotels: Up to $200/night in major cities, $150/night elsewhere
- Meals: $75/day maximum per diem
- Ground transportation: Actual costs (receipts required)

### Entertainment Expenses
- Client entertainment: Up to $150 per person with business justification
- Team events: Pre-approved budget by HR and Finance
- Alcohol: Limited to reasonable amounts at business meals

### Office Supplies and Equipment
- Standard supplies: Manager approval
- Technology purchases: IT and Finance approval required
- Furniture: Facilities and Finance approval required

## Documentation Requirements
All expenses must include:
- Original itemized receipts
- Business purpose
- Names of attendees (for meals/entertainment)
- Project/cost center code

## Reimbursement Timeline
- Submit expense reports within 30 days
- Reimbursement processed within 10 business days of approval

## Non-Reimbursable Expenses
- Personal entertainment
- Fines and penalties
- Personal travel or errands
- Commuting costs to regular workplace

## Policy Violations
Violations may result in:
- Reimbursement denial
- Disciplinary action
- Termination of employment for serious breaches

**Effective Date**: February 1, 2024
**Policy Owner**: Finance Department`
  },
  {
    id: 'pol-003',
    category: 'policies',
    title: 'Revenue Recognition Policy',
    description: 'Standards for recognizing revenue in accordance with accounting principles and regulatory requirements',
    lastUpdated: '2024-01-10',
    tags: ['Reporting', 'Controls', 'Audit'],
    accessLevel: 'Restricted',
    versionHistory: [
      { version: 'v1.0', date: '2023-01-05', note: 'Initial revenue recognition standards' },
      { version: 'v2.0', date: '2024-01-10', note: 'Updated for new accounting standards compliance' }
    ],
    content: `# Revenue Recognition Policy

## Purpose
To ensure revenue is recognized in the correct accounting period in accordance with generally accepted accounting principles.

## General Principles
Revenue is recognized when:
1. Performance obligations are satisfied
2. Control is transferred to the customer
3. Collection is reasonably assured
4. Amount can be reliably measured

## Revenue Types

### Product Sales
- Recognized at point of delivery or shipment (based on shipping terms)
- FOB Shipping Point: Revenue recognized when goods leave warehouse
- FOB Destination: Revenue recognized when customer receives goods

### Service Revenue
- Recognized as services are performed
- For long-term contracts, use percentage-of-completion method
- Milestone-based recognition when applicable

### Subscription Revenue
- Recognized ratably over subscription period
- Deferred revenue recorded for advance payments
- Monthly recognition = Annual fee ÷ 12

### License Revenue
- Perpetual licenses: Recognized upon delivery
- Term licenses: Recognized over license period
- Maintenance and support: Deferred and recognized over service period

## Contract Considerations

### Multiple Element Arrangements
When contracts include multiple deliverables:
1. Identify separate performance obligations
2. Allocate transaction price to each obligation
3. Recognize revenue as each obligation is satisfied

### Variable Consideration
- Estimate variable amounts (discounts, rebates, refunds)
- Include in transaction price only to extent highly probable
- Update estimates each reporting period

## Documentation Requirements
- Signed customer agreements
- Proof of delivery or service completion
- Pricing approvals
- Payment terms documentation

## Returns and Allowances
- Estimate returns based on historical data
- Record provision at time of sale
- Adjust actual returns against provision

## Related Party Transactions
All related party revenue requires:
- Arm's length pricing documentation
- Special approval from CFO
- Enhanced disclosure in financial statements

**Effective Date**: January 1, 2024
**Next Review**: December 31, 2024`
  },
  {
    id: 'pol-004',
    category: 'policies',
    title: 'Accounts Payable Policy',
    description: 'Procedures for processing vendor invoices, payment terms, and maintaining vendor relationships',
    lastUpdated: '2024-03-05',
    tags: ['Expenses', 'Controls'],
    accessLevel: 'Internal Only',
    versionHistory: [
      { version: 'v1.0', date: '2023-05-15', note: 'Initial AP policy framework' },
      { version: 'v1.1', date: '2023-10-01', note: 'Added electronic payment procedures' },
      { version: 'v2.0', date: '2024-03-05', note: 'Enhanced vendor management and 1099 reporting requirements' }
    ],
    content: `# Accounts Payable Policy

## Purpose
To establish standardized processes for managing vendor invoices and payments efficiently and accurately.

## Invoice Processing

### Receipt and Review
1. All invoices sent to: ap@company.com
2. Must include:
   - Purchase order number (if applicable)
   - Invoice number and date
   - Detailed description of goods/services
   - Correct billing address and amount

### Three-Way Match
Before payment approval, verify:
- Purchase order
- Receiving documentation
- Vendor invoice

All three must agree on quantity, price, and terms.

### Non-PO Invoices
Require:
- Department manager approval
- Budget code verification
- Business justification

## Payment Terms

### Standard Terms
- Net 30 days from invoice date
- Early payment discounts evaluated case-by-case
- 2/10 Net 30: Take discount if cash flow permits

### Payment Methods
- ACH transfer (preferred)
- Wire transfer (international or urgent)
- Check (exceptions only)
- Credit card (small purchases under $1,000)

### Payment Schedule
- Weekly payment runs every Friday
- Month-end closing: Accelerated processing for accruals
- Urgent payments: Requires VP Finance approval

## Vendor Management

### New Vendor Setup
Required documentation:
- W-9 or W-8 form
- Certificate of Insurance (if applicable)
- Banking information for ACH
- Signed vendor agreement

### Vendor Master Maintenance
- Annual review of active vendors
- Remove inactive vendors (no activity in 2 years)
- Update banking information with signed authorization

### 1099 Reporting
- Track payments to 1099 vendors
- Issue 1099-NEC forms by January 31
- File with IRS by required deadline

## Controls and Segregation of Duties

### Separation of Responsibilities
- Invoice entry: AP Clerk
- Invoice approval: Department Manager
- Payment authorization: AP Manager
- Check signing: CFO or Controller

### Duplicate Payment Prevention
- System checks for duplicate invoice numbers
- Monthly vendor statement reconciliation
- Regular review of payment history

## Disputed Invoices
Process:
1. Document reason for dispute
2. Contact vendor within 10 days
3. Hold payment until resolved
4. Maintain dispute log

## Month-End Procedures
- Accrue for goods/services received but not invoiced
- Review aged AP report
- Prepare payment forecast
- Reconcile vendor statements

**Effective Date**: March 1, 2024
**Policy Owner**: Accounts Payable Manager`
  },

  // Procedures
  {
    id: 'proc-001',
    category: 'procedures',
    title: 'Month-End Close Procedure',
    description: 'Step-by-step process for completing monthly financial close activities and reporting',
    lastUpdated: '2024-02-28',
    tags: ['Month-End', 'Reporting'],
    accessLevel: 'Internal Only',
    versionHistory: [
      { version: 'v1.0', date: '2023-07-01', note: 'Initial close procedure documentation' },
      { version: 'v2.0', date: '2024-02-28', note: 'Streamlined timeline and added quality checks' }
    ],
    content: `# Month-End Close Procedure

## Overview
This procedure outlines the steps required to close the books each month and produce accurate financial statements within 5 business days.

## Timeline
| Day | Activity | Responsible Party |
|-----|----------|------------------|
| Day 1 | Preliminary close activities | All departments |
| Day 2-3 | Account reconciliations | Accounting team |
| Day 4 | Journal entries and adjustments | Controllers |
| Day 5 | Financial statement review | CFO |

## Day 1: Preliminary Activities

### Revenue Team
- [ ] Export all invoices from billing system
- [ ] Review unbilled revenue
- [ ] Record deferred revenue adjustments
- [ ] Update revenue recognition schedule

### Accounts Payable
- [ ] Process all vendor invoices received
- [ ] Accrue for goods/services received
- [ ] Review unmatched POs
- [ ] Prepare accrued expenses schedule

### Payroll
- [ ] Process final payroll for the month
- [ ] Record payroll accruals
- [ ] Update benefit liability accounts
- [ ] Reconcile payroll tax accounts

### Inventory (if applicable)
- [ ] Complete physical count or cycle count
- [ ] Adjust inventory to actual
- [ ] Calculate cost of goods sold
- [ ] Review inventory valuation

## Day 2-3: Reconciliations

### Bank Reconciliations
For each bank account:
1. Download bank statements
2. Clear outstanding checks and deposits
3. Record bank fees and interest
4. Investigate reconciling items over 30 days
5. Prepare reconciliation report

### Balance Sheet Accounts
Reconcile all accounts:
- Cash and cash equivalents
- Accounts receivable
- Prepaid expenses
- Fixed assets
- Accounts payable
- Accrued liabilities
- Debt and credit facilities
- Equity accounts

### Documentation Standards
Each reconciliation must include:
- Beginning balance
- Current period activity
- Ending balance
- Supporting documentation
- Preparer signature and date
- Reviewer signature and date

## Day 4: Adjusting Entries

### Standard Journal Entries
- Depreciation expense
- Amortization of intangibles
- Prepaid expense amortization
- Deferred revenue recognition
- Bad debt expense
- Inventory adjustments

### Accrual Entries
- Utilities (if not invoiced)
- Professional fees
- Interest expense
- Rent and lease expenses
- Warranty obligations

### Intercompany Eliminations (if applicable)
- Intercompany receivables/payables
- Intercompany revenue/expense
- Profit elimination on inventory

## Day 5: Review and Approval

### Financial Statement Preparation
- Income statement
- Balance sheet
- Statement of cash flows
- Notes and disclosures

### Management Review
1. Compare to budget
2. Analyze variances over 10%
3. Review key metrics and KPIs
4. Prepare variance explanations

### Final Approval
- Controller review and sign-off
- CFO final approval
- Distribution to management team

## Post-Close Activities

### Financial Analysis
- Trend analysis
- Ratio calculations
- Benchmark comparisons
- Commentary and insights

### Documentation Storage
- Save all reconciliations
- Archive supporting documents
- Update close checklist
- Document issues and improvements

## Controls and Quality Checks

### Mandatory Reviews
- All account reconciliations reviewed by supervisor
- Material journal entries approved by Controller
- Financial statements reviewed by CFO

### Common Issues Checklist
- [ ] All bank accounts reconciled
- [ ] No unreconciled GL accounts
- [ ] All reconciliations signed and dated
- [ ] Material adjustments explained
- [ ] Prior period adjustments identified
- [ ] Intercompany accounts in balance

## Continuous Improvement
- Document closing timeline issues
- Track time spent on each task
- Identify automation opportunities
- Review and update procedure quarterly

**Procedure Owner**: Corporate Controller
**Last Updated**: February 28, 2024
**Next Review**: May 31, 2024`
  },
  {
    id: 'proc-002',
    category: 'procedures',
    title: 'Fixed Asset Disposal Procedure',
    description: 'Process for retiring, selling, or disposing of fixed assets and recording gains or losses',
    lastUpdated: '2024-01-25',
    tags: ['Fixed Assets', 'Controls'],
    accessLevel: 'Internal Only',
    versionHistory: [
      { version: 'v1.0', date: '2023-06-15', note: 'Initial asset disposal procedure' },
      { version: 'v1.1', date: '2024-01-25', note: 'Added IT asset data security requirements' }
    ],
    content: `# Fixed Asset Disposal Procedure

## Purpose
To ensure proper authorization, documentation, and accounting for disposed fixed assets.

## Scope
Applies to all asset disposals including:
- Sales to third parties
- Trade-ins
- Retirements (scrapped/obsolete)
- Donations
- Assets lost or stolen

## Procedure Steps

### Step 1: Identify Asset for Disposal
Initiated by:
- Department manager
- Facilities team
- Asset management system flags

Required information:
- Asset tag number
- Asset description
- Reason for disposal
- Current location
- Estimated residual value

### Step 2: Obtain Approval

#### Approval Requirements
| Asset Value | Approver |
|-------------|----------|
| Under $10,000 | Department Director |
| $10,000 - $50,000 | VP Finance |
| Over $50,000 | CFO |

Approval form must include:
- Business justification
- Replacement plans (if applicable)
- Environmental considerations
- Data security requirements (IT assets)

### Step 3: Determine Disposal Method

#### Sale to Third Party
- Obtain at least 2 quotes (assets over $5,000)
- Use fair market value
- Document sale terms
- Prepare bill of sale

#### Trade-In
- Document trade-in value
- Compare to market value
- Ensure reflected in new purchase price
- Obtain dealer documentation

#### Retirement/Scrap
- Document condition
- Salvage value determination
- Disposal costs estimation
- Environmental compliance check

#### Donation
- Obtain fair market value appraisal
- Prepare donation receipt
- Ensure qualified charitable organization
- Document tax deduction support

### Step 4: Physical Disposal

#### IT Assets
Before disposal:
- Remove all data
- Perform secure wipe or destruction
- Remove all company markings
- Complete IT disposal checklist
- Document destruction certificate

#### Non-IT Assets
- Remove asset tags
- Remove company identification
- Document condition with photos
- Coordinate pickup or delivery
- Obtain disposal receipt

### Step 5: Accounting Treatment

#### Calculate Gain or Loss

Book Value = Original Cost - Accumulated Depreciation
Proceeds = Sale price - Disposal costs
Gain/Loss = Proceeds - Book Value


#### Journal Entry - Sale

Debit: Cash (proceeds)
Debit: Accumulated Depreciation
Debit/Credit: Loss/Gain on Disposal
Credit: Fixed Asset (original cost)


#### Journal Entry - Retirement

Debit: Accumulated Depreciation
Debit: Loss on Disposal
Credit: Fixed Asset (original cost)
Credit: Cash (disposal costs, if any)

### Step 6: Update Records

#### Fixed Asset Register
- Change status to "Disposed"
- Record disposal date
- Record disposal method
- Record proceeds/costs
- Attach supporting documentation

#### Asset Tracking System
- Remove from active inventory
- Update location to "Disposed"
- Link disposal documents
- Update depreciation schedule

#### Insurance
- Notify insurance company
- Update coverage and premiums
- Maintain records for claims period

### Step 7: Documentation Requirements

Maintain for each disposal:
- Disposal approval form
- Asset disposal checklist
- Photos of asset condition
- Bill of sale or disposal receipt
- Gain/loss calculation
- Journal entry
- Updated asset register

Retention period: 7 years

## Special Situations

### Assets Under Lease
- Review lease terms
- Notify lessor of intent
- Determine purchase option or return
- Coordinate return logistics
- Document lease-end condition

### Assets with Liens
- Identify all liens
- Obtain lien releases
- Coordinate with lenders
- Document clear title

### Stolen or Lost Assets
- File police report
- Document circumstances
- File insurance claim
- Write off at book value
- Review security procedures

## Controls

### Segregation of Duties
- Disposal initiation: Department manager
- Disposal approval: Finance management
- Physical disposal: Facilities or vendor
- Accounting entry: Fixed asset accountant
- Record update: Asset management

### Verification
- Monthly disposal report review
- Quarterly physical verification of disposals
- Annual audit of disposal procedures

## Environmental Compliance
- Follow EPA regulations
- Use certified disposal vendors
- Document hazardous material handling
- Maintain disposal certificates

**Procedure Owner**: Fixed Asset Manager
**Effective Date**: January 25, 2024`
  },
  {
    id: 'proc-003',
    category: 'procedures',
    title: 'Bank Reconciliation Procedure',
    description: 'Detailed steps for performing and reviewing monthly bank account reconciliations',
    lastUpdated: '2024-03-10',
    tags: ['Month-End', 'Controls'],
    accessLevel: 'Internal Only',
    versionHistory: [
      { version: 'v1.0', date: '2023-04-10', note: 'Initial bank reconciliation procedure' },
      { version: 'v2.0', date: '2024-03-10', note: 'Enhanced controls and updated electronic banking procedures' }
    ],
    content: `# Bank Reconciliation Procedure

## Purpose
To ensure all bank accounts are accurately reconciled monthly and discrepancies are identified and resolved promptly.

## Frequency
- Operating accounts: Monthly
- High-volume accounts: Weekly
- Payroll accounts: After each payroll run
- Investment accounts: Monthly

## Procedure

### Step 1: Preparation (Day 1 of month)

#### Gather Documentation
- Download bank statements for all accounts
- Export general ledger cash reports
- Collect prior month reconciliation
- Identify outstanding items from prior month

#### Initial Review
- Review bank statement for unusual activity
- Identify large or unexpected transactions
- Note bank fees, interest, or adjustments
- Check for NSF (non-sufficient funds) items

### Step 2: Import Bank Transactions

#### Electronic Import
- Download transactions in OFX or CSV format
- Import into accounting system
- Review import for errors
- Verify transaction count

#### Manual Import (if needed)
- Enter transactions not captured electronically
- Include date, description, and amount
- Note check numbers
- Categorize by type

### Step 3: Clear Transactions

#### Match Deposits
1. Compare bank deposits to GL cash receipts
2. Clear matching items
3. Identify timing differences
4. Note deposits in transit

#### Match Checks/Payments
1. Clear checks by check number
2. Match ACH and wire transfers
3. Match credit card payments
4. Identify outstanding checks

#### Electronic Payments
- Match EFT/ACH by transaction ID
- Match online bill payments
- Match point-of-sale transactions
- Clear automatic payments

### Step 4: Identify Reconciling Items

#### Deposits in Transit
Characteristics:
- Recorded in GL but not yet on bank statement
- Typically end-of-month deposits
- Should clear within 1-2 business days

Action:
- List each deposit with date and amount
- Verify deposit was made
- Follow up if not cleared in 3 days

#### Outstanding Checks
Characteristics:
- Issued and recorded but not yet presented
- Common for mailed checks
- May take several days to clear

Action:
- List by check number, date, payee, amount
- Review checks outstanding over 90 days
- Contact payee for checks over 180 days
- Consider voiding stale-dated checks

#### Bank Errors
Examples:
- Incorrect amounts
- Duplicate postings
- Transactions posted to wrong account

Action:
- Document error clearly
- Contact bank immediately
- Request written confirmation of correction
- Monitor for correction posting

#### GL Errors
Examples:
- Incorrect entry amounts
- Wrong account posting
- Duplicate entries
- Missing entries

Action:
- Document error
- Prepare correcting journal entry
- Obtain approval
- Post correction

### Step 5: Bank Charges and Interest

#### Record Bank Charges
- Service fees
- Wire transfer fees
- NSF fees
- Account maintenance charges

#### Record Interest Income
- Interest earned
- Note interest rate
- Allocate to proper period

#### Journal Entry Example

Debit: Bank Fees Expense         50.00
Credit: Cash - Operating Account         50.00
(To record monthly bank service charge)

Debit: Cash - Operating Account  25.00
Credit: Interest Income                  25.00
(To record interest earned)

### Step 6: Complete Reconciliation

#### Reconciliation Format

Bank Statement Balance           $XXX,XXX.XX
Add: Deposits in transit         $ XX,XXX.XX
Subtract: Outstanding checks     ($ X,XXX.XX)
Adjusted Bank Balance            $XXX,XXX.XX

GL Cash Balance                  $XXX,XXX.XX
Add: Bank interest/deposits      $     XX.XX
Subtract: Bank charges/NSF       ($     XX.XX)
Adjusted GL Balance              $XXX,XXX.XX

Difference (should be zero)      $      0.00

#### Verify Balances Match
- Adjusted bank balance = Adjusted GL balance
- Investigate any differences immediately
- Do not force reconciliation
- Document reason for any variance

### Step 7: Review and Approval

#### Preparer Responsibilities
- Complete reconciliation fully
- Explain all reconciling items
- Attach supporting documentation
- Sign and date reconciliation
- Submit for review within 5 days of month-end

#### Reviewer Responsibilities
- Verify mathematical accuracy
- Review reasonableness of reconciling items
- Check supporting documentation
- Confirm GL entries posted
- Sign and date approval
- Return if corrections needed

### Step 8: Documentation and Filing

#### Required Documentation
- Bank statement (all pages)
- Reconciliation worksheet
- Supporting schedules
- Journal entries
- Correspondence with bank
- Previous month reconciliation

#### Filing
- Maintain in secure location
- Organize by month and year
- Retain for 7 years
- Digital copies preferred

## Special Situations

### NSF Checks
1. Reverse original deposit entry
2. Charge fee to customer if applicable
3. Contact customer for payment
4. Follow up for collection

### Stop Payments
1. Document reason for stop payment
2. Obtain authorization
3. Contact bank to issue stop payment
4. Record stop payment fee
5. Follow up on reason for original payment

### Wire Transfers
1. Verify authorization
2. Confirm beneficiary details
3. Record immediately
4. Match to bank confirmation
5. Maintain wire transfer log

## Controls and Best Practices

### Segregation of Duties
- Reconciliation preparer ≠ Cash handler
- Reconciliation preparer ≠ Check signer
- Reviewer ≠ Preparer
- Bank statement recipient ≠ Cash handler

### Timeliness
- Complete within 5 business days of month-end
- Review within 2 days of preparation
- Resolve outstanding items within 30 days
- Escalate unresolved items to Controller

### Quality Standards
- Zero tolerance for math errors
- All reconciling items explained
- Supporting documentation attached
- Proper authorization obtained
- Timely resolution of discrepancies

## Troubleshooting

### Common Issues
| Issue | Solution |
|-------|----------|
| Cannot locate bank statement | Contact bank for duplicate |
| GL balance incorrect | Review and correct GL entries |
| Outstanding checks aging | Contact payees, consider void/reissue |
| Recurring reconciling items | Investigate root cause, implement fix |
| Large unexplained difference | Review all entries transaction by transaction |

**Procedure Owner**: Staff Accountant - Cash Management
**Last Updated**: March 10, 2024
**Next Review**: June 10, 2024`
  },
  {
    id: 'proc-004',
    category: 'procedures',
    title: 'Journal Entry Procedure',
    description: 'Standards for preparing, reviewing, and approving journal entries in the general ledger',
    lastUpdated: '2024-02-15',
    tags: ['Month-End', 'Controls'],
    accessLevel: 'Internal Only',
    versionHistory: [
      { version: 'v1.0', date: '2023-03-01', note: 'Initial journal entry standards' },
      { version: 'v1.1', date: '2023-09-15', note: 'Added materiality thresholds' },
      { version: 'v2.0', date: '2024-02-15', note: 'Updated approval workflows and documentation requirements' }
    ],
    content: `# Journal Entry Procedure

## Purpose
To establish consistent standards for creating, documenting, and approving journal entries.

## Scope
Applies to all journal entries including:
- Monthly recurring entries
- Adjusting entries
- Correcting entries
- Reclassification entries
- Accrual and deferral entries

## Entry Preparation

### Standard Format
Every journal entry must include:
- Entry number (auto-generated)
- Entry date
- Posting period
- Entry description (clear and concise)
- Account numbers and names
- Debit and credit amounts
- Preparer name and date
- Supporting documentation reference

### Naming Convention
Use descriptive names that indicate:
- Type of entry (e.g., "ACR" for accrual)
- Month/Period
- Brief description

Example: "JE-2024-03-ACR-Utilities"

### Entry Types

#### Recurring Entries
- Set up once, repeat monthly
- Review annually for accuracy
- Examples: depreciation, rent, loan interest

#### Non-Recurring Entries
- One-time adjustments
- Require detailed explanation
- Examples: error corrections, unusual transactions

#### Reversing Entries
- Automatically reverse in next period
- Used for accruals
- Flagged in system

## Documentation Requirements

### Minimum Documentation
- Calculation worksheet
- Source documents
- Business justification
- Prior period comparison (if applicable)

### Complex Entries
Additionally require:
- Detailed memo explaining transaction
- Accounting standard reference
- Alternative treatment consideration
- Financial statement impact analysis

### Supporting Documents Examples
- Vendor invoices
- Contracts or agreements
- Bank statements
- Reconciliations
- Email approvals
- Spreadsheet calculations

## Review and Approval

### Materiality Thresholds
| Entry Amount | Preparer | Approver |
|--------------|----------|----------|
| Under $10,000 | Staff Accountant | Senior Accountant |
| $10,000 - $100,000 | Senior Accountant | Controller |
| Over $100,000 | Controller | CFO |

### Review Checklist
Reviewer must verify:
- [ ] Entry balances (debits = credits)
- [ ] Account codes are correct
- [ ] Amounts are accurate
- [ ] Description is clear
- [ ] Supporting documents attached
- [ ] Calculations are correct
- [ ] Entry is in correct period
- [ ] Business purpose is reasonable

### Approval Process
1. Preparer submits entry with documentation
2. Reviewer examines for accuracy
3. Reviewer requests changes if needed
4. Approver provides final sign-off
5. Entry posted to GL
6. Documentation filed

## Common Entry Types

### Depreciation Entry

Debit: Depreciation Expense
Credit: Accumulated Depreciation
(To record monthly depreciation)


### Accrued Expenses

Debit: Expense Account
Credit: Accrued Liabilities
(To record expenses incurred but not yet paid)


### Prepaid Amortization

Debit: Expense Account
Credit: Prepaid Asset
(To recognize portion of prepaid expense)


### Deferred Revenue

Debit: Deferred Revenue
Credit: Revenue Account
(To recognize earned portion of advance payment)


### Reclassification

Debit: Correct Account
Credit: Incorrect Account
(To reclassify expense to proper account)


### Accrual Reversal

Debit: Accrued Liabilities
Credit: Expense Account
(To reverse previous month accrual)

## Error Corrections

### Within Same Period
- Create correcting entry
- Reference original entry number
- Explain error clearly

### Prior Period Errors
Material errors:
- Assess impact on prior statements
- Consider restatement if significant
- Disclose in current period notes

Immaterial errors:
- Correct in current period
- Document as prior period adjustment
- Note in reconciliation

### Never
- Delete or modify posted entries
- Post undocumented entries
- Use unclear descriptions
- Force entries to balance incorrectly

## Month-End Close Entries

### Standard Month-End Entries
1. Accrue unbilled revenue
2. Accrue expenses received but not invoiced
3. Record depreciation
4. Amortize prepaids
5. Recognize deferred revenue
6. Record bad debt expense
7. Adjust inventory (if applicable)
8. Record payroll accruals
9. Adjust tax accounts
10. Close temporary accounts (if year-end)

### Close Process
- Complete all entries by Day 4 of new month
- Review entries before posting
- Post in logical order
- Review trial balance for reasonableness
- Document any unusual items

## Quality Control

### Common Mistakes to Avoid
- Transposed numbers
- Wrong account selection
- Missing supporting docs
- Unclear descriptions
- Math errors
- Wrong period selection
- Unbalanced entries

### Monthly Review
Controller reviews:
- All entries over materiality threshold
- Random sample of smaller entries
- All manual entries
- All correcting entries
- Trend analysis of account balances

### Internal Audit
Periodic testing of:
- Approval compliance
- Documentation completeness
- Account coding accuracy
- Calculation accuracy
- Proper period posting

## System Controls

### Access Rights
- Entry preparation: Accounting staff
- Entry approval: Supervisors and above
- Posting rights: Limited to approvers
- Entry deletion: Restricted (Controller only)

### Automated Controls
- Balanced entry requirement
- Required field validation
- Duplicate entry prevention
- Account validity checking
- Budget checking (optional)

## Documentation Retention

### Storage
- Electronic storage preferred
- Organized by period and entry number
- Quick access for audits
- Backup copies maintained

### Retention Period
- Support documentation: 7 years
- Significant entries: Permanent
- Routine entries: 7 years
- Working papers: 7 years

## Training and Resources

### New Staff Training
- System navigation
- Entry preparation standards
- Documentation requirements
- Approval workflows
- Common entries overview

### Reference Materials
- Chart of accounts
- Entry templates
- Prior period examples
- Accounting policy manual
- Contact list for questions

**Procedure Owner**: Corporate Controller
**Last Updated**: February 15, 2024
**Next Review**: August 15, 2024`
  },

  // Close Checklists
  {
    id: 'check-001',
    category: 'close-checklists',
    title: 'Monthly Close Checklist',
    description: 'Comprehensive checklist of all tasks required to complete the monthly financial close',
    lastUpdated: '2024-03-01',
    tags: ['Month-End', 'Controls'],
    accessLevel: 'Internal Only',
    versionHistory: [
      { version: 'v1.0', date: '2023-07-05', note: 'Initial comprehensive close checklist' },
      { version: 'v2.0', date: '2024-03-01', note: 'Added post-close activities and continuous improvement section' }
    ],
    content: `# Monthly Close Checklist

## Instructions
- Complete all tasks in order
- Initial and date when complete
- Note any issues in comments section
- Submit to Controller by Day 5

---

## DAY 1: Preliminary Close Activities

### Revenue Recognition
- [ ] Export all invoices from billing system
- [ ] Review unbilled revenue schedule
- [ ] Record deferred revenue adjustments
- [ ] Update ARR/MRR tracking
- [ ] Verify revenue recognition policy compliance
- [ ] Review and approve unusual revenue items

**Responsible**: Revenue Accountant  
**Due**: End of Day 1  
**Completed**: __________ Initial: ____

### Accounts Payable
- [ ] Process all vendor invoices received
- [ ] Review unmatched purchase orders
- [ ] Prepare accrued expenses schedule
- [ ] Verify no invoices in holding
- [ ] Review AP aging report
- [ ] Code all invoices to proper accounts

**Responsible**: AP Clerk  
**Due**: End of Day 1  
**Completed**: __________ Initial: ____

### Payroll
- [ ] Process final payroll for the month
- [ ] Record payroll accruals (if needed)
- [ ] Update benefit liability accounts
- [ ] Reconcile payroll tax accounts
- [ ] Review labor distribution
- [ ] Submit payroll entries to GL

**Responsible**: Payroll Manager  
**Due**: End of Day 1  
**Completed**: __________ Initial: ____

### Inventory (if applicable)
- [ ] Complete physical or cycle count
- [ ] Adjust inventory to actual counts
- [ ] Calculate cost of goods sold
- [ ] Review inventory valuation
- [ ] Identify obsolete inventory
- [ ] Update standard costs (if month-end update)

**Responsible**: Inventory Manager  
**Due**: End of Day 1  
**Completed**: __________ Initial: ____

---

## DAY 2-3: Account Reconciliations

### Cash Accounts
- [ ] Reconcile all bank accounts
- [ ] Clear outstanding checks over 90 days
- [ ] Record bank fees and interest
- [ ] Investigate unusual reconciling items
- [ ] Update cash forecast
- [ ] Review cash position with Treasury

**Responsible**: Staff Accountant  
**Due**: End of Day 3  
**Completed**: __________ Initial: ____

### Accounts Receivable
- [ ] Age accounts receivable
- [ ] Review AR aging for collection issues
- [ ] Update allowance for doubtful accounts
- [ ] Reconcile AR subledger to GL
- [ ] Review credit memos and adjustments
- [ ] Follow up on past due accounts

**Responsible**: AR Manager  
**Due**: End of Day 3  
**Completed**: __________ Initial: ____

### Prepaid Expenses
- [ ] Review all prepaid accounts
- [ ] Calculate monthly amortization
- [ ] Record amortization entries
- [ ] Add new prepaid items
- [ ] Remove fully amortized items
- [ ] Update prepaid schedule

**Responsible**: Staff Accountant  
**Due**: End of Day 3  
**Completed**: __________ Initial: ____

### Fixed Assets
- [ ] Review additions for the month
- [ ] Verify assets placed in service
- [ ] Calculate monthly depreciation
- [ ] Record depreciation entry
- [ ] Update fixed asset register
- [ ] Review for impairment indicators

**Responsible**: Fixed Asset Accountant  
**Due**: End of Day 3  
**Completed**: __________ Initial: ____

### Other Assets
- [ ] Reconcile other current assets
- [ ] Reconcile long-term assets
- [ ] Review investments
- [ ] Update intangible asset amortization
- [ ] Review deposits and other receivables

**Responsible**: Senior Accountant  
**Due**: End of Day 3  
**Completed**: __________ Initial: ____

### Accounts Payable
- [ ] Reconcile AP subledger to GL
- [ ] Review AP aging report
- [ ] Verify all invoices processed
- [ ] Review credit memos
- [ ] Confirm accruals are complete
- [ ] Review vendor statements

**Responsible**: AP Manager  
**Due**: End of Day 3  
**Completed**: __________ Initial: ____

### Accrued Liabilities
- [ ] Review all accrual accounts
- [ ] Update utility accruals
- [ ] Review legal and professional fees accrual
- [ ] Update bonus and commission accruals
- [ ] Review rent and lease accruals
- [ ] Update warranty liability (if applicable)

**Responsible**: Senior Accountant  
**Due**: End of Day 3  
**Completed**: __________ Initial: ____

### Debt and Credit Facilities
- [ ] Reconcile all loan accounts
- [ ] Record interest expense/accrual
- [ ] Update debt schedule
- [ ] Verify compliance with covenants
- [ ] Review credit card accounts
- [ ] Update line of credit balance

**Responsible**: Treasury Analyst  
**Due**: End of Day 3  
**Completed**: __________ Initial: ____

### Equity
- [ ] Review equity transactions
- [ ] Record stock option activity
- [ ] Update cap table (if changes)
- [ ] Review retained earnings
- [ ] Record dividend payments (if any)
- [ ] Review equity account reconciliations

**Responsible**: Controller  
**Due**: End of Day 3  
**Completed**: __________ Initial: ____

---

## DAY 4: Adjusting Entries

### Standard Adjustments
- [ ] Depreciation expense
- [ ] Amortization of intangibles
- [ ] Prepaid expense amortization
- [ ] Deferred revenue recognition
- [ ] Bad debt expense
- [ ] Inventory adjustments

**Responsible**: Staff Accountant  
**Due**: Day 4 - 10 AM  
**Completed**: __________ Initial: ____

### Accruals
- [ ] Utility expenses
- [ ] Professional fees
- [ ] Interest expense
- [ ] Rent expense
- [ ] Commission expense
- [ ] Bonus accrual
- [ ] Vacation accrual

**Responsible**: Senior Accountant  
**Due**: Day 4 - 2 PM  
**Completed**: __________ Initial: ____

### Intercompany (if applicable)
- [ ] Reconcile intercompany accounts
- [ ] Eliminate intercompany transactions
- [ ] Record intercompany management fees
- [ ] Eliminate intercompany profit
- [ ] Prepare intercompany schedule

**Responsible**: Senior Accountant  
**Due**: Day 4 - 4 PM  
**Completed**: __________ Initial: ____

### Tax Accounts
- [ ] Review sales tax accounts
- [ ] Accrue income tax expense
- [ ] Update deferred tax accounts
- [ ] Review tax payments
- [ ] Prepare tax account reconciliations

**Responsible**: Tax Accountant  
**Due**: Day 4 - 4 PM  
**Completed**: __________ Initial: ____

---

## DAY 5: Financial Statements and Review

### Statement Preparation
- [ ] Generate trial balance
- [ ] Review for unusual balances
- [ ] Prepare income statement
- [ ] Prepare balance sheet
- [ ] Prepare statement of cash flows
- [ ] Prepare notes and disclosures

**Responsible**: Senior Accountant  
**Due**: Day 5 - 10 AM  
**Completed**: __________ Initial: ____

### Variance Analysis
- [ ] Compare actual to budget
- [ ] Analyze variances over 10%
- [ ] Prepare variance explanations
- [ ] Review key metrics (margins, ratios)
- [ ] Compare to prior year same month
- [ ] Prepare executive summary

**Responsible**: Controller  
**Due**: Day 5 - 2 PM  
**Completed**: __________ Initial: ____

### Quality Review
- [ ] Review all account reconciliations
- [ ] Verify all JEs approved
- [ ] Check for unreconciled accounts
- [ ] Review cash flow statement
- [ ] Confirm balance sheet balances
- [ ] Review footnotes and disclosures

**Responsible**: Controller  
**Due**: Day 5 - 4 PM  
**Completed**: __________ Initial: ____

### Final Approval
- [ ] Controller review complete
- [ ] CFO review complete
- [ ] Package financials for distribution
- [ ] Distribute to management team
- [ ] Update financial dashboard
- [ ] Archive close documentation

**Responsible**: CFO  
**Due**: Day 5 - 5 PM  
**Completed**: __________ Initial: ____

---

## Post-Close Activities

### Analysis and Reporting
- [ ] Complete trend analysis
- [ ] Update rolling forecasts
- [ ] Prepare board materials (if applicable)
- [ ] Update investor reporting (if applicable)
- [ ] File regulatory reports (if applicable)

**Responsible**: FP&A Team  
**Due**: Day 7  
**Completed**: __________ Initial: ____

### Documentation
- [ ] File all reconciliations
- [ ] Archive journal entries
- [ ] Store supporting documents
- [ ] Update close timeline tracker
- [ ] Document issues for improvement
- [ ] Update close checklist if needed

**Responsible**: Accounting Manager  
**Due**: Day 7  
**Completed**: __________ Initial: ____

---

## Issue Log

| Issue | Impact | Resolution | Responsible |
|-------|--------|------------|-------------|
| | | | |
| | | | |
| | | | |

---

## Sign-Off

**Prepared by**: _____________________ Date: __________

**Reviewed by**: _____________________ Date: __________

**Approved by**: _____________________ Date: __________

**Close Completed**: __________ (Date and Time)

---

**Checklist Owner**: Corporate Controller  
**Last Updated**: March 1, 2024  
**Next Review**: June 1, 2024`
  },
  {
    id: 'check-002',
    category: 'close-checklists',
    title: 'Depreciation Review Checklist',
    description: 'Quality control checklist for reviewing monthly depreciation calculations and fixed asset records',
    lastUpdated: '2024-02-20',
    tags: ['Month-End', 'Fixed Assets', 'Controls'],
    accessLevel: 'Internal Only',
    versionHistory: [
      { version: 'v1.0', date: '2023-06-20', note: 'Initial depreciation review checklist' },
      { version: 'v1.1', date: '2024-02-20', note: 'Added tax depreciation reconciliation section' }
    ],
    content: `# Depreciation Review Checklist

## Purpose
To ensure depreciation is calculated accurately and all fixed asset records are complete and correct.

## Frequency
Monthly, as part of month-end close

---

## Pre-Calculation Review

### Fixed Asset Register
- [ ] All new additions entered in system
- [ ] Asset descriptions complete and accurate
- [ ] Purchase dates verified
- [ ] Cost amounts verified to invoices
- [ ] Asset locations documented
- [ ] Asset tags assigned and recorded
- [ ] Responsible departments identified

**Reviewer**: _____________________ Date: __________

### Assets Placed in Service
- [ ] Review assets "in progress" status
- [ ] Verify assets ready for use
- [ ] Update status to "in service"
- [ ] Confirm placed-in-service dates
- [ ] Begin depreciation in correct month
- [ ] Document any delays

**Reviewer**: _____________________ Date: __________

### Disposals and Retirements
- [ ] All disposals entered in system
- [ ] Disposal dates accurate
- [ ] Disposal proceeds recorded
- [ ] Gain/loss calculated correctly
- [ ] Asset removed from active register
- [ ] Supporting documentation attached

**Reviewer**: _____________________ Date: __________

---

## Depreciation Calculation Review

### Asset Classifications
Review each asset class:

#### Buildings
- [ ] Verify useful life: 39 years (commercial)
- [ ] Confirm straight-line method
- [ ] Check salvage value (typically 10%)
- [ ] Review recent additions
- [ ] Confirm no residual depreciation

**Monthly Depreciation**: $__________ ✓ __________

#### Building Improvements
- [ ] Verify useful life: 15 years or lease term
- [ ] Confirm straight-line method
- [ ] Review improvement vs. repair classification
- [ ] Check placed-in-service dates

**Monthly Depreciation**: $__________ ✓ __________

#### Machinery and Equipment
- [ ] Verify useful life: 5-10 years
- [ ] Confirm depreciation method
- [ ] Review for obsolescence
- [ ] Check for impairment indicators

**Monthly Depreciation**: $__________ ✓ __________

#### Vehicles
- [ ] Verify useful life: 5 years
- [ ] Confirm method (200% DB or SL)
- [ ] Review mileage if applicable
- [ ] Check for trade-ins

**Monthly Depreciation**: $__________ ✓ __________

#### Furniture and Fixtures
- [ ] Verify useful life: 7 years
- [ ] Confirm straight-line method
- [ ] Review recent purchases
- [ ] Check for disposals

**Monthly Depreciation**: $__________ ✓ __________

#### Computer Equipment
- [ ] Verify useful life: 3-5 years
- [ ] Confirm method (typically SL)
- [ ] Review technology obsolescence
- [ ] Verify disposal tracking

**Monthly Depreciation**: $__________ ✓ __________

#### Software (capitalized)
- [ ] Verify useful life: 3-5 years
- [ ] Confirm straight-line method
- [ ] Review license types
- [ ] Check for version upgrades

**Monthly Depreciation**: $__________ ✓ __________

---

## Calculation Accuracy

### Formula Verification
For each major asset, verify:
- [ ] (Cost - Salvage Value) ÷ Useful Life = Annual Depreciation
- [ ] Annual Depreciation ÷ 12 = Monthly Depreciation
- [ ] Check sample calculations manually
- [ ] Verify system calculations match manual test

### Mid-Month Convention
- [ ] Assets purchased 1st-15th: Full month depreciation
- [ ] Assets purchased 16th-31st: No depreciation current month
- [ ] Verify convention applied consistently
- [ ] Check system settings

### Partial Year Calculation
For new assets:
- [ ] Months in service calculated correctly
- [ ] Pro-rata depreciation accurate
- [ ] No double depreciation on first month
- [ ] Disposal partial month correct

---

## Depreciation Summary Review

### Current Month Totals
| Category | # of Assets | Cost | Accum Depr | Current Depr | Book Value |
|----------|-------------|------|------------|--------------|------------|
| Buildings | | | | | |
| Improvements | | | | | |
| Machinery | | | | | |
| Vehicles | | | | | |
| Furniture | | | | | |
| Computers | | | | | |
| Software | | | | | |
| **Total** | | | | | |

### Month-over-Month Comparison
- [ ] Current month vs. prior month variance: ______%
- [ ] Variance explanation documented
- [ ] Unusual changes investigated
- [ ] New asset impact quantified
- [ ] Disposal impact quantified

### Year-to-Date Review
- [ ] YTD depreciation agrees to budget: ______%
- [ ] Significant variances explained
- [ ] Trending reviewed
- [ ] Forecast updated if needed

---

## Special Situations

### Fully Depreciated Assets
- [ ] List all fully depreciated assets
- [ ] Verify assets still in use
- [ ] Check for continued business use
- [ ] Consider disposal of unused assets
- [ ] Maintain in register at $1 or zero

**Number of fully depreciated assets**: __________

### Assets Under Construction
- [ ] Review construction-in-progress account
- [ ] Verify no depreciation recorded
- [ ] Check for completed projects
- [ ] Transfer completed assets to proper class
- [ ] Begin depreciation when placed in service

**CIP Balance**: $__________ ✓ __________

### Impaired Assets
- [ ] Review for indicators of impairment
- [ ] Test recoverability if indicators present
- [ ] Calculate impairment loss if needed
- [ ] Record impairment charge
- [ ] Adjust depreciation going forward

**Impairment charges (if any)**: $__________

### Leased Assets
- [ ] Identify right-of-use assets
- [ ] Verify amortization period (lease term)
- [ ] Confirm straight-line amortization
- [ ] Reconcile to lease liability
- [ ] Check for lease modifications

**ROU Asset Amortization**: $__________ ✓ __________

---

## Journal Entry Review

### Depreciation Entry

Debit: Depreciation Expense           $__________
Credit: Accumulated Depreciation                 $__________
(To record monthly depreciation)

**Verification**:
- [ ] Amount agrees to depreciation summary
- [ ] Posted to correct period
- [ ] Account codes correct
- [ ] Supporting schedule attached
- [ ] Approved by appropriate level

**Entry Number**: __________ Posted: ✓ __________

---

## Reconciliation to General Ledger

### Fixed Asset Accounts
| Account | Register Balance | GL Balance | Variance | Explanation |
|---------|------------------|------------|----------|-------------|
| Buildings | | | | |
| Improvements | | | | |
| Machinery | | | | |
| Vehicles | | | | |
| Furniture | | | | |
| Computers | | | | |
| Software | | | | |
| CIP | | | | |

**All variances resolved**: ✓ __________

### Accumulated Depreciation
| Account | Calculated | GL Balance | Variance | Explanation |
|---------|-----------|------------|----------|-------------|
| Buildings | | | | |
| Improvements | | | | |
| Machinery | | | | |
| Vehicles | | | | |
| Furniture | | | | |
| Computers | | | | |
| Software | | | | |

**All variances resolved**: ✓ __________

---

## Supporting Documentation

### Required Attachments
- [ ] Depreciation summary report
- [ ] Detailed asset listing
- [ ] New asset support (invoices)
- [ ] Disposal documentation
- [ ] Journal entry
- [ ] Reconciliation to GL
- [ ] Prior month comparison
- [ ] Variance explanations

---

## Tax Depreciation (if applicable)

### Book-Tax Differences
- [ ] Identify assets with different book/tax lives
- [ ] Calculate tax depreciation separately
- [ ] Maintain tax depreciation schedule
- [ ] Update deferred tax calculation
- [ ] Document temporary differences

**Tax Depreciation**: $__________ vs. Book: $__________

---

## Quality Control

### Common Errors to Check
- [ ] No duplicate asset numbers
- [ ] No negative depreciation
- [ ] No depreciation on land
- [ ] No depreciation on CIP
- [ ] Useful lives within policy ranges
- [ ] Salvage values reasonable
- [ ] All additions have support
- [ ] All disposals approved

### Sample Testing
- [ ] Test 10 large asset calculations manually
- [ ] Verify 5 recent additions
- [ ] Review 3 recent disposals
- [ ] Check 5 fully depreciated assets
- [ ] All samples accurate: ✓ __________

---

## Final Sign-Off

**Prepared by**: _____________________ Date: __________
*Fixed Asset Accountant*

**Reviewed by**: _____________________ Date: __________
*Senior Accountant*

**Approved by**: _____________________ Date: __________
*Controller*

**Month/Year**: __________

**Total Depreciation Expense**: $__________

**Issues Identified**: ___ None ___ See attached

---

## Continuous Improvement

### Process Notes
Document any issues encountered:
- 
- 
- 

Suggested improvements:
- 
- 
- 

**Checklist Owner**: Fixed Asset Accountant  
**Last Updated**: February 20, 2024  
**Next Review**: May 20, 2024`
  },
  {
    id: 'check-003',
    category: 'close-checklists',
    title: 'Revenue Recognition Checklist',
    description: 'Controls checklist to ensure revenue is recognized properly and in compliance with accounting standards',
    lastUpdated: '2024-03-05',
    tags: ['Month-End', 'Reporting', 'Controls'],
    accessLevel: 'Restricted',
    versionHistory: [
      { version: 'v1.0', date: '2023-01-10', note: 'Initial revenue recognition checklist' },
      { version: 'v2.0', date: '2024-03-05', note: 'Updated for new accounting standards and added variable consideration guidance' }
    ],
    content: `# Revenue Recognition Checklist

## Purpose
To ensure revenue is recognized in accordance with accounting standards and company policy.

## Frequency
Monthly, as part of month-end close

---

## Step 1: Contract Review

### New Contracts
For all new customer contracts this month:
- [ ] Contract signed by authorized parties
- [ ] Payment terms documented
- [ ] Deliverables clearly defined
- [ ] Performance obligations identified
- [ ] Transaction price determined
- [ ] Variable consideration estimated
- [ ] Contract entered in system

**Number of new contracts**: __________

**Reviewed by**: _____________________ Date: __________

### Contract Modifications
- [ ] All amendments documented
- [ ] Impact on revenue timing assessed
- [ ] System updated with changes
- [ ] Additional obligations identified
- [ ] Price changes reflected
- [ ] Approval obtained for modifications

**Number of modifications**: __________

**Reviewed by**: _____________________ Date: __________

---

## Step 2: Performance Obligations

### Identification
For each contract, identify:
- [ ] Distinct goods or services
- [ ] Separate performance obligations
- [ ] Standalone selling prices
- [ ] Allocation of transaction price
- [ ] Satisfaction timing (point vs. over time)

### Satisfaction Review
- [ ] Determine when control transfers
- [ ] Identify completion/delivery milestones
- [ ] Review progress toward completion
- [ ] Measure percentage complete (if applicable)
- [ ] Document satisfaction evidence

---

## Step 3: Product Revenue

### Sales Orders
- [ ] All shipped orders reviewed
- [ ] Shipping documentation obtained
- [ ] FOB terms confirmed
- [ ] Revenue recognized per shipping terms
- [ ] No consignment shipments included
- [ ] Returns reserve updated

**Units shipped**: __________
**Revenue recognized**: $__________

**Reviewed by**: _____________________ Date: __________

### Bill and Hold Arrangements
If applicable:
- [ ] Customer requested arrangement
- [ ] Substantive business purpose exists
- [ ] Goods segregated and ready
- [ ] No right to redirect to other customers
- [ ] Delivery schedule reasonable
- [ ] Revenue recognition appropriate

**Bill and hold revenue**: $__________

---

## Step 4: Service Revenue

### Completed Services
- [ ] Services completion documented
- [ ] Customer acceptance obtained (if required)
- [ ] Hours/effort tracked
- [ ] No material obligations remaining
- [ ] Revenue recognized upon completion

**Service revenue - completed**: $__________

### Services in Progress
- [ ] Percentage of completion calculated
- [ ] Based on costs incurred or milestones
- [ ] Progress documented
- [ ] Estimates reviewed for reasonableness
- [ ] Revenue recognized proportionately

**Service revenue - in progress**: $__________

**Reviewed by**: _____________________ Date: __________

---

## Step 5: Subscription Revenue

### Monthly Recognition
- [ ] Active subscriptions identified
- [ ] Monthly amounts calculated
- [ ] Deferred revenue reduced appropriately
- [ ] New subscriptions recorded
- [ ] Cancelled subscriptions stopped
- [ ] Upgrade/downgrade adjustments made

**Subscription revenue**: $__________

### Deferred Revenue
- [ ] Beginning balance verified
- [ ] New deferrals added
- [ ] Current month recognition deducted
- [ ] Ending balance reconciled
- [ ] Aging analyzed (current vs. long-term)

| | Amount |
|--------------------------|------------|
| Beginning balance | $__________ |
| Plus: New deferrals | $__________ |
| Less: Current recognition | $__________ |
| Ending balance | $__________ |

**Reconciled**: ✓ __________ By: __________

---

## Step 6: License Revenue

### Perpetual Licenses
- [ ] Delivery confirmed
- [ ] No future obligations (except maintenance)
- [ ] Payment terms standard
- [ ] Revenue recognized at delivery
- [ ] Maintenance separately identified

**License revenue**: $__________

### Term Licenses
- [ ] License period identified
- [ ] Revenue deferred over term
- [ ] Monthly recognition calculated
- [ ] Expirations tracked
- [ ] Renewals processed

**Term license revenue**: $__________

**Reviewed by**: _____________________ Date: __________

---

## Step 7: Maintenance and Support

### Maintenance Contracts
- [ ] All active contracts identified
- [ ] Contract periods noted
- [ ] Monthly revenue calculated
- [ ] Deferred maintenance reconciled
- [ ] Renewals processed timely
- [ ] Expirations documented

**Maintenance revenue**: $__________

### Support Revenue
- [ ] Incidents/tickets tracked
- [ ] Support hours logged
- [ ] Revenue per plan/contract
- [ ] Overage billing calculated
- [ ] Recognition timing verified

**Support revenue**: $__________

---

## Step 8: Multiple Element Arrangements

### Element Identification
- [ ] All deliverables listed
- [ ] Standalone values determined
- [ ] Relative selling price allocation
- [ ] Recognition timing for each element
- [ ] Contingent elements identified

### Allocation Review
| Element | Standalone Price | % | Allocated Amount | Recognition |
|---------|------------------|-----|------------------|-------------|
| | | | | |
| | | | | |
| | | | | |
| **Total** | | 100% | | |

**Reviewed by**: _____________________ Date: __________

---

## Step 9: Variable Consideration

### Estimates
- [ ] Discounts estimated
- [ ] Rebates calculated
- [ ] Returns reserve updated
- [ ] Sales incentives accrued
- [ ] Price concessions evaluated
- [ ] Constraint applied (recognize only if highly probable)

**Revenue reduction for variable consideration**: $__________

### Returns Reserve
| | Amount |
|--------------------------|------------|
| Beginning balance | $__________ |
| Plus: Current provision | $__________ |
| Less: Actual returns | $__________ |
| Ending balance | $__________ |

**Return rate**: _____% (actual) vs. _____% (expected)

**Reviewed by**: _____________________ Date: __________

---

## Step 10: Unbilled Revenue (Accrued Revenue)

### Work Performed but Not Invoiced
- [ ] All unbilled work identified
- [ ] Percentage complete calculated
- [ ] Revenue amount determined
- [ ] Accrual entry prepared
- [ ] Supporting documentation attached
- [ ] Expected invoice date noted

**Unbilled revenue**: $__________

### Aging Analysis
| Age | Amount | Expected Invoice Date |
|-----------|------------|---------------------|
| Current | | |
| 1-30 days | | |
| 31-60 days | | |
| Over 60 days | | |

**Reviewed by**: _____________________ Date: __________

---

## Step 11: Deferred Revenue Reconciliation

### Schedule
| Contract/Customer | Beginning | Additions | Recognition | Ending |
|------------------|-----------|-----------|-------------|---------|
| | | | | |
| | | | | |
| | | | | |
| **Total** | | | | |

### Reconciliation to GL
- [ ] Deferred revenue schedule balance: $__________
- [ ] General ledger balance: $__________
- [ ] Variance: $__________
- [ ] Variance explained and resolved

**Reconciled by**: _____________________ Date: __________

---

## Step 12: Revenue by Category

### Monthly Summary
| Category | Current Month | Prior Month | Variance | Variance % |
|----------|---------------|-------------|----------|-----------|
| Product sales | | | | |
| Service revenue | | | | |
| Subscription | | | | |
| License | | | | |
| Maintenance | | | | |
| Other | | | | |
| **Total** | | | | |

### Variance Analysis
Explain variances over 10%:
- 
- 
- 

---

## Step 13: Revenue Quality Review

### Completeness
- [ ] All invoices issued are included
- [ ] All delivered products recognized
- [ ] All completed services recognized
- [ ] No revenue leakage identified
- [ ] All systems reconciled

### Accuracy
- [ ] Pricing verified to contracts
- [ ] Calculations spot-checked
- [ ] System-generated amounts reviewed
- [ ] Manual entries verified
- [ ] Tax calculations correct

### Cutoff
- [ ] All June activity in June (example)
- [ ] No July activity in June
- [ ] Shipping cutoff correct
- [ ] Service completion dates accurate
- [ ] No premature recognition

**Reviewed by**: _____________________ Date: __________

---

## Step 14: Related Party Revenue

### Identification
- [ ] All related party transactions identified
- [ ] Arm's length pricing verified
- [ ] Special approval obtained
- [ ] Disclosure requirements noted
- [ ] Intercompany eliminations (if consolidated)

**Related party revenue**: $__________

---

## Step 15: Disclosures and Documentation

### Financial Statement Disclosures
- [ ] Disaggregation of revenue prepared
- [ ] Contract balances disclosed
- [ ] Performance obligations described
- [ ] Significant judgments documented
- [ ] Practical expedients noted

### Supporting Documentation
- [ ] Revenue summary report
- [ ] Deferred revenue schedule
- [ ] Unbilled revenue schedule
- [ ] Returns and allowances analysis
- [ ] Contract summaries
- [ ] Journal entries
- [ ] Reconciliations

**Documentation complete**: ✓ __________

---

## Step 16: Journal Entries

### Standard Revenue Entry

Debit: Accounts Receivable          $__________
Credit: Revenue                                $__________
(To record revenue for the month)


### Deferred Revenue Entry

Debit: Cash/AR                      $__________
Credit: Deferred Revenue                       $__________
(To record advance payment)

Debit: Deferred Revenue             $__________
Credit: Revenue                                $__________
(To recognize earned revenue)


### Unbilled Revenue Entry

Debit: Unbilled Revenue (Asset)     $__________
Credit: Revenue                                $__________
(To accrue revenue for work performed)

**All entries approved**: ✓ __________ By: __________

---

## Step 17: Compliance Review

### Accounting Standards
- [ ] ASC 606 / IFRS 15 requirements met
- [ ] Five-step model applied
- [ ] Disclosure requirements satisfied
- [ ] Policy consistently applied
- [ ] Changes in estimates documented

### Internal Policy
- [ ] Company policy followed
- [ ] Approval requirements met
- [ ] Documentation standards satisfied
- [ ] System controls operating
- [ ] Exceptions documented and approved

**Compliance confirmed**: ✓ __________ By: __________

---

## Final Sign-Off

**Prepared by**: _____________________ Date: __________
*Revenue Accountant*

**Reviewed by**: _____________________ Date: __________
*Senior Accountant*

**Approved by**: _____________________ Date: __________
*Controller*

**Month/Year**: __________

**Total Revenue Recognized**: $__________

**Issues Identified**: ___ None ___ See attached

---

## Notes and Comments

Document any unusual items or issues:
- 
- 
- 

**Checklist Owner**: Revenue Accountant  
**Last Updated**: March 5, 2024  
**Next Review**: June 5, 2024`
  },

  // Audit Workpapers
  {
    id: 'audit-001',
    category: 'audit-workpapers',
    title: 'Account Reconciliation Workpaper',
    description: 'Standard template for documenting balance sheet account reconciliations for internal and external audit',
    lastUpdated: '2024-02-10',
    tags: ['Audit', 'Controls', 'Month-End'],
    accessLevel: 'Restricted',
    versionHistory: [
      { version: 'v1.0', date: '2023-02-01', note: 'Initial audit workpaper template' },
      { version: 'v2.0', date: '2024-02-10', note: 'Enhanced documentation requirements and added risk assessment section' }
    ],
    content: `# Account Reconciliation Workpaper

## Workpaper Information
**Company**: _____________________________
**Account Name**: _____________________________
**Account Number**: _____________________________
**Period Ending**: _____________________________
**Prepared by**: _____________________ Date: __________
**Reviewed by**: _____________________ Date: __________

---

## Purpose
To reconcile the general ledger account balance to supporting documentation and explain all reconciling items.

---

## Section 1: Account Balance

### General Ledger Balance
| Description | Amount |
|-------------|---------|
| Beginning balance (prior month) | $__________ |
| Current period debits | $__________ |
| Current period credits | $__________ |
| **Ending balance (GL)** | **$__________** |

### Source Documentation
- [ ] General ledger detail attached
- [ ] Transaction listing reviewed
- [ ] Unusual items investigated
- [ ] All entries have support

---

## Section 2: Supporting Documentation Balance

### Primary Source
**Type**: ___ Bank statement ___ Subledger ___ Third party confirmation ___ Other: __________

| Description | Amount |
|-------------|---------|
| Supporting document balance | $__________ |
| Reconciling item #1: __________ | $__________ |
| Reconciling item #2: __________ | $__________ |
| Reconciling item #3: __________ | $__________ |
| Reconciling item #4: __________ | $__________ |
| **Adjusted balance** | **$__________** |

---

## Section 3: Reconciling Items Detail

### Item #1
**Description**: _______________________________________________
**Amount**: $__________
**Type**: ___ Timing difference ___ Error ___ Other: __________
**Age**: ___ Current ___ 1-30 days ___ 31-60 days ___ Over 60 days
**Expected resolution**: _______________________________________________
**Action required**: _______________________________________________

### Item #2
**Description**: _______________________________________________
**Amount**: $__________
**Type**: ___ Timing difference ___ Error ___ Other: __________
**Age**: ___ Current ___ 1-30 days ___ 31-60 days ___ Over 60 days
**Expected resolution**: _______________________________________________
**Action required**: _______________________________________________

### Item #3
**Description**: _______________________________________________
**Amount**: $__________
**Type**: ___ Timing difference ___ Error ___ Other: __________
**Age**: ___ Current ___ 1-30 days ___ 31-60 days ___ Over 60 days
**Expected resolution**: _______________________________________________
**Action required**: _______________________________________________

---

## Section 4: Aging of Reconciling Items

| Age Bucket | Number of Items | Total Amount | % of Total |
|------------|----------------|--------------|-----------|
| Current month | | $__________ | ____% |
| 1-30 days | | $__________ | ____% |
| 31-60 days | | $__________ | ____% |
| 61-90 days | | $__________ | ____% |
| Over 90 days | | $__________ | ____% |
| **Total** | | **$__________** | **100%** |

### Items Over 90 Days
Explanation for items outstanding over 90 days:
_______________________________________________
_______________________________________________
_______________________________________________

---

## Section 5: Reconciliation Format

### Standard Reconciliation

General Ledger Balance                           $__________

Add: Items on support, not in GL
    _______________________________              $__________
    _______________________________              $__________

Subtract: Items in GL, not on support
    _______________________________             ($__________)
    _______________________________             ($__________)

Adjusted GL Balance                              $__________

Supporting Documentation Balance                 $__________

Difference (should be zero)                      $__________

---

## Section 6: Activity Analysis

### Current Period Activity
| Date | Description | Reference | Debit | Credit |
|------|-------------|-----------|-------|--------|
| | | | | |
| | | | | |
| | | | | |
| **Total** | | | **$__________** | **$__________** |

### Unusual or Large Items
Explain any unusual transactions or amounts over $__________:
- 
- 
- 

---

## Section 7: Prior Period Comparison

### Balance Comparison
| | Current Period | Prior Period | Variance | Variance % |
|----------|----------------|--------------|----------|-----------|
| Account balance | $__________ | $__________ | $__________ | ____% |

### Variance Explanation
If variance is greater than 10%, explain:
_______________________________________________
_______________________________________________
_______________________________________________

---

## Section 8: Reasonableness Tests

### Analytical Procedures
- [ ] Balance compared to budget: $__________
- [ ] Balance trend analyzed (increasing/decreasing)
- [ ] Balance reasonable based on business activity
- [ ] Balance consistent with related accounts
- [ ] Ratio analysis performed (if applicable)

### Expected Balance Calculation
If applicable, calculate expected balance:

Expected balance based on [methodology]:        $__________
Actual balance:                                 $__________
Difference:                                     $__________
Difference explanation:
_______________________________________________

---

## Section 9: Errors and Adjustments

### Errors Identified
| Description | Amount | Correcting Entry # | Status |
|-------------|--------|-------------------|---------|
| | $__________ | | ___ Posted ___ Pending |
| | $__________ | | ___ Posted ___ Pending |
| | $__________ | | ___ Posted ___ Pending |

### Adjustment Summary
- [ ] All errors corrected
- [ ] Journal entries prepared and approved
- [ ] Entries posted to current period
- [ ] Entries reflected in this reconciliation
- [ ] Material prior period errors reported

**Total adjustments**: $__________

---

## Section 10: Related Accounts

### Linked Accounts
List related accounts that should be considered:
1. Account: __________ Balance: $__________ Reconciled: ✓ __________
2. Account: __________ Balance: $__________ Reconciled: ✓ __________
3. Account: __________ Balance: $__________ Reconciled: ✓ __________

### Cross-References
- [ ] Related accounts reviewed
- [ ] Intercompany accounts in balance (if applicable)
- [ ] Contra accounts agree
- [ ] Offset entries verified

---

## Section 11: Supporting Documentation

### Attached Documents
- [ ] General ledger detail report
- [ ] Supporting documentation (statement, subledger, etc.)
- [ ] Reconciling item support
- [ ] Prior period reconciliation
- [ ] Correspondence related to reconciling items
- [ ] Journal entry support
- [ ] Other: __________

### Documentation Quality
- [ ] All documents legible
- [ ] All documents complete
- [ ] Source clearly identified
- [ ] Dates visible and correct

---

## Section 12: Controls and Compliance

### Account Controls
- [ ] Proper authorization for transactions
- [ ] Segregation of duties maintained
- [ ] Supporting documentation required
- [ ] Timely reconciliation completed
- [ ] Supervisory review performed

### Compliance
- [ ] Company policy followed
- [ ] Accounting standards applied
- [ ] Regulatory requirements met (if applicable)
- [ ] Tax considerations noted (if applicable)

---

## Section 13: Conclusion and Sign-Off

### Preparer Conclusion
Based on my reconciliation:
- [ ] Account balance is accurate
- [ ] All reconciling items are valid
- [ ] No material errors identified
- [ ] Recommendations: __________________________________________

**Prepared by**: _____________________ Date: __________ Time: __________

### Reviewer Conclusion
Based on my review:
- [ ] Reconciliation is complete and accurate
- [ ] Supporting documentation is adequate
- [ ] Reconciling items are properly explained
- [ ] Account balance is fairly stated
- [ ] Issues noted: __________________________________________

**Reviewed by**: _____________________ Date: __________ Time: __________

### Approval
- [ ] Reconciliation approved
- [ ] Ready for audit
- [ ] Issues to be resolved: __________________________________________

**Approved by**: _____________________ Date: __________ Time: __________

---

## Section 14: Audit Trail

### Prior Period Follow-Up
Reconciling items from prior period:
| Description | Prior Amount | Current Status | Current Amount |
|-------------|--------------|----------------|---------------|
| | $__________ | ___ Resolved ___ Outstanding | $__________ |
| | $__________ | ___ Resolved ___ Outstanding | $__________ |

### Current Period Outstanding Items
Items to follow up next month:
| Description | Amount | Expected Resolution |
|-------------|---------|-------------------|
| | $__________ | |
| | $__________ | |

---

## Section 15: Notes and Comments

### Additional Information
Document any additional context, issues, or observations:

_______________________________________________
_______________________________________________
_______________________________________________
_______________________________________________
_______________________________________________

### Process Improvement Suggestions
_______________________________________________
_______________________________________________
_______________________________________________

---

## Workpaper Index
**Workpaper Reference**: __________
**Filed in**: __________
**Related Workpapers**: __________

---

**Workpaper Template Owner**: Corporate Controller
**Template Version**: 2.0
**Last Updated**: February 10, 2024
**Next Review**: August 10, 2024`
  },
  {
    id: 'audit-002',
    category: 'audit-workpapers',
    title: 'Audit Sample Selection Workpaper',
    description: 'Documentation for audit sample selection methodology, population definition, and sample testing results',
    lastUpdated: '2024-03-15',
    tags: ['Audit', 'Controls'],
    accessLevel: 'Restricted',
    versionHistory: [
      { version: 'v1.0', date: '2023-03-01', note: 'Initial sample selection template' },
      { version: 'v1.1', date: '2024-03-15', note: 'Added statistical sampling guidance and updated testing procedures' }
    ],
    content: `# Audit Sample Selection Workpaper

## Workpaper Information
**Company**: _____________________________
**Audit Area**: _____________________________
**Period Under Audit**: _____________________________
**Prepared by**: _____________________ Date: __________
**Reviewed by**: _____________________ Date: __________

---

## Section 1: Audit Objective

### Purpose of Testing
Describe what this testing is designed to accomplish:
_______________________________________________
_______________________________________________
_______________________________________________

### Key Assertions Being Tested
- [ ] Existence / Occurrence
- [ ] Completeness
- [ ] Valuation / Measurement
- [ ] Rights and Obligations
- [ ] Presentation and Disclosure

### Related Controls
Identify controls being tested:
1. _______________________________________________
2. _______________________________________________
3. _______________________________________________

---

## Section 2: Population Definition

### Population Description
**Account/Process**: _____________________________
**Period**: From __________ To __________
**Source System**: _____________________________

### Population Characteristics
| Characteristic | Value |
|----------------|-------|
| Total number of items | __________ |
| Total dollar amount | $__________ |
| Date range | __________ to __________ |
| Transactions included | __________ |
| Transactions excluded | __________ |

### Exclusions from Population
Describe items excluded and rationale:
_______________________________________________
_______________________________________________

### Population Completeness
- [ ] Data extracted from system
- [ ] Extract date: __________
- [ ] Extraction process documented
- [ ] Completeness verified
- [ ] Extract agrees to general ledger
- [ ] No items missing

**GL Balance**: $__________
**Population Total**: $__________
**Difference**: $__________

---

## Section 3: Materiality and Risk Assessment

### Materiality Levels
| Type | Amount |
|------|--------|
| Overall materiality | $__________ |
| Performance materiality | $__________ |
| Specific materiality (this area) | $__________ |
| Clearly trivial threshold | $__________ |

### Risk Assessment
**Inherent Risk**: ___ High ___ Medium ___ Low
**Control Risk**: ___ High ___ Medium ___ Low
**Combined Risk**: ___ High ___ Medium ___ Low

**Risk Factors**:
- 
- 
- 

---

## Section 4: Sampling Methodology

### Sampling Approach
___ Statistical Sampling
___ Non-Statistical Sampling (Judgmental)

**Method Selected**:
___ Random sampling
___ Systematic sampling
___ Monetary unit sampling (MUS)
___ Stratified sampling
___ Haphazard sampling
___ Other: __________

### Rationale for Method
Explain why this method was chosen:
_______________________________________________
_______________________________________________

---

## Section 5: Sample Size Determination

### Statistical Sample Size Calculation
If using statistical sampling:

**Parameters**:
- Confidence level: _________%
- Expected error rate: _________%
- Tolerable error rate: _________%
- Population size: __________

**Calculated sample size**: __________

**Formula/Tool used**: _____________________________

### Non-Statistical Sample Size
If using judgmental sampling:

**Factors considered**:
- Risk assessment: __________
- Materiality: __________
- Nature of population: __________
- Prior audit results: __________

**Determined sample size**: __________

**Professional judgment applied**: __________

---

## Section 6: Stratification (if applicable)

### Strata Definition
| Stratum | Criteria | # of Items | Total $ | Sample Size |
|---------|----------|------------|---------|-------------|
| 1 | | | $__________ | |
| 2 | | | $__________ | |
| 3 | | | $__________ | |
| **Total** | | | **$__________** | |

### Rationale for Stratification
_______________________________________________
_______________________________________________

---

## Section 7: Sample Selection

### Selection Process
**Random seed** (if applicable): __________
**Selection interval** (if systematic): Every __________ item

### Selected Sample Items
| Item # | Reference/ID | Date | Description | Amount |
|--------|-------------|------|-------------|--------|
| 1 | | | | $__________ |
| 2 | | | | $__________ |
| 3 | | | | $__________ |
| 4 | | | | $__________ |
| 5 | | | | $__________ |
| ... | | | | |
| | | | **Total** | **$__________** |

**Number of items selected**: __________
**Total value of sample**: $__________
**% of population (by count)**: _________%
**% of population (by value)**: _________%

---

## Section 8: Audit Procedures

### Procedures to be Performed
For each sample item, perform the following:

1. _______________________________________________
2. _______________________________________________
3. _______________________________________________
4. _______________________________________________
5. _______________________________________________

### Evidence to be Obtained
- [ ] Original source documents
- [ ] Approval documentation
- [ ] Supporting calculations
- [ ] Third-party confirmations
- [ ] System reports
- [ ] Other: __________

---

## Section 9: Testing Results

### Summary of Findings
| Item # | Tested | Exception | Nature of Exception | Error Amount |
|--------|--------|-----------|-------------------|--------------|
| 1 | ✓ ___ | Yes ___ No ___ | | $__________ |
| 2 | ✓ ___ | Yes ___ No ___ | | $__________ |
| 3 | ✓ ___ | Yes ___ No ___ | | $__________ |
| 4 | ✓ ___ | Yes ___ No ___ | | $__________ |
| 5 | ✓ ___ | Yes ___ No ___ | | $__________ |
| ... | | | | |

**Items tested**: __________
**Items with exceptions**: __________
**Exception rate**: _________%
**Total error amount**: $__________

---

## Section 10: Exception Analysis

### Exception #1
**Item reference**: __________
**Amount**: $__________
**Nature**: _______________________________________________
**Root cause**: _______________________________________________
**Isolated or systemic**: ___ Isolated ___ Systemic
**Impact**: ___ Material ___ Immaterial
**Management response**: _______________________________________________

### Exception #2
**Item reference**: __________
**Amount**: $__________
**Nature**: _______________________________________________
**Root cause**: _______________________________________________
**Isolated or systemic**: ___ Isolated ___ Systemic
**Impact**: ___ Material ___ Immaterial
**Management response**: _______________________________________________

### Exception #3
**Item reference**: __________
**Amount**: $__________
**Nature**: _______________________________________________
**Root cause**: _______________________________________________
**Isolated or systemic**: ___ Isolated ___ Systemic
**Impact**: ___ Material ___ Immaterial
**Management response**: _______________________________________________

---

## Section 11: Projection of Errors (Statistical Sampling)

### Error Projection
If using statistical sampling, project errors to population:

**Method**: _____________________________

**Calculations**:
- Known errors: $__________
- Projected errors: $__________
- Sampling error: $__________
- Upper error limit: $__________

**Conclusion**: 
___ Errors within acceptable range
___ Errors exceed tolerable error
___ Additional testing required

---

## Section 12: Evaluation of Results

### Overall Assessment
Based on sample testing results:

**Exceptions identified**: ___ None ___ Minor ___ Significant

**Control effectiveness**: 
___ Controls operating effectively
___ Controls operating with exceptions
___ Controls not operating effectively

**Account balance assessment**:
___ Fairly stated
___ May be misstated
___ Likely misstated

### Impact on Audit Opinion
___ No impact
___ Adjust audit procedures
___ Expand sample size
___ Recommend adjustment
___ Potential qualified opinion

---

## Section 13: Recommendations

### Corrective Actions
Recommended actions to address findings:
1. _______________________________________________
2. _______________________________________________
3. _______________________________________________

### Process Improvements
Suggestions for improving controls or processes:
1. _______________________________________________
2. _______________________________________________
3. _______________________________________________

### Follow-Up Required
- [ ] Re-test after corrective action
- [ ] Monitor in next audit
- [ ] Communicate to management
- [ ] Include in audit report
- [ ] Other: __________

---

## Section 14: Management Response

### Management Comments
_______________________________________________
_______________________________________________
_______________________________________________

### Agreed Actions
| Action | Responsible Party | Target Date | Status |
|--------|------------------|-------------|--------|
| | | | |
| | | | |
| | | | |

**Management signature**: _____________________ Date: __________

---

## Section 15: Supporting Documentation

### Documentation Index
- [ ] Population listing
- [ ] Sample selection documentation
- [ ] Testing procedures checklist
- [ ] Individual item test results
- [ ] Supporting documents for sampled items
- [ ] Exception documentation
- [ ] Management responses
- [ ] Statistical calculations (if applicable)
- [ ] Other: __________

### Cross-References
Related workpapers:
- Workpaper ref: __________ Description: __________
- Workpaper ref: __________ Description: __________
- Workpaper ref: __________ Description: __________

---

## Section 16: Conclusion

### Preparer Conclusion
Based on sample testing performed:
_______________________________________________
_______________________________________________
_______________________________________________

**Audit objective achieved**: ___ Yes ___ No ___ Partial

**Prepared by**: _____________________ Date: __________ Time: __________

### Reviewer Conclusion
Based on review of testing:
_______________________________________________
_______________________________________________
_______________________________________________

**Review complete**: ___ Yes
**Additional procedures required**: ___ Yes ___ No

**Reviewed by**: _____________________ Date: __________ Time: __________

### Approval
**Approved by**: _____________________ Date: __________ Time: __________
(Audit Manager or Partner)

---

## Section 17: Quality Control

### Review Checklist
- [ ] Audit objective clearly stated
- [ ] Population properly defined and complete
- [ ] Sample size adequate and justified
- [ ] Selection method appropriate and documented
- [ ] All sample items tested
- [ ] Exceptions properly documented
- [ ] Errors projected (if statistical)
- [ ] Results properly evaluated
- [ ] Conclusions supported by evidence
- [ ] Management response obtained
- [ ] Supporting documentation complete

**Quality review by**: _____________________ Date: __________

---

## Section 18: Notes and Comments

### Additional Information
_______________________________________________
_______________________________________________
_______________________________________________
_______________________________________________
_______________________________________________

### Lessons Learned
_______________________________________________
_______________________________________________
_______________________________________________

---

## Workpaper Index
**Workpaper Reference**: __________
**Audit File Section**: __________
**Related Workpapers**: __________

---

**Workpaper Template Owner**: Internal Audit Manager
**Template Version**: 3.1
**Last Updated**: March 15, 2024
**Next Review**: September 15, 2024`
  }
];

export const categories = [
  { id: 'policies', name: 'Policies', description: 'Company financial policies and guidelines' },
  { id: 'procedures', name: 'Procedures', description: 'Step-by-step financial procedures' },
  { id: 'close-checklists', name: 'Close Checklists', description: 'Monthly and period-end close checklists' },
  { id: 'audit-workpapers', name: 'Audit Workpapers', description: 'Audit documentation and workpaper templates' }
];
