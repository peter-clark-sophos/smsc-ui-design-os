# Data Model

## Entities

### Enterprise
A parent organization that contains one or more customer accounts. Enterprises represent the top level of the account hierarchy in Central.

### Account
A Sophos customer account receiving MDR protection. Each account belongs to an enterprise and contains the assets being monitored for threats.

### Partner
A reseller or managed service provider (MSP) that manages accounts on behalf of customers. Partners have visibility into the accounts they manage.

### Asset
A protected endpoint, server, or device belonging to an account. Assets are the monitored resources that generate security events and alerts.

### Case
A security incident or alert requiring analyst investigation and response. Cases originate from Taegis and Genesys queues and track the full lifecycle from detection to resolution.

### Queue
A prioritized list of cases awaiting assignment. Queues organize cases by criteria such as severity, region, or type to support SLA-driven workflows.

### Analyst
A Sophos MDR team member who investigates and resolves cases. Analysts have a role indicating their level (TA1, TA2, TA3, STA1, STA2, PTA) or leadership position (Team Lead, Manager).

### Shift
A scheduled work period for an analyst. Shifts define when analysts are expected to be available for case work.

### PresenceStatus
An analyst's current availability state (online, busy, away, offline). Presence is synced with Genesys and indicates whether an analyst can take new cases.

## Relationships

- Enterprise has many Accounts
- Account belongs to an Enterprise
- Partner manages many Accounts
- Account has many Assets
- Account has many Cases
- Case belongs to a Queue
- Case is assigned to an Analyst
- Analyst has one PresenceStatus
- Analyst has many Shifts
