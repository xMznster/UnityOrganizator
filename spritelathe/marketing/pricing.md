# Pricing notes

Internal. Do not publish this file. It names other products; public copy must not.

## The price

Pro: USD 9, one time, shown on itch.io as "USD 9.00 or more". Free version stays free.

## Why USD 9

Similar tools on itch.io, checked 2026-12-03:

| Tool | Price | Ratings on itch.io | Notes |
|---|---|---|---|
| PixelOver | USD 19.99 | 102 | |
| Puck's Pixelizer | USD 19.99 | 45 | |
| Pixor | USD 19.99 | 8 | Windows and Linux |
| PixZels | USD 15.00 | 85 | |

Reasoning:

1. The going rate is USD 15 to 20. A buyer who compares sees Spritelathe at about half of that.
2. Spritelathe is new and has no ratings. A lower price lowers the risk for the first buyers. Ratings come from buyers.
3. The free version already does the common job (8 directions, 96 px). Pro has to be an easy decision for people who hit a limit, not a considered purchase.
4. Below about USD 5 the fixed payment fee takes too large a share (see below), and a very low price reads as a toy.
5. USD 9 is under the USD 10 line where many hobby buyers stop to think.
6. itch.io buyers can pay more than the minimum. The docs say about 30 % of the money spent on itch.io is paid above the minimum. No assumption is made here about how that applies to Spritelathe.
7. One price, one product. No tiers, no subscription, no licence keys. Nothing to maintain.

What USD 9 is not based on: a sales forecast. There is none. Nobody knows how many copies will sell.

When to reconsider: only after real data. If, after some months, buyers regularly pay well above the minimum, the minimum can go up for new buyers; itch.io keeps existing buyers' ownership when a project's price changes. Careful with the per-file price (Plan A in `itch-page.md`): the docs warn that raising an individual file's price can lock out existing buyers who paid less. [VERIFY] how itch.io treats earlier buyers before raising a per-file minimum.

## What arrives from one USD 9 sale

An estimate, built only from fees in itch.io's "Payments" doc (read 2026-12-04). VAT is left out: with "Collected by itch.io", itch.io adds VAT for EU buyers on top and remits it; it is not part of the USD 9.

Documented inputs:

- Payment processor (PayPal or Stripe): "$0.30 + 2.9%" per transaction for most payments.
- itch.io revenue share: 10 % by default, adjustable from 0 % to 100 %.
- The docs' own example: a USD 10 sale gives USD 8.41 (10.00 - 1.00 - 0.30 - 0.29).

The same method for USD 9.00:

| Step | Calculation | Amount |
|---|---|---|
| Buyer pays | | 9.00 |
| itch.io share, 10 % | 9.00 x 0.10 | - 0.90 |
| Processor, fixed part | | - 0.30 |
| Processor, percentage part | 9.00 x 0.029 = 0.261 | - 0.26 |
| Left before tax and payout costs | 9.00 - 0.90 - 0.30 - 0.26 | **about 7.54** |

That is about 84 % of the price.

With other revenue shares, same method: at 0 % about USD 8.44; at 20 % about USD 6.64.

Further deductions the docs name, not included above:

- US tax withholding: 30 % by default for non-US sellers if no valid tax ID is given or no treaty applies. A lower rate may apply under a tax treaty. [VERIFY] the rate for a seller in Germany after the tax interview; do not rely on this file.
- One-time USD 3.00 tax identity verification fee.
- Payout transfer fees (PayPal or Payoneer). The docs recommend requesting payouts at most monthly to keep these low. Amount not stated in the docs. [VERIFY]
- Currency conversion from USD to EUR by PayPal or Payoneer. Not stated in the docs. [VERIFY]
- Refunds and chargebacks are deducted from later payouts.
- German income tax, and possibly VAT rules for your own business status. [VERIFY] with a tax adviser.

Payout conditions from the docs: at least USD 5.00 available, tax interview done, payout method set. Money becomes available 7 days after the purchase, in some cases up to 30. Review of a payout takes at least 7 days, typically 10 to 14.

Why the fixed fee matters: at USD 3 the same method leaves 3.00 - 0.30 - 0.30 - 0.09 = 2.31, about 77 %. The docs recommend prices of at least USD 2. This is one reason not to go far below USD 9.

## How to run a sale

Sales are optional. A reasonable rhythm for someone with no time: none at launch, then at most one or two a year, for one week each. Do not run permanent or back-to-back sales; a price that is always reduced is just a lower price.

Steps, from itch.io's "Sales" doc:

1. Dashboard > "Sales & bundles" tab > create a sale (direct address: `https://itch.io/dashboard/sales`).
2. Set start and end date. A start in the future schedules it. Times are in your local time zone.
3. Title, for example `Spritelathe winter sale`.
4. Rate: the percentage off. Suggestion: `30`. USD 9.00 becomes USD 6.30.
5. Select the project "Spritelathe". The form shows a preview price. Check it.
6. Leave bundle price, earnings goal, coupon code and ownership requirement empty.
7. Save. The sale starts as a draft. Review it, then publish.

Documented and important for Plan A: the discount "affects all prices, including the base price, individually priced files, and reward prices". So the sale also lowers the per-file price of the Pro zip.

Not documented on the pages read: a maximum length of a sale, a waiting time between sales, and how a sale shows on a "$0 or donate" project. [VERIFY] by looking at the draft sale's preview before publishing.

Fee check at 30 % off, same method as above: 6.30 - 0.63 - 0.30 - 0.18 = about 5.19.

What not to do, in sales and everywhere else: no countdown timers on the landing page, no "only today" claims that are not true, no invented "was USD 19" prices. The page shows the real price and itch.io shows the real end date.
