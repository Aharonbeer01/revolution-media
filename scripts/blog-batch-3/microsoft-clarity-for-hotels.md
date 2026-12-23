Analytics can tell you that 400 people opened your rates page last month and 380 of them left. It cannot tell you that the date picker was hidden behind the cookie banner on an iPhone.

Microsoft Clarity can. It is a free tool that records what visitors do on your website and plays it back: where they tap, how far they scroll, where they hesitate and where they give up. For a hotel paying for traffic, through ads or through commission, that is some of the cheapest insight available.

There are two catches that most guides skip, and both hit hotels harder than other businesses. Your guests from Europe and the UK have to give consent before Clarity works properly, and your booking engine may be a place Clarity cannot see. This guide covers the setup, both catches, and a monthly routine that turns recordings into fixes.

## What Clarity Shows You

| Feature | What it shows | The hotel question it answers |
|---|---|---|
| Recordings | A replay of one visit | Why did this guest leave without checking dates? |
| Heatmaps | Taps, clicks and scrolling added up across many visits | Does anyone reach the Book button on a phone? |
| Rage clicks | Quick repeated clicks on one spot | What looks broken or too slow? |
| Dead clicks | Clicks that do nothing | Which photos do guests expect to open? |
| Quick backs | Visitors who open a page and return at once | Which menu label promises the wrong thing? |
| Funnels | How many visitors reach each step | Where between rooms and booking do we lose people? |

There is no paid version and no traffic limit, although Clarity records at most 100,000 sessions a day per project. Very few independent properties will ever notice that cap. Recordings are kept for 30 days, or nine months if you label them or mark them as favourites, so label the useful ones.

## Clarity and Google Analytics Do Different Jobs

Keep both. Google Analytics counts: how many visitors, from which campaign, and how many bookings. Clarity explains: what those visitors met when they arrived. Use the numbers to find the weak page and the recordings to find out why it is weak. If your booking numbers are not reliable yet, fix that first with our guide to [measuring hotel marketing ROI](/blog/measure-hotel-marketing-roi).

The two can be connected, and Clarity can also link to Google Ads to show how paid visitors behave once they land.

## Step 1: Install It

Create a free project at [clarity.microsoft.com](https://clarity.microsoft.com), then add it to your website in one of three ways:

- **Google Tag Manager.** The best choice if you already use it, because everything stays in one place.
- **The official WordPress plugin.** The simplest choice for most small property websites.
- **A code snippet.** Wix, Squarespace, Shopify, Webflow and others are supported, either through a setting or by pasting the code into the site header.

Will it slow your site down? Microsoft says there is no measurable effect for the vast majority of sites, but it does not promise none. Every script has some cost. Test your home page on a phone before and after, and remove any old tracking tools you no longer use.

## Step 2: Set Up Consent for European and UK Guests

Since 31 October 2025, Clarity has required a consent signal for visits from the European Economic Area, the UK and Switzerland. What counts is where the visitor is, not where the hotel is. A lodge in Limpopo with guests from Germany and Britain is affected.

If no consent arrives, Clarity sets no cookies. It still collects something, but each page view is treated as a separate visit. Journeys break into fragments, funnels appear to lose everyone at the first step, and returning visitors cannot be recognised. Plenty of properties are reading data like this without knowing it.

The fix is a cookie banner that passes the visitor's choice to Clarity. Cookiebot, CookieYes and Usercentrics are among the platforms Microsoft lists. Once it is live, open your site from a European connection, or ask a guest or colleague there to try it, and check that accepting and declining both behave correctly.

South African law is less specific. POPIA does not set out rules for cookies by name, but legal commentators advise a clear cookie notice and policy. Name Clarity in your privacy policy, say that it records how visitors use the site, and ask your own adviser if you are unsure.

## Step 3: Protect Guest Details

Clarity hides what people type into form fields and what they pick from drop-down menus. That applies in every masking mode and cannot be switched off. In the default mode it also masks numbers and email addresses that appear on the page.

Names in ordinary text are a different matter. A page that says "Thank you, Jane" may show the name. Before you rely on the tool:

- Set masking to Strict on enquiry, confirmation and guest account pages.
- Keep names, emails and booking references out of your page addresses.
- Give access only to the people who need it.
- Read Clarity's current terms if your site covers medical or wellness treatments, because some health content may be restricted.

Masking is not retroactive, so do this on day one.

## Step 4: Find Out Whether It Can See Your Booking Engine

This is where most hotel setups go wrong. Many properties send guests to a booking engine run by another company, either in a frame on the page or on a different web address.

Clarity cannot see inside a frame that belongs to another company. If your calendar is embedded that way, a recording shows the guest arriving at a blank box. If the booking engine sits on another domain, the recording ends when the guest leaves your site, and Microsoft suggests a separate project for the second domain.

What you can do depends on your supplier:

| Your setup | What Clarity can see | What to do |
|---|---|---|
| Booking pages on your own domain or a subdomain | The journey, if the script is on every page | Use one project and test it end to end |
| Booking engine on its supplier's domain | Nothing, unless the supplier lets you add tags | Ask whether you can add Google Tag Manager or your own script |
| Booking engine in a frame from another company | Clicks up to the frame, not inside it | Ask about opening it as a full page instead |

Cloudbeds and Mews both document support for Google Tag Manager. NightsBridge says its support team can add tracking scripts, but only to certain pages. We did not find a major hotel booking engine that documents Clarity by name, so ask your supplier directly, and ask how guest consent is passed on as well.

Even with a blind spot, the recordings up to the Book button are worth having. If you are choosing a new system, add this question to the list in our [booking engine setup guide](/blog/booking-engine-setup-direct-reservations).

## The 30-Minute Monthly Routine

Watching recordings at random is entertaining and useless. Use the same short routine every month:

1. **Filter to phones first.** That is where layouts usually break.
2. **Watch five visits that reached the rates or rooms page and left.** Write down the moment each one stalled.
3. **Watch three visits with rage clicks.** Find the thing they were clicking on.
4. **Open the scroll heatmap for your home page.** Check how many people get as far as your first Book button.
5. **Pick one fix.** Make it, note the date, and compare next month.

Clarity's built-in Copilot can summarise recordings and heatmaps. Treat the summary as a pointer, because Microsoft itself warns that it can be wrong. Watch the visit before you change the page.

Do not redesign anything because of one recording. If three guests out of five stall in the same place, you have found something.

If you would like a second pair of eyes on it, [ask us to review your booking path](/contact) and we will tell you which fix to make first.

## A Bonus: See Which AI Assistants Send You Visitors

Clarity can also separate visits that come from ChatGPT, Claude, Gemini, Copilot and Perplexity. It cannot separate Google's AI Overviews, because those look the same as ordinary Google visits. A newer Citations report shows where your pages are quoted in AI answers, once you verify your domain.

The numbers will be small for most properties. They are still a useful early signal, and they pair well with the work in our [Bing guide for hotels](/blog/bing-for-hotels) and our guide to [getting recommended by AI assistants](/blog/aeo-for-hotels-ai-recommendations).

## Frequently Asked Questions

### Is Microsoft Clarity really free?

Yes. Microsoft says it is free forever, and there is no paid tier. In return, Microsoft receives usage data under its terms, and it shares data with Microsoft's advertising service when a visitor has consented to advertising. Mention this in your privacy policy.

### Does Clarity record guests' card details?

What a visitor types into a form field is masked in every mode. Card payments usually also happen on your booking engine's or payment provider's own pages, which Clarity cannot see unless the script has been added there. Never add it to a payment page.

### Do I still need Hotjar if I use Clarity?

Most independent properties do not. Hotjar is now part of Contentsquare, whose free plan captures replays for only a sample of visits. Clarity has no such sample, so it is the easier place to start.

## Watch Five Visits This Week

Install it today, sort out consent, and by next week you will have real visits to watch. The first five usually teach an owner something no report has mentioned. If you want the tracking, the consent banner and the booking path checked together, [book a discovery call](/contact) and we will go through it with you.
