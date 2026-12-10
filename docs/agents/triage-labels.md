# Triage labels

Map the five canonical Matt Pocock triage roles to identically named GitHub labels:

| Canonical role | GitHub label | Meaning |
| --- | --- | --- |
| `needs-triage` | `needs-triage` | Maintainer needs to evaluate the issue |
| `needs-info` | `needs-info` | Waiting on reporter's information |
| `ready-for-agent` | `ready-for-agent` | Specified and ready for an AFK agent |
| `ready-for-human` | `ready-for-human` | Requires human implementation/attention |
| `wontfix` | `wontfix` | Won't be actioned |

Use this vocabulary for ordinary backlog/triage issues. Wayfinder map and decision tickets carry only their `wayfinder:*` label, not triage labels; they are claimed by assignment. The initial missing labels are created by `scripts/bootstrap-wayfinder-tracker.sh`. No issue should be labelled purely to test label creation.
