# Chai Theory capstone brief

Chai Theory is a fictional Indian brand that sells whole-spice instant chai with no added sugar. All figures are synthetic and were made for practice. Do not present them as real client results.

## Situation

- Product: a 10-cup pack at INR 249. Most orders contain several packs, so an average order is about INR 1,200.
- Contribution before advertising: 55% of net sales.
- Customer: office workers in Indian metros who drink tea daily and want less sugar.
- Goal: grow new customers by 25% next quarter.
- Guardrail: cost per new customer at or below INR 600.
- Next quarter budget: INR 9,00,000, including creative and creator fees.

## Data

`digital-marketing-campaign-data.csv` has one row for each week and channel.

| Field | Meaning |
| --- | --- |
| spend_inr | Media and creator cost in the week |
| platform_orders | Orders claimed by the advertising or email platform |
| store_orders | Orders assigned to one channel by the store, using links and a post-purchase survey |
| new_customers | First-time buyers within store_orders |
| net_sales_inr | Net sales from store_orders |

Creator fees are recorded in the week they were paid, although orders continue in the following week. Judge creators over the full period. Email volume is shown in the impressions column.

## Known limits

- Store assignment is better than adding platform claims, but it is still attribution. It does not prove that a channel caused an order.
- Four weeks is a short period and has no seasonal comparison.
- The data does not include returns by channel.

## Deliverables

1. A reconciled channel table.
2. Three findings, each with evidence and a limit.
3. A 90-day plan with budget, creative ideas and owners.
4. One incrementality test with a decision rule.
5. A ten-slide or two-page summary that a founder can understand.
