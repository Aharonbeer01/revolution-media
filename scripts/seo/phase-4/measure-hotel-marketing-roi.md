title: How to Measure Hotel Marketing ROI (And Stop Guessing)
excerpt: To measure hotel marketing ROI, divide what you spend on each channel by the direct bookings it brings, then compare that with your OTA commission. This guide gives you the sums, the tracking to set up and a one-page monthly report.

To measure hotel marketing ROI, work out what each channel costs you per direct booking, then compare it with what an OTA would have charged for the same booking. If the channel costs less, it is earning its place. If it costs more, fix it or stop it.

You need two things to do that: tracking that records each booking with its value, and one page of numbers you look at every month. This guide covers both.

## The Three Sums You Need

- **Cost per direct booking** = what you spent on the channel ÷ the direct bookings it brought
- **Return on ad spend (ROAS)** = booking revenue from the ads ÷ ad spend
- **Commission per booking** = average booking value x your OTA commission rate

Return on investment is stricter, because it counts profit and not revenue. For day-to-day decisions, cost per booking against commission is quicker and hard to argue with.

## A Worked Example

These figures come from our [sample report](/sample-report), which shows a made-up 24-room lodge. Its average booking is worth $676, and an OTA would charge 18%, which is $122.

| Channel | Bookings | Revenue | Ad spend | Cost per booking | ROAS |
|---|---|---|---|---|---|
| Google Ads | 18 | $12,168 | $1,500 | $83 | 8.1x |
| Meta Ads | 12 | $8,112 | $1,100 | $92 | 7.4x |
caption: Example figures for a fictional lodge. Management fees are not included.

Both channels beat the $122 commission. Google is cheaper per booking, so it might get the next $200. You could not make that decision from clicks or likes.

Remember to add any agency or software fee. If the lodge paid $600 a month to have those ads managed, the 30 bookings would cost $107 each. That still beats $122, but by much less.

## What Is a Good Return on Ad Spend for a Hotel?

Start with your own break-even point. It is the return at which an ad booking costs the same as an OTA booking. Divide 1 by your commission rate.

| Your OTA commission | ROAS at which ads cost the same |
|---|---|
| 15% | 6.7x |
| 18% | 5.6x |
| 20% | 5x |
| 25% | 4x |
caption: 1 divided by the commission rate. Above this figure, ads are cheaper than the OTA.

A 4x return sounds healthy, but if your commission is 15%, the OTA was cheaper. It also means one target does not suit every property.

For reference, the average across our own clients is 8.5x. Properties, rates and seasons differ widely, so use your break-even point as the test, not our average.

A direct booking can be worth more than the sum shows, because you keep the guest's details and can invite them back. Count that as a bonus. Do not use it to excuse a channel that loses money.

## Set Up the Tracking Once

1. **Record completed bookings in Google Analytics.** Your booking confirmation page should send a purchase event with the booking value. Mark it as a [key event](https://support.google.com/analytics/answer/9267568?hl=en).
2. **Join your website to your booking engine.** If the booking engine is on another web address, set up [cross-domain measurement](https://support.google.com/analytics/answer/10071811?hl=en). Without it, Analytics counts one guest as two people and loses track of where they came from.
3. **Send bookings to Google Ads and Meta.** If you use both the Meta pixel and Conversions API, [make sure each booking is counted once](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events).
4. **Tag your links.** Add [campaign tags](https://support.google.com/analytics/answer/10917952?hl=en) to every link in emails, bios and posts.
5. **Log the bookings that happen by phone, email or WhatsApp.** Ask each guest how they found you, and write it down.

Then make a test booking on your phone and check that it appears, once, with the right value. Do it again whenever the booking engine or website changes.

### Check Your South African Booking Engine First

NightsBridge, RoomRaccoon, Semper, Little Hotelier, Exely and Profitroom do not all handle tracking the same way. Ask your supplier three questions:

- Can we add our own Google and Meta tags?
- Does the confirmation page send the booking value and currency?
- Does it work when the guest pays through your payment gateway and returns?

If you report in rands and advertise in dollars, set the currency correctly in each place. A R5,000 booking recorded as $5,000 makes every campaign look brilliant. Our [booking engine guide](/blog/booking-engine-setup-direct-reservations) covers what else to ask.

## What to Look at for Each Channel

- **Google Ads:** cost per booking and ROAS for each campaign. Keep searches for your own name separate, because those guests were already looking for you. See our [guide to campaign types](/blog/google-ads-campaign-types-hotels).
- **Meta ads:** cost per booking on Sales campaigns. Judge awareness campaigns by the audience they build, as our [Meta guide](/blog/meta-ads-campaign-types-hotels) explains.
- **Email:** bookings and revenue for each email.
- **Organic social:** link clicks, enquiries and promo codes used. Search Console can also show [how your posts perform on Google](/blog/google-search-console-platform-properties-hotels).
- **Your website:** the share of visitors who book. Improve this and every channel gets cheaper.

Followers, reach and likes can help explain a result. They are not the result.

## The One-Page Monthly Report

Use the same day each month and the same eight numbers:

1. Direct bookings
2. Direct share of all bookings
3. Direct revenue
4. Cost per direct booking, for each paid channel
5. ROAS, for each paid channel
6. Share of website visitors who book
7. Bookings from past guests
8. Average OTA commission per booking

Put last month and the same month last year beside each one. Comparing July with December tells a lodge nothing. Finish with one line: what we will change next month, and why.

## Why Your Numbers Will Not Match

They never match exactly, and that is normal.

- **Two platforms claim the same booking.** A guest clicks a Meta ad, then a Google ad, and both count it. Add up your channels from your booking engine or Analytics, never from the ad platforms.
- **Guests take their time.** Someone who sees you in January may book in May. Look at the attribution paths report in Analytics to see which channels started the journey.
- **Some find you on social and book on an OTA.** That booking will always look like the OTA's.
- **Cancellations.** Count revenue after cancellations, or a flexible-rate promotion will look better than it was.

Pick one method and keep it. A steady measure with small errors shows a trend. A new method every quarter shows nothing.

## Frequently Asked Questions

### What is a good ROI for hotel marketing?

One that beats your OTA commission. At 18% commission, ads need to return more than about 5.6 times what you spend on them.

### How do I measure ROI on social media?

Tag every link, give each campaign its own promo code, and log enquiries that come by message. Then compare the cost with the bookings, as for any other channel.

### How long should I wait before judging a channel?

Long enough to include your normal booking lead time. If guests usually book six weeks ahead, two weeks of data proves little. Decide the review date before you start.

### Can I measure ROI without Google Analytics?

Partly. Promo codes, a "how did you hear about us?" question and your booking engine's reports give you a useful start.

## Your Next Step

Work out your commission per booking first, with our free [OTA commission calculator](/tools/ota-commission-calculator). It is the number everything else is judged against. If you would like the tracking set up for you, that is where our [marketing strategy work](/services/marketing-strategy) starts. [Book a discovery call](/contact) and tell us which booking engine you use.
