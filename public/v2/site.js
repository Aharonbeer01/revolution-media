
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id) || document.createElement(id === "cv" ? "canvas" : "div"); };
  var Q = function (q) { return document.querySelector(q) || document.createElement("div"); };
  var ROUTES = {"home":"/","services":"/services","packages":"/packages","case-studies":"/case-studies","about":"/about","contact":"/contact","blog":"/blog","ota-calculator":"/tools/ota-commission-calculator","sample-report":"/sample-report","marketing-strategy":"/services/marketing-strategy","google-ads":"/services/google-ads","meta-ads":"/services/meta-ads","tiktok-ads":"/services/tiktok-ads","social-media-management":"/services/social-media-management","content-creation":"/services/content-creation","photography":"/services/photography","copywriting":"/services/copywriting","seo-google-business-profile":"/services/seo-google-business-profile","ai-search":"/services/ai-search","booking-tracking":"/services/booking-tracking","email-marketing":"/services/email-marketing","case-boutique-safari-lodge":"/case-studies/boutique-safari-lodge","case-event-furniture-rental":"/case-studies/event-furniture-rental","case-luxury-private-island":"/case-studies/luxury-private-island","post-the-8-point-hotel-digital-marketing-audit-run-it-yoursel":"/blog/hotel-digital-marketing-audit","post-hotel-marketing-beyond-google-the-channels-everyone-forg":"/blog/hotel-marketing-beyond-google","post-the-complete-phone-filming-kit-for-hotels-gear-by-budget":"/blog/phone-filming-kit-hotels-gear-by-budget","post-the-festive-season-playbook-fill-your-december-calendar":"/blog/festive-season-hotel-marketing-playbook","post-meta-ads-for-hotels-every-campaign-objective-and-the-cre":"/blog/meta-ads-campaign-types-hotels","post-every-google-ads-campaign-type-explained-and-rated-for-h":"/blog/google-ads-campaign-types-hotels","post-how-to-get-your-hotel-recommended-by-chatgpt-gemini-and":"/blog/aeo-for-hotels-ai-recommendations","post-google-search-console-now-tracks-your-instagram-and-tikt":"/blog/google-search-console-platform-properties-hotels","post-the-best-digital-marketing-agencies-for-hotels-in-2026":"/blog/best-digital-marketing-agencies-hotels-2026","post-how-to-measure-hotel-marketing-roi-and-stop-guessing":"/blog/measure-hotel-marketing-roi","post-hotel-content-creation-that-drives-bookings-not-just-lik":"/blog/hotel-content-creation-drives-bookings","post-tiktok-marketing-for-hotels-vs-instagram-where-should-yo":"/blog/tiktok-marketing-hotels-vs-instagram","post-meta-ads-for-hotels-how-to-fill-empty-rooms-in-off-peak":"/blog/meta-ads-fill-empty-rooms-off-peak","post-google-ads-for-hotels-the-complete-2026-guide":"/blog/google-ads-for-hotels-guide-2026","post-the-best-pms-for-independent-boutique-hotels-and-how-to":"/blog/best-pms-independent-boutique-hotels","post-how-to-set-up-a-booking-engine-that-drives-more-direct-r":"/blog/booking-engine-setup-direct-reservations","post-the-complete-direct-booking-strategy-for-lodges-and-bout":"/blog/direct-booking-strategy-lodges-boutique-hotels","post-how-to-reduce-ota-commissions-the-real-maths-behind-15-to":"/blog/how-to-reduce-ota-commissions","post-ota-dependency-the-hidden-risk-facing-south-african-lodg":"/blog/ota-dependency-risks-south-african-lodges","post-content-marketing-for-hotels-attract-guests-before-they":"/blog/content-marketing-hotels-attract-guests","post-social-media-strategy-for-hotels-beyond-likes-to-direct":"/blog/social-media-strategy-hotels-beyond-likes","post-email-marketing-for-hotels-build-loyalty-and-drive-repea":"/blog/email-marketing-hotels-loyalty-repeat-bookings"};
  var RT = {"post-the-8-point-hotel-digital-marketing-audit-run-it-yoursel":5,"post-hotel-marketing-beyond-google-the-channels-everyone-forg":6,"post-the-complete-phone-filming-kit-for-hotels-gear-by-budget":6,"post-the-festive-season-playbook-fill-your-december-calendar":5,"post-meta-ads-for-hotels-every-campaign-objective-and-the-cre":7,"post-every-google-ads-campaign-type-explained-and-rated-for-h":6,"post-how-to-get-your-hotel-recommended-by-chatgpt-gemini-and":5,"post-google-search-console-now-tracks-your-instagram-and-tikt":6,"post-the-best-digital-marketing-agencies-for-hotels-in-2026":6,"post-how-to-measure-hotel-marketing-roi-and-stop-guessing":6,"post-hotel-content-creation-that-drives-bookings-not-just-lik":6,"post-tiktok-marketing-for-hotels-vs-instagram-where-should-yo":6,"post-meta-ads-for-hotels-how-to-fill-empty-rooms-in-off-peak":6,"post-google-ads-for-hotels-the-complete-2026-guide":7,"post-the-best-pms-for-independent-boutique-hotels-and-how-to":6,"post-how-to-set-up-a-booking-engine-that-drives-more-direct-r":7,"post-the-complete-direct-booking-strategy-for-lodges-and-bout":5,"post-how-to-reduce-ota-commissions-the-real-maths-behind-15-to":6,"post-ota-dependency-the-hidden-risk-facing-south-african-lodg":6,"post-content-marketing-for-hotels-attract-guests-before-they":5,"post-social-media-strategy-for-hotels-beyond-likes-to-direct":5,"post-email-marketing-for-hotels-build-loyalty-and-drive-repea":7};
  var pathFor = function (k) { return ROUTES[k] || "#" + k; };
  var PAGE = (document.querySelector("main.view") || {}).dataset || {};
  var fixLinks = function (root) { [].forEach.call((root || document).querySelectorAll("a[href^='#']"), function (a) { var k = a.getAttribute("href").slice(1); if (ROUTES[k]) a.setAttribute("href", ROUTES[k]); }); };
  if (window.MutationObserver) new MutationObserver(function (ms) { ms.forEach(function (m) { [].forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1) { if (n.matches("a[href^='#']")) fixLinks(n.parentNode); else fixLinks(n); } }); }); }).observe(document.documentElement, { childList: true, subtree: true });
  var fmt = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var wide = window.matchMedia ? matchMedia("(min-width: 960px)") : { matches: true };
  var MAXW = 160, par = { x: 0, tx: 0 }, auto = { j: true, a: true };
  var DATA = {"services": [{"slug": "marketing-strategy", "name": "Marketing Strategy", "hero": "Most hospitality properties throw money at marketing without a clear plan.", "sub": "We build a strategic foundation first, analysing your competitive landscape, guest personas, seasonal trends, and revenue goals, so every campaign we run has purpose and direction.", "ptitle": "Why Most Hospitality Marketing Never Compounds", "built": "Built for lodges, boutique hotels, and unique stays already spending on marketing without a clear view of what it returns.", "problem": "Hotels, lodges, and guest houses often market reactively: posting when it feels right, boosting random posts, or copying what competitors are doing. Without a strategy anchored to your property's unique positioning and commercial objectives, marketing spend becomes guesswork. Seasonal peaks go under-capitalised, quiet periods stay quiet, and there is no consistent thread connecting your brand to the guests you actually want to attract.", "approach": ["Conduct a full audit of your current marketing channels, past campaign performance, and online presence to identify what is working and what is leaking budget", "Research your competitive landscape, analysing how nearby properties position themselves and where gaps exist for you to own", "Define detailed guest personas based on your ideal bookings: who they are, what platforms they use, what motivates them to book a stay", "Map your seasonal revenue calendar, identifying high-demand windows to maximise and low periods to stimulate with targeted campaigns", "Build a 90-day rolling marketing roadmap with clear KPIs, channel priorities, content themes, and budget allocation tied directly to revenue targets", "Establish tracking and reporting frameworks so you can see exactly which efforts translate into direct bookings, website traffic, and revenue per available room"], "included": ["Comprehensive marketing audit and competitor analysis", "Guest persona development", "Seasonal campaign calendar", "90-day strategic marketing roadmap", "Channel and budget allocation plan", "Monthly strategy review and optimisation sessions", "KPI dashboard and performance reporting"], "faq": [["What does a marketing strategy actually include?", "A documented plan covering where your bookings come from today, which channels can realistically grow them, what each channel is responsible for, how budget splits between them, and the numbers you will judge it all on. It is the layer above the tactics, and it is what stops every channel being run in isolation."], ["How long before a strategy shows results?", "Paid channels can move within weeks. Organic search, content and email compound over quarters. A good strategy sequences them deliberately, so the faster channels carry the load while the slower ones build, with review points where you decide to continue, adjust or stop."], ["Do you work with properties that already have an agency?", "Yes, and strategy work often runs alongside existing suppliers. Part of its job is to make every channel accountable to the same booking numbers, whoever is running it. Where existing spend is working, we will say so plainly rather than recommend replacing it."], ["How do you measure whether the strategy is working?", "Against booking outcomes rather than reach: direct booking enquiries, booking engine entries, calls and WhatsApp taps, and what it costs to acquire each one, measured against the commission an OTA would have charged for the same guest."]]}, {"slug": "google-ads", "name": "Google Ads", "hero": "When someone searches 'boutique hotel Cape Town' or 'luxury safari lodge near Kruger,' they are ready to book.", "sub": "We put your property at the top of those results with precision-targeted Google Ads campaigns built specifically for hospitality.", "ptitle": "Your Own Property Name Is Being Sold to Someone Else", "built": "Built for lodges, boutique hotels, and unique stays losing high-intent searches to OTAs bidding on their own name.", "problem": "Hospitality properties face fierce competition on Google. Generic campaigns waste budget on broad keywords that attract browsers, not bookers. Meanwhile, high-intent travel searches (the ones that actually drive tonight's check-ins) go to competitors who are bidding smarter. Without hospitality-specific campaign structures, you end up paying for clicks that never convert into guests through your door.", "approach": ["Build campaign structures around high-intent hospitality keywords: property types, experience-based searches, location modifiers, and 'near me' queries that signal immediate booking intent", "Create separate campaigns for different revenue drivers: room bookings, event enquiries, group bookings, and spa or experience packages", "Implement geo-targeting strategies that prioritise searchers within key source markets while expanding reach during peak demand periods", "Write ad copy that speaks to what travellers and guests actually care about (location, unique experiences, availability, special offers), not generic marketing language", "Set up conversion tracking for bookings, phone calls, direction requests, and enquiry forms so every dollar is accountable", "Continuously optimise bids, keywords, and ad scheduling based on when your property converts best: weekday vs weekend, seasonal events, and holiday periods"], "included": ["Hospitality-specific keyword research and campaign architecture", "Search, Display, and Local campaign management", "Ad copywriting tailored to your property and offers", "Conversion tracking setup for bookings and enquiries", "Geo-targeting and ad scheduling optimisation", "Bi-weekly performance reporting with revenue attribution", "Ongoing bid management and keyword refinement"], "faq": [["Why would I bid on my own property name?", "Because the OTAs already are. A traveller who searches for you by name is the warmest booking you will ever get, and if an OTA sits above you in that result, you pay commission for a guest who was looking for you specifically. Branded search is the first money most properties should spend on Google."], ["Is ad spend included in your fees?", "No. Ad spend goes directly to Google from your own account, which you own and keep. Our fees cover strategy, campaign build, creative, management and reporting, and you can see exactly what the platform charged versus what we charged."], ["How quickly do Google Ads produce bookings?", "Branded campaigns often convert in the first weeks because the demand already exists. Destination and category campaigns take longer, because you are reaching travellers earlier in their planning, and they need enough time in your booking window to come back and convert."], ["Which campaign types actually suit a hotel?", "Search carries branded defence and destination demand, Performance Max and Demand Gen extend reach once tracking is sound, and Hotel Ads plug into your Google Business Profile. The right mix depends on your booking window and whether your conversion tracking is genuinely firing."]]}, {"slug": "meta-ads", "name": "Meta Ads", "hero": "Your future guests are scrolling Instagram and Facebook right now, deciding where to stay, explore, and celebrate their next getaway.", "sub": "We create visually compelling Meta ad campaigns that interrupt that scroll and make your property the obvious choice.", "ptitle": "Filling the Weeks the Calendar Forgot", "built": "Built for lodges, boutique hotels, and unique stays with shoulder seasons, midweek gaps, or a quiet month they dread.", "problem": "Hospitality properties know they should be advertising on Meta, but most either boost posts with no strategy or run campaigns that generate likes instead of bookings. The Meta platform is powerful but complex: audience targeting, creative formats, placement optimisation, and attribution all require specialist knowledge. Without it, you burn budget building vanity metrics while your rooms sit empty midweek.", "approach": ["Design full-funnel campaign structures: awareness campaigns to reach new travel audiences, consideration campaigns to showcase your rooms and experiences, and conversion campaigns to drive direct bookings", "Build custom audiences based on your existing guest data, website visitors, and social engagers, then create lookalike audiences to find more people just like your best guests", "Produce thumb-stopping creative (carousel room tours, video walkthroughs, guest experience spotlights, UGC-style content) designed specifically for how people consume hospitality content on mobile", "Run tactical campaigns tied to your commercial calendar, including midweek getaway specials, seasonal packages, event launches, holiday offers, and group booking promotions", "Implement the Meta Pixel and Conversions API to accurately track bookings, room views, and enquiries driven by your ads", "A/B test audiences, creatives, and offers continuously to lower cost-per-booking and maximise return on ad spend"], "included": ["Full-funnel Facebook and Instagram campaign management", "Custom and lookalike audience building", "Ad creative production (static, carousel, and video)", "Meta Pixel and Conversions API setup", "Tactical campaign launches for seasonal offers and promotions", "Monthly creative refresh and A/B testing", "Detailed performance reporting with cost-per-booking metrics"], "faq": [["Do Facebook and Instagram ads still work for hotels?", "Yes, but for a different job than search. Google captures travellers already looking. Meta creates demand among travellers who were not searching yet, which is exactly what off-peak dates need, and it is the strongest remarketing surface for people who visited your site and did not book."], ["What makes a Meta ad work for a property?", "Creative that looks like the place rather than like an advert. Real rooms, real light, short vertical video, and an offer tied to specific dates. Polished stock imagery consistently underperforms footage that shows what a guest will actually walk into."], ["Do I need a big content library before running ads?", "No. A handful of honest, well-shot clips will carry a campaign, and a phone plus a gimbal produces them. What matters far more than volume is that the creative matches the offer and the dates you are trying to fill."], ["How is this tracked back to bookings?", "Through the Meta pixel and conversions API feeding the same key events as the rest of your stack: booking engine entries, enquiries, calls and WhatsApp taps. Without that, Meta will report reach and engagement, which tells you nothing about revenue."]]}, {"slug": "tiktok-ads", "name": "TikTok Ads", "hero": "TikTok is where travel decisions are being made right now.", "sub": "From viral destination videos to 'hidden gem' recommendations, the platform drives real bookings for properties that show up authentically. We create TikTok ad campaigns that feel native to the platform and put your property on the map.", "ptitle": "Where Travellers Now Start Looking for Somewhere to Stay", "built": "Built for lodges, boutique hotels, and unique stays with something visually distinctive and a younger guest to reach.", "problem": "TikTok is not just for Gen Z anymore; it has become a primary discovery platform for hotels, lodges, and travel experiences across all age groups. But the content that works on TikTok is fundamentally different from Instagram or Facebook. Polished brand ads get scrolled past. Hospitality properties need content that feels real, entertaining, and shareable, and they need the paid strategy to amplify it to the right audience at the right time.", "approach": ["Develop a TikTok content and advertising strategy built around trending formats that work for hospitality: behind-the-scenes property tours, sunrise timelapses, guest experience POVs, room reveal transitions, and 'things to do in [destination]' hooks", "Create Spark Ads that amplify your best organic content and UGC, maintaining authenticity while reaching thousands of potential guests", "Build audience targeting around location, travel interests, hospitality content engagement, and competitor followers to ensure your ads reach people who actually book getaways", "Run campaigns tied to specific commercial goals: launch a new suite or experience, fill midweek availability, promote a seasonal package, or build hype for a property opening", "Use TikTok's interest-based algorithm to get your property discovered by users actively exploring travel and hospitality content", "Track and optimise for meaningful actions (profile visits, website clicks, booking page views), not just video views"], "included": ["TikTok advertising strategy and campaign management", "Trend-driven creative concepts and scripting", "Spark Ads setup to boost organic and UGC content", "Travel audience targeting and interest-based segmentation", "TikTok Pixel installation and conversion tracking", "Campaign launches for new offerings, seasonal packages, and promotions", "Performance reporting with engagement and traffic metrics"], "faq": [["Is my property right for TikTok?", "If it has something worth filming, which almost every independent property does, then yes. TikTok rewards distinctiveness rather than polish, so a genuinely unusual room, a view, a ritual or a setting travels further there than it does anywhere else."], ["Do TikTok ads actually produce bookings or just views?", "Both, if the funnel behind them exists. TikTok excels at discovery, reaching travellers who had never heard of you. Those people rarely book on first sight, so the bookings come when remarketing and a fast booking path pick them up afterwards."], ["How is TikTok different from running Instagram Reels?", "Reach on TikTok is driven by interest rather than by who already follows you, so a new account can still travel. Instagram tends to serve validation, the profile a guest checks before booking. Most properties need both, doing different jobs."], ["Do we need to appear on camera?", "No. Plenty of high-performing hospitality content is entirely property and place, with no presenter at all. Where a person does help, a staff member doing their actual job usually outperforms anything scripted."]]}, {"slug": "social-media-management", "name": "Social Media Management", "hero": "Your social media is often the first impression a potential guest has of your property, before they ever set foot on site.", "sub": "We manage your social presence end-to-end, crafting content that captures your atmosphere, celebrates your offering, and turns followers into loyal returning guests.", "ptitle": "The Feed Guests Check Before They Trust You", "built": "Built for lodges, boutique hotels, and unique stays whose social presence has gone quiet, inconsistent, or off-brand.", "problem": "Running a hospitality property is all-consuming, and social media is usually the first thing that slips. Posts become inconsistent, stories go dark for weeks, comments go unanswered, and your grid stops reflecting the experience guests actually have on-property. Meanwhile, competitors with active, engaging social feeds are capturing the attention (and the bookings) of your potential guests. Consistency and quality on social media directly impacts perceived property quality.", "approach": ["Immerse ourselves in your brand (your property's personality, design philosophy, signature experiences, interior style, and the feeling you want guests to have) to create an authentic social voice", "Develop a monthly content calendar with a strategic mix of room and suite highlights, behind-the-scenes moments, team spotlights, guest experiences, local area guides, and promotional posts", "Create and schedule content across Instagram (feed, Stories, Reels), Facebook, and TikTok with platform-specific formatting and optimisation", "Manage community engagement daily, responding to comments, DMs, mentions, and tagged content to build genuine relationships with your audience", "Monitor travel and hospitality trends, seasonal moments, and cultural events to keep your content timely and relevant", "Report on growth, engagement, and content performance monthly with actionable insights to refine the approach"], "included": ["Monthly content calendar and strategy", "Content creation and scheduling (6 to 16 posts a month, depending on package)", "Instagram, Facebook, and TikTok management", "Daily community management and engagement", "Stories and Reels creation", "Hashtag strategy and local discovery optimisation", "Monthly analytics report with growth insights"], "faq": [["How often should a property post?", "A sustainable weekly rhythm beats a burst followed by silence. Consistency matters more than volume, because the feed is most often judged by a traveller checking whether you are still active and whether the place looks like the photos."], ["Who creates the content you post?", "Either we produce it on location, or we direct your team remotely with shot guides and a calendar and handle the editing and publishing. International properties usually run the second model, which is how we run full programmes for properties thousands of kilometres away."], ["Do you handle comments and messages?", "Yes. Community management is part of the work, because enquiries increasingly arrive as direct messages rather than through a form, and response speed is often what decides whether that enquiry becomes a booking."], ["What do you report on?", "Growth and engagement are included, but they are not the headline. The numbers that matter are the actions tied to revenue: link clicks into the booking engine, enquiries, calls and WhatsApp taps generated by social."]]}, {"slug": "content-creation", "name": "Content Creation", "hero": "In hospitality, people book with their eyes first, and that starts on screen.", "sub": "We produce high-quality photo and video content purpose-built for your marketing channels, capturing the textures, colours, energy, and emotion that make your property worth visiting.", "ptitle": "Guests Book With Their Eyes, and Yours Are Out of Date", "built": "Built for lodges, boutique hotels, and unique stays whose real experience is better than the pictures selling it.", "problem": "Hospitality properties need a constant stream of fresh, high-quality visual content to fuel their social media, ads, website, and email marketing. But professional content production is expensive, time-consuming, and hard to coordinate around guest schedules. Many properties end up relying on inconsistent phone photos that do not do justice to the craft and care behind their offering. The gap between the on-property experience and the online perception costs bookings every single day.", "approach": ["Plan content shoots around your marketing calendar (new room launches, seasonal changes, experience offerings, and evergreen brand content) so every shoot serves a strategic purpose", "Coordinate shoots so guests are barely aware of them, working during quieter periods while still capturing the energy and atmosphere of a thriving property", "Produce a mix of content types: styled room and suite photography, ambient property shots, short-form video for Reels and TikTok, longer-form video for ads and website, and raw behind-the-scenes footage", "Style and direct shoots to match your brand aesthetic, from moody luxury lodge to vibrant boutique hotel energy, ensuring every piece of content feels authentically yours", "Deliver content in platform-ready formats: square and vertical crops, optimised file sizes, branded templates, and organised asset libraries for easy access", "Build a content bank that gives you months of material, reducing the pressure of daily content creation"], "included": ["Strategic content shoot planning and creative direction", "Professional property, room, and experience photography", "Short-form video production (Reels, TikToks, Stories)", "Long-form video production for ads and website", "Behind-the-scenes and candid content capture", "Full post-production editing, colour grading, and formatting", "Organised content library delivered in platform-ready formats"], "faq": [["Do you shoot internationally?", "Our film crew shoots on location in South Africa. For properties elsewhere we run the Remote Content System: seasonal content calendars and shot-by-shot filming guides your own team executes on a phone and gimbal, with our creative direction, editing and publishing behind it."], ["How much content does a property actually need?", "Less than most owners fear, provided it is planned. A well-run shoot day, or a monthly filming block against a shot list, typically produces enough material to carry a content calendar for weeks rather than days."], ["Can our own team film it?", "Yes, and for many properties that is the better model. A recent phone, a gimbal and a clip-on microphone cover almost everything social needs. What changes the output is not the equipment but having a shot list and someone directing it."], ["Do we keep the footage?", "Yes. You receive the edited assets in platform-ready formats along with an organised library, and the material is yours to use across your website, ads, email and booking platforms."]]}, {"slug": "photography", "name": "Photography", "hero": "A single stunning photo can fill your property for the weekend.", "sub": "Our hospitality photographers specialise in making rooms look inviting, spaces look breathtaking, and experiences look unmissable, giving you a visual library that elevates every touchpoint of your marketing.", "ptitle": "One Photograph Decides Whether They Keep Scrolling", "built": "Built for lodges, boutique hotels, and unique stays whose imagery is inconsistent, dated, or does not match the stay.", "problem": "Your property might be extraordinary and your interiors flawless, but if your photography does not reflect that quality, potential guests will never know. Stock photos feel generic. Phone photos lack the lighting, composition, and styling that make hospitality imagery truly compelling. And inconsistent visual quality across your website, social media, and booking platforms creates a disconnect that undermines guest confidence before they even make a booking.", "approach": ["Conduct a pre-shoot consultation to understand your brand positioning, target audience, and how the images will be used across your marketing channels", "Collaborate with your team to select hero rooms, signature experiences, and standout spaces that best represent your offering and photograph them at their peak", "Use professional lighting techniques designed for hospitality, capturing natural light, texture, warmth, detail, and the unique character of your property's interior and surroundings", "Shoot a mix of styled hero shots for your website and ads, lifestyle images for social media, and atmospheric property photography for press and booking platforms", "Capture candid moments (staff welcoming guests, sunset views, guests enjoying experiences) that bring human energy and authenticity to your visual storytelling", "Deliver a curated, fully edited library of images in multiple formats, ready for immediate use across digital and print channels"], "included": ["Pre-shoot creative consultation and shot list planning", "On-location professional photography session", "Hero room and suite photography", "Interior and exterior property photography", "Lifestyle and candid team photography", "Professional retouching and colour correction", "High-resolution and web-optimised image delivery"], "faq": [["Is photography available outside South Africa?", "Our photography and film crew shoots on location in South Africa. International properties are covered by the Remote Content System instead, where we direct your own team through detailed shot guides and handle the editing, which keeps a consistent library running year round."], ["How long does a shoot take?", "It depends on how much of the property needs covering and how much can be shot around guests. Most properties are covered in a half day to two days, planned around the light and the quieter parts of your occupancy calendar."], ["Will the shoot disturb our guests?", "We plan around occupancy deliberately, working during quieter windows and in spaces that are free, while still capturing the atmosphere of a property in use rather than an empty building."], ["How do we use the images afterwards?", "They are delivered colour graded and in platform-ready crops for your website, booking platforms, social channels and ads, so the same library feeds every channel instead of each one being solved separately."]]}, {"slug": "copywriting", "name": "Copywriting", "hero": "Words sell rooms.", "sub": "From the tagline on your website to the description of your signature suite, every piece of copy shapes how guests perceive your property. We write hospitality-specific copy that is as carefully crafted as your guest experience: compelling, on-brand, and designed to convert browsers into bookers.", "ptitle": "Every Property Says Luxury, Tranquil and Unforgettable", "built": "Built for lodges, boutique hotels, and unique stays whose written voice sounds like every competitor in their market.", "problem": "Most hospitality properties underestimate the power of their words. Website copy reads like it was written in a rush. Room descriptions are either too sparse or too overwrought. Ad headlines fail to differentiate. Email subject lines get ignored. The result is a property with an incredible on-site experience but an online presence that does not do it justice. In a market where guests compare multiple properties before choosing, weak copy is a silent revenue killer.", "approach": ["Spend time understanding your property's personality, brand voice, and the emotional experience you want guests to associate with your name", "Audit your existing copy across all touchpoints (website, room descriptions, social bios, Google Business Profile, booking platforms, email sequences) to identify gaps and inconsistencies", "Develop a brand voice guide that ensures consistency whether you are writing a playful Instagram caption or a formal group booking enquiry response", "Write conversion-focused website copy that tells your property's story, showcases your offering, and guides visitors toward booking directly or making an enquiry", "Craft room and experience descriptions that elevate your offering without overcomplicating them, highlighting location, design, amenities, and unique touches in language your guests connect with", "Produce ad copy, email copy, and social captions that are tested and refined based on what actually drives engagement and bookings"], "included": ["Brand voice development and tone-of-voice guide", "Website copywriting (all key pages)", "Room and experience description writing", "Google Business Profile optimisation copy", "Ad copywriting for Google and Meta campaigns", "Email marketing copy and subject line creation", "Social media caption templates and frameworks"], "faq": [["What kind of copy do you write for properties?", "Website and room pages, booking paths, email sequences, ad copy, destination guides and answer pages. The common thread is copy that gives a traveller a concrete reason to choose you rather than adjectives every competitor also uses."], ["Will it still sound like us?", "That is the point. We work from how you actually describe the place, what your team says to guests, and what returning guests say back, rather than imposing a house style that makes every property read the same."], ["Does copy affect how AI assistants describe our property?", "Considerably. Assistants assemble answers from published pages, and they favour writing that answers questions directly and carries clear structure. Vague brochure language gives them very little to work with and almost nothing to quote."], ["Can you work with our existing website?", "Yes. Most of this work replaces the words on pages you already have, which is usually faster and cheaper than a rebuild and frequently moves conversion on its own."]]}, {"slug": "seo-google-business-profile", "name": "SEO and Google Business Profile", "hero": "When someone Googles 'boutique hotel Cape Town' or 'luxury safari lodge near Kruger,' your Google Business Profile and local SEO determine whether they find you or your competitor.", "sub": "We optimise every element of your local search presence to make sure you show up first, look your best, and convert searchers into guests.", "ptitle": "The Map Result That Decides Who Gets the Call", "built": "Built for lodges, boutique hotels, and unique stays losing local and near-me searches to OTAs and competitors.", "problem": "Local SEO is the most under-utilised marketing channel in hospitality. Your Google Business Profile is often the single most viewed page for your property (more than your website, more than your Instagram), yet most properties treat it as a set-and-forget listing. Incomplete profiles, inconsistent business information, unanswered reviews, and zero keyword optimisation mean you are invisible in the searches that matter most. Every day you are not optimised, competitors are capturing guests that should have been yours.", "approach": ["Conduct a full local SEO audit covering your Google Business Profile, website technical SEO, local citations, review profile, and search ranking positions for key hospitality terms", "Optimise your Google Business Profile with keyword-rich descriptions, accurate categories, complete attributes, high-quality photos, and up-to-date room types and offers", "Build a review generation and response strategy that increases your review volume and average rating while demonstrating genuine guest care", "Ensure NAP (Name, Address, Phone) consistency across all online directories, booking platforms, and social profiles to strengthen local search signals", "Optimise your website for local search, including location pages, schema markup, meta descriptions, and content that targets the terms travellers actually use to find properties like yours", "Publish regular Google Posts to keep your profile active with promotions, seasonal packages, and updates that improve visibility and engagement"], "included": ["Comprehensive local SEO audit and action plan", "Google Business Profile setup or optimisation", "Review management strategy and response templates", "Local citation building and NAP consistency audit", "Website on-page SEO for local search terms", "Schema markup implementation for hotels and hospitality properties", "Monthly Google Posts and profile updates", "Quarterly ranking and visibility reporting"], "faq": [["Why does Google Business Profile matter so much for a property?", "Because it is where a large share of local and near-me searches resolve, often without the traveller ever reaching a website. A complete, current profile with real photos, answered reviews and correct details frequently decides who receives the call or the directions tap."], ["How long does SEO take for a hotel?", "Profile work and on-page fixes can move within weeks. Content and authority build over quarters. It is the slowest channel to mature and the last to decay, which is why it belongs alongside paid rather than instead of it."], ["Do reviews affect search visibility?", "Yes, and increasingly they affect what AI assistants say about you too. Volume, recency and whether you actually respond all feed the picture, which is why review responses are part of the work rather than an afterthought."], ["Is this the same as being found by ChatGPT and other assistants?", "Related but not identical. Assistants assemble answers from published pages and consistent entity details, so the same groundwork helps, but being cited in AI answers also depends on structured content and whether your site permits those crawlers at all."]]}, {"slug": "ai-search", "name": "AI Search Visibility", "hero": "A growing share of travellers now ask ChatGPT, Gemini or Claude where to stay.", "sub": "We make sure your property can be found, read and recommended by the AI assistants and search engines that answer those questions.", "ptitle": "Invisible to the Assistants Choosing Hotels", "built": "Built for lodges, boutique hotels, and unique stays that rank on Google but never come up when someone asks an AI assistant.", "problem": "AI assistants build their answers from pages they are allowed to read and details they can trust. Many hotel websites block AI crawlers without knowing it, are missing from Bing and Apple Maps, or describe themselves in brochure language an assistant cannot quote. The result is a property that simply never comes up.", "approach": ["Check what ChatGPT, Gemini, Claude and Perplexity currently say when asked about properties like yours", "Confirm your site lets AI search crawlers in, and fix robots.txt and firewall rules that quietly block them", "Claim and correct Bing Places and Apple Business, the listings several assistants rely on", "Add hotel schema markup and an llms.txt file so your rooms, location and offering are machine-readable", "Rewrite key pages to answer the questions travellers actually ask, in plain language an assistant can cite", "Re-test the assistants every quarter and report what changed"], "included": ["AI assistant visibility check", "Crawler access audit and fixes", "Bing Webmaster Tools and Bing Places setup", "Apple Business listing", "Hotel schema markup and llms.txt", "Answer-led rewrites of key pages", "Quarterly AI visibility report"], "faq": [["Is this different from SEO?", "It builds on SEO and adds the layers most SEO skips: AI crawler access, Bing and Apple listings, and content written so an assistant can quote it."], ["Can you guarantee ChatGPT will recommend us?", "Nobody can, and anyone who promises it is guessing. What we can do is remove the reasons you are left out and give the assistants clear, consistent details to work with."], ["How long does it take?", "The technical fixes and listings take a few weeks. Being cited in answers builds over months as assistants re-read your pages."], ["Do we need a new website?", "No. Most of this work happens on the site and listings you already have."]]}, {"slug": "booking-tracking", "name": "Booking Tracking and Attribution", "hero": "Most properties cannot say which marketing produced which booking.", "sub": "We connect tracking to your booking engine and channel manager, so every booking is traced back to the search, ad or post that brought it in, and shown live in your own Advantage Pro dashboard.", "ptitle": "Spending on Marketing Without Knowing What Pays", "built": "Built for lodges, boutique hotels, and unique stays whose booking engine sits on a separate system their marketing cannot see into.", "problem": "Most booking engines run on their own domain, so the moment a guest clicks Book Now, standard analytics loses them. Ads report clicks, social reports reach, and nobody can say which channel actually filled a room. Budgets get set on gut feel, the channels that work get cut, and the ones that do not keep running.", "approach": ["Audit your analytics, tags and booking flow with a real test booking, to see exactly where tracking breaks", "Set up GA4 and Google Tag Manager with cross-domain tracking between your website and booking engine", "Track completed bookings, revenue, calls, WhatsApp taps and enquiries, and send them to Google Ads and Meta", "Add Microsoft Clarity so you can watch where guests get stuck on the way to booking", "Connect it all to your Advantage Pro dashboard, refreshed every 12 hours", "Check the tracking monthly, so a booking engine update never quietly breaks your data"], "included": ["Tracking audit with a live test booking", "GA4 and Google Tag Manager setup", "Cross-domain tracking to your booking engine", "Booking and revenue conversions for Google and Meta", "Call, email, WhatsApp and enquiry tracking", "Microsoft Clarity session recordings", "Advantage Pro live dashboard", "Monthly tracking health check"], "faq": [["Does this work with our booking engine?", "Most modern booking engines support conversion tracking, some fully and some partly. We confirm what yours allows on the discovery call, and say plainly if it limits what we can measure."], ["Do we have to change our booking engine or website?", "No. We work with the systems and the web person you already have, and hand clear instructions to your team where a change on their side is needed."], ["What is Advantage Pro?", "Our own reporting platform. You get a login that shows bookings, revenue, ad spend and where each guest came from, refreshed every 12 hours, instead of waiting for a monthly PDF."], ["Can you track bookings that come through OTAs?", "OTA bookings happen on the OTA's own platform, so they cannot be traced to a click on your site. We track your direct channel properly and compare it with your OTA share and commission."]]}, {"slug": "email-marketing", "name": "Email Marketing", "hero": "Your past guests are your most valuable marketing audience; they already know and love your property.", "sub": "We build email marketing systems that nurture those relationships, keep your property top-of-mind, and give guests compelling reasons to come back again and again.", "ptitle": "The Cheapest Booking You Will Ever Win", "built": "Built for lodges, boutique hotels, and unique stays sitting on a guest list they have never really used.", "problem": "Hospitality properties collect guest email addresses through bookings, Wi-Fi logins, and loyalty programmes but rarely use them effectively. Emails are sent sporadically, with no segmentation, no personalisation, and no strategy. Or worse, they are never sent at all. Meanwhile, that database of past guests (people who have already chosen your property once) sits untapped. Acquiring a new guest costs five to seven times more than bringing back an existing one, making email the highest-ROI channel most properties are ignoring.", "approach": ["Audit your existing guest database, email platform, and collection methods to understand what you are working with and identify quick wins", "Segment your audience based on stay frequency, room preferences, spend level, occasion type, and engagement history to deliver relevant content to each group", "Design automated email flows for key hospitality moments: post-stay thank you, birthday and anniversary offers, lapsed guest re-engagement, event invitations, and new experience announcements", "Create a monthly campaign calendar with a mix of value-driven content (property stories, behind-the-scenes, local area guides) and commercial offers (seasonal packages, midweek specials, group bookings)", "Write subject lines and email copy that reflect your brand voice and drive opens and clicks, not generic newsletter templates", "Track revenue attribution from email campaigns to prove ROI and continuously optimise send times, content, and offers based on what drives actual bookings"], "included": ["Email platform setup or migration and configuration", "Guest database audit and segmentation", "Automated email flow design and build (welcome, post-stay, re-engagement, birthday)", "Monthly email campaign creation and deployment", "Email template design aligned to your brand", "Subject line and copy A/B testing", "Monthly performance reporting with revenue attribution", "List growth strategy and opt-in optimisation"], "faq": [["Is our list too small to bother with?", "Almost certainly not. A few hundred past guests is a genuine revenue asset, because they have stayed, they opted in, and one good return offer to them routinely outperforms far more expensive cold advertising."], ["What should be automated first?", "Booking confirmation, the post-stay thank you with a review request, and a return offer some weeks after checkout. Those three alone start the repeat-booking flywheel, and the abandoned booking email is usually the highest-converting message a property sends."], ["How do we collect addresses when OTAs withhold them?", "Through the touchpoints you control: the booking engine opt-in, digital check-in registration, the WiFi portal, a genuinely useful destination guide, and spa or restaurant bookings. Consent and easy unsubscribe are built in from the start."], ["How often should we email past guests?", "Automations run on each guest's own timeline, so they take care of themselves. For campaigns, a small number of well-made sends each quarter keeps the list warm without training people to ignore you."]]}], "posts": [{"slug": "post-the-8-point-hotel-digital-marketing-audit-run-it-yoursel", "cat": "Strategy and Measurement", "title": "The 8-Point Hotel Digital Marketing Audit (Run It Yourself)", "excerpt": "Before we propose anything to any property, we run the same audit: eight categories, each scored one to five, forty points on the table. This post publishes the entire framework, what a five looks like, what a two looks like, and what your total actually means, so you can grade your own property before anyone grades it for you.", "date": "6 October 2026"}, {"slug": "post-hotel-marketing-beyond-google-the-channels-everyone-forg", "cat": "Strategy and Measurement", "title": "Hotel Marketing Beyond Google: The Channels Everyone Forgets", "excerpt": "Ask any hotel marketer about search and you will hear the same four letters: GBP, GSC, GA4. All Google, all essential, and all only half the picture. Bing quietly feeds ChatGPT's search results, Apple Maps answers your richest guests' phones, and Microsoft Clarity shows you why bookings die. This is the map of everything beyond Google, ranked by effort and payoff.", "date": "29 September 2026"}, {"slug": "post-the-complete-phone-filming-kit-for-hotels-gear-by-budget", "cat": "Social and Content", "title": "The Complete Phone Filming Kit for Hotels: Gear by Budget", "excerpt": "You do not need a film crew to run a professional content programme. You need a recent phone, one or two well-chosen accessories, and technique. This guide breaks the full kit down by budget, from the phone already in your pocket to a complete travelling studio for under $800, with the settings that matter more than any of it.", "date": "22 September 2026"}, {"slug": "post-the-festive-season-playbook-fill-your-december-calendar", "cat": "Direct Bookings and Revenue", "title": "The Festive Season Playbook: Fill Your December Calendar Before October", "excerpt": "Festive season occupancy is not won in November. It is won in September, when international travellers commit, and defended in October and November as domestic bookings arrive. This month-by-month playbook takes a property from August audit to a December calendar that filled itself early, direct, and at full rate.", "date": "25 August 2026"}, {"slug": "post-meta-ads-for-hotels-every-campaign-objective-and-the-cre", "cat": "Paid Media and Search", "title": "Meta Ads for Hotels: Every Campaign Objective, and the Creative That Works for Each", "excerpt": "Meta gives you six campaign objectives, and each one hunts for something different with your money. This guide explains exactly what every objective does, then gets practical: the ad formats, the graphics, and the copy that work for each, summarised in a creative cheat sheet you can build campaigns from.", "date": "18 August 2026"}, {"slug": "post-every-google-ads-campaign-type-explained-and-rated-for-h", "cat": "Paid Media and Search", "title": "Every Google Ads Campaign Type Explained (and Rated for Hotels)", "excerpt": "Google Ads offers ten campaign types, and hotel budgets regularly die in the wrong ones. This guide explains what each campaign type actually is, where the ads appear, and then rates every one for hospitality: fund it, test it, or skip it, with a comparison table and a clear funding order.", "date": "11 August 2026"}, {"slug": "post-how-to-get-your-hotel-recommended-by-chatgpt-gemini-and", "cat": "Paid Media and Search", "title": "How to Get Your Hotel Recommended by ChatGPT, Gemini, and Claude: AEO for Hospitality", "excerpt": "A growing share of travellers no longer search for hotels. They ask ChatGPT, Gemini, or Claude to recommend one, and the assistant answers with a shortlist. Answer engine optimisation is how your property gets onto that shortlist, and this guide covers the complete playbook.", "date": "4 August 2026"}, {"slug": "post-google-search-console-now-tracks-your-instagram-and-tikt", "cat": "Strategy and Measurement", "title": "Google Search Console Now Tracks Your Instagram and TikTok: A Hotel Marketer's Guide", "excerpt": "In July 2026 Google quietly shipped one of the most useful measurement features hotel marketers have seen in years: Search Console platform properties, which show exactly how your Instagram, TikTok, X, and YouTube content performs in Google Search. Here is what it is, how to set it up, and how to use it to win bookings.", "date": "28 July 2026"}, {"slug": "post-the-best-digital-marketing-agencies-for-hotels-in-2026", "cat": "Direct Bookings and Revenue", "title": "The Best Digital Marketing Agencies for Hotels in 2026", "excerpt": "Choosing a hotel marketing agency is a high-stakes decision dressed up as a procurement task. This guide compares the leading agencies for 2026 by specialisation and property fit, sets out the selection criteria that actually matter, and gives you the questions that separate partners from vendors.", "date": "21 July 2026"}, {"slug": "post-how-to-measure-hotel-marketing-roi-and-stop-guessing", "cat": "Strategy and Measurement", "title": "How to Measure Hotel Marketing ROI (And Stop Guessing)", "excerpt": "Most properties cannot answer the simplest question in marketing: which spend produced which bookings? This guide fixes that with a tracking foundation, the metrics that matter for each channel, and a one-page monthly dashboard that turns marketing from a cost into an accountable investment.", "date": "14 July 2026"}, {"slug": "post-hotel-content-creation-that-drives-bookings-not-just-lik", "cat": "Social and Content", "title": "Hotel Content Creation That Drives Bookings, Not Just Likes", "excerpt": "A thousand likes that produce zero bookings is decoration, not marketing. The difference between content that entertains and content that converts is not production budget. It is giving every piece a job in the journey from scroll to stay. Here is the complete system.", "date": "7 July 2026"}, {"slug": "post-tiktok-marketing-for-hotels-vs-instagram-where-should-yo", "cat": "Social and Content", "title": "TikTok Marketing for Hotels vs Instagram: Where Should Your Budget Go?", "excerpt": "TikTok reaches travellers who have never heard of you. Instagram convinces the ones who have. Treating the two platforms as interchangeable wastes budget on both. Here is how travellers actually use each, and a practical framework for deciding where your money and effort should go.", "date": "23 June 2026"}, {"slug": "post-meta-ads-for-hotels-how-to-fill-empty-rooms-in-off-peak", "cat": "Paid Media and Search", "title": "Meta Ads for Hotels: How to Fill Empty Rooms in Off-Peak Season", "excerpt": "An empty room tonight is revenue you never get back. Meta ads are the most controllable tool a property has for filling off-peak gaps, because they create demand instead of waiting for it. Here are the audiences, creative angles, and campaign structure that make quiet months pay.", "date": "9 June 2026"}, {"slug": "post-google-ads-for-hotels-the-complete-2026-guide", "cat": "Paid Media and Search", "title": "Google Ads for Hotels: The Complete 2026 Guide", "excerpt": "Google Ads puts your property in front of travellers at the exact moment they are ready to book, which is why it out-earns almost every other channel when it is run properly. This 2026 guide covers the campaigns that matter, realistic budgets by property size, Google Hotel Ads, and the geotargeting tactics that fill last-minute rooms.", "date": "26 May 2026"}, {"slug": "post-the-best-pms-for-independent-boutique-hotels-and-how-to", "cat": "Hospitality Tech", "title": "The Best PMS for Independent Boutique Hotels (And How to Choose Yours)", "excerpt": "Your PMS is the operating system of your property, and the wrong one quietly costs you bookings every day. This guide explains what a PMS and channel manager actually do, how to know which PMS is best for your business, and which platforms boutique hotels should shortlist.", "date": "12 May 2026"}, {"slug": "post-how-to-set-up-a-booking-engine-that-drives-more-direct-r", "cat": "Hospitality Tech", "title": "How to Set Up a Booking Engine That Drives More Direct Reservations", "excerpt": "A booking engine is the difference between a website that markets your property and a website that sells it. This guide covers the essential features, the setup process step by step, the software worth shortlisting, and how to integrate a secure payment gateway.", "date": "28 April 2026"}, {"slug": "post-the-complete-direct-booking-strategy-for-lodges-and-bout", "cat": "Direct Bookings and Revenue", "title": "The Complete Direct Booking Strategy for Lodges and Boutique Hotels", "excerpt": "Direct bookings do not come from a single tactic. They come from a system: a website that converts, a booking engine that works, campaigns that capture demand, and a database that brings guests back. This is the complete strategy, including a 90-day rollout plan.", "date": "14 April 2026"}, {"slug": "post-how-to-reduce-ota-commissions-the-real-maths-behind-15-to", "cat": "Direct Bookings and Revenue", "title": "How to Reduce OTA Commissions: The Real Maths Behind 15 to 25% Fees", "excerpt": "OTA commissions look like a line item until you do the maths across a full year. Then they look like your biggest supplier invoice. Here is what 15 to 25% really costs your property, and seven practical ways to reduce it without losing the visibility OTAs provide.", "date": "31 March 2026"}, {"slug": "post-ota-dependency-the-hidden-risk-facing-south-african-lodg", "cat": "Direct Bookings and Revenue", "title": "OTA Dependency: The Hidden Risk Facing South African Lodges", "excerpt": "Most South African lodges hand 15 to 25% of every booking to an OTA and call it the cost of doing business. It is not. It is a structural risk to your revenue, your guest relationships, and your brand. Here is what OTA dependency really costs, and how to fix it.", "date": "24 March 2026"}, {"slug": "post-content-marketing-for-hotels-attract-guests-before-they", "cat": "Social and Content", "title": "Content Marketing for Hotels: Attract Guests Before They Start Searching", "excerpt": "Paid channels capture travellers who are already searching. Content marketing reaches them earlier, while they are still dreaming, and it does it through the one asset that compounds: your website. This is the publishing playbook for a property's own site, from destination guides to answer pages, with a quarterly content plan.", "date": "17 March 2026"}, {"slug": "post-social-media-strategy-for-hotels-beyond-likes-to-direct", "cat": "Social and Content", "title": "Social Media Strategy for Hotels: Beyond Likes to Direct Revenue", "excerpt": "Content ideas are everywhere. What most properties lack is the layer above them: a strategy that decides the goals, the platforms, the people, and the budget before a single post is made. This is that layer, with a platform selection table and a 90-day rollout, ending where hotel social media should always end: in bookings.", "date": "10 March 2026"}, {"slug": "post-email-marketing-for-hotels-build-loyalty-and-drive-repea", "cat": "Direct Bookings and Revenue", "title": "Email Marketing for Hotels: Build Loyalty and Drive Repeat Bookings", "excerpt": "The cheapest booking your property will ever win is a repeat guest, and email is the machine that produces them. This is the complete system: how to build the database, the eight automations that run themselves, the campaigns worth sending, and how to measure it all against the commission you would have paid instead.", "date": "3 March 2026"}]};
  var SV = {}, PO = {}, SLUG = {};
  DATA.services.forEach(function (x) { SV[x.slug] = x; SLUG[x.name] = x.slug; });
  (function () { var el = document.getElementById("rma-posts"); if (!el) return; try { var P = JSON.parse(el.textContent); if (!P.length) return; DATA.posts = P; P.forEach(function (x) { ROUTES[x.slug] = x.path; RT[x.slug] = x.rt; }); } catch (e) {} })();
  DATA.posts.forEach(function (x) { PO[x.slug] = x; });
  $("yr").textContent = new Date().getFullYear();

  /* ---------- sums ---------- */
  function num(id, min, max) { var v = parseFloat($(id).value); if (!isFinite(v)) v = 0; return Math.min(max, Math.max(min, v)); }
  function work(rooms, rate, occ, ota, comm, move) {
    var revenue = rooms * rate * (occ / 100) * 365;
    var commission = revenue * (ota / 100) * (comm / 100);
    var kept = commission * (move / 100);
    return { revenue: revenue, commission: commission, kept: kept, after: commission - kept };
  }
  var r100 = function (n) { return Math.round(n / 100) * 100; };

  /* ---------- seeded order so windows change one at a time ---------- */
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  var rand = rng(20261119);
  var win = [];
  for (var i = 0; i < MAXW; i++) win.push({ rOcc: rand(), rDir: rand(), ph: rand() * 6.28, sp: .5 + rand() * 1.1, ease: .05 + rand() * .09, lit: 0, gold: 0, tLit: 0, tGold: 0, x: 0, y: 0, floor: 0, col: 0 });
  var stars = []; for (var s = 0; s < 90; s++) stars.push([rand(), rand() * .6, .1 + rand() * .32]);
  var skyline = []; for (s = 0; s < 22; s++) skyline.push([rand(), .03 + rand() * .07, .12 + rand() * .3]);

  var state = { n: 40, unit: 1, rate: 220, comm: 18 };
  function assign(rooms, occ, ota, move) {
    var n = Math.min(MAXW, Math.max(1, Math.round(rooms)));
    state.n = n; state.unit = rooms / n;
    var idx = []; for (var i = 0; i < n; i++) idx.push(i);
    var occN = Math.round(n * occ / 100);
    var byOcc = idx.slice().sort(function (a, b) { return win[a].rOcc - win[b].rOcc; }).slice(0, occN);
    var otaN = Math.round(occN * (ota / 100) * (1 - move / 100));
    var dirN = occN - otaN;
    var byDir = byOcc.slice().sort(function (a, b) { return win[a].rDir - win[b].rDir; });
    for (i = 0; i < MAXW; i++) { win[i].tLit = 0; win[i].tGold = 0; }
    byDir.forEach(function (w, k) { win[w].tLit = 1; win[w].tGold = k < dirN ? 1 : 0; });
    return { direct: dirN, ota: otaN };
  }

  /* ---------- the building ---------- */
  var cv = $("cv"), ctx = cv.getContext("2d"), scene = $("scene");
  var W = 0, H = 0, geo = null;
  function resize() { if (!cv.isConnected) return;
    var b = scene.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(1, b.width); H = Math.max(1, b.height);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    layout();
  }
  function layout() {
    var n = state.n, big = false;
    var cx = big ? W * .715 : W * .5;
    var barBox = $("bar").getBoundingClientRect(), scBox = scene.getBoundingClientRect();
    var baseY = big ? Math.max(260, barBox.top - scBox.top - 44) : H - 46;
    var maxW = W - 56;
    var maxH = baseY - (wide.matches ? 78 : 26);
    var best = null;
    for (var cols = 2; cols <= 14; cols++) {
      var rows = Math.ceil(n / cols);
      var w = Math.min(maxW / (cols * 1.6 + 1.4), maxH / (rows * 2.05 + 3.9), 58);
      if (!best || w > best.w + .01) best = { w: w, cols: cols, rows: rows };
    }
    var w = best.w, cols = best.cols, full = Math.floor(n / cols), rem = n % cols;
    var px = w * 1.6, py = w * 2.05, hW = w * 1.42, ground = w * 3.1;
    var bodyW = cols * px + w * 1.4;
    var floors = [];
    for (var f = 0; f < full; f++) floors.push(cols);
    if (rem) floors.push(rem);
    var k = 0;
    floors.forEach(function (count, f) {
      var rowW = count * px, y = baseY - ground - (f + 1) * py + (py - hW) / 2;
      for (var c = 0; c < count; c++) { var o = win[k++]; o.x = cx - rowW / 2 + c * px + (px - w) / 2; o.y = y; o.floor = f + 1; o.col = c + 1; }
    });
    geo = { cx: cx, baseY: baseY, w: w, hW: hW, px: px, py: py, ground: ground, bodyW: bodyW, cols: cols, full: full, rem: rem, topW: rem ? rem * px + w * 1.4 : 0 };
  }

  function drawWindow(o, t, alpha) {
    var g = geo, w = g.w, h = g.hW, lit = o.lit, gold = o.gold;
    ctx.fillStyle = "#101010"; ctx.fillRect(o.x, o.y, w, h);
    if (lit > .01) {
      var fl = reduce ? 1 : .9 + .1 * Math.sin(t * o.sp + o.ph);
      if (gold < .99) { ctx.fillStyle = "rgba(242,242,242," + (.17 * lit * (1 - gold) * alpha) + ")"; ctx.fillRect(o.x, o.y, w, h); }
      if (gold > .01) {
        ctx.save();
        ctx.shadowColor = "rgba(245,230,200," + (.42 * gold * lit * alpha) + ")"; ctx.shadowBlur = w * .9;
        ctx.fillStyle = "rgba(245,230,200," + (.92 * gold * lit * fl * alpha) + ")"; ctx.fillRect(o.x, o.y, w, h);
        ctx.restore();
        var gr = ctx.createLinearGradient(0, o.y, 0, o.y + h);
        gr.addColorStop(0, "rgba(255,255,255," + (.34 * gold * lit * alpha) + ")"); gr.addColorStop(.7, "rgba(255,255,255,0)");
        ctx.fillStyle = gr; ctx.fillRect(o.x, o.y, w, h);
      }
    }
    ctx.fillStyle = "rgba(0,0,0,.6)";
    ctx.fillRect(o.x + w / 2 - .6, o.y, 1.2, h); ctx.fillRect(o.x, o.y + h * .36, w, 1.2);
    /* balcony rail */
    ctx.fillStyle = "rgba(242,242,242," + (.13 * alpha) + ")";
    ctx.fillRect(o.x - w * .13, o.y + h + 2.5, w * 1.26, 1.2);
  }

  function draw(t) { if (!cv.isConnected) return;
    var g = geo; if (!g) return;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
    /* warm glow on the horizon, behind the building */
    var glow = ctx.createRadialGradient(g.cx, g.baseY, 0, g.cx, g.baseY, Math.max(g.bodyW * 1.3, 280));
    glow.addColorStop(0, "rgba(245,230,200,.13)"); glow.addColorStop(.45, "rgba(245,230,200,.045)"); glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, g.baseY);
    for (var s = 0; s < stars.length; s++) { ctx.fillStyle = "rgba(242,242,242," + (stars[s][2] * (reduce ? 1 : .55 + .45 * Math.sin(t * 1.4 + s * 2.1))) + ")"; ctx.fillRect(stars[s][0] * W + par.x * 9, stars[s][1] * H, 1.2, 1.2); }
    /* low skyline in silhouette against the glow */
    ctx.fillStyle = "#030303";
    for (s = 0; s < skyline.length; s++) { var sw = skyline[s][1] * W, sh = skyline[s][2] * (g.baseY * .5); ctx.fillRect(skyline[s][0] * (W + sw) - sw + par.x * 20, g.baseY - sh, sw, sh); }

    /* body, with a setback top floor when the rooms do not fill the grid */
    var bodyH = g.ground + g.full * g.py, left = g.cx - g.bodyW / 2, top = g.baseY - bodyH;
    ctx.fillStyle = "#090909";
    ctx.fillRect(left, top, g.bodyW, bodyH);
    if (g.rem) ctx.fillRect(g.cx - g.topW / 2, top - g.py, g.topW, g.py + 1);
    ctx.fillStyle = "rgba(242,242,242,.18)";
    ctx.fillRect(left - 4, top - 3, g.bodyW + 8, 3);
    if (g.rem) ctx.fillRect(g.cx - g.topW / 2 - 3, top - g.py - 3, g.topW + 6, 3);
    ctx.fillStyle = "rgba(242,242,242,.06)";
    ctx.fillRect(left, top, 1, bodyH); ctx.fillRect(left + g.bodyW - 1, top, 1, bodyH);
    ctx.fillRect(left, g.baseY - g.ground, g.bodyW, 1);

    /* ground floor: lit entrance, awning, two lobby windows */
    var w = g.w, dW = w * 1.7, dH = g.ground * .62, dx = g.cx - dW / 2, dy = g.baseY - dH;
    ctx.save(); ctx.shadowColor = "rgba(245,230,200,.55)"; ctx.shadowBlur = w * 1.8;
    ctx.fillStyle = "rgba(245,230,200,.95)"; ctx.fillRect(dx, dy, dW, dH); ctx.restore();
    var dg = ctx.createLinearGradient(0, dy, 0, dy + dH); dg.addColorStop(0, "rgba(255,255,255,.4)"); dg.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = dg; ctx.fillRect(dx, dy, dW, dH);
    ctx.fillStyle = "rgba(0,0,0,.6)"; ctx.fillRect(g.cx - .7, dy, 1.4, dH);
    ctx.fillStyle = "#050505"; ctx.beginPath(); ctx.moveTo(dx - w * .9, dy - 2); ctx.lineTo(dx + dW + w * .9, dy - 2); ctx.lineTo(dx + dW + w * .5, dy - w * .55); ctx.lineTo(dx - w * .5, dy - w * .55); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(220,148,39,.9)"; ctx.fillRect(dx - w * .9, dy - 2, dW + w * 1.8, 1.5);
    var lw = Math.min(g.bodyW * .26, w * 4), lh = dH * .7;
    if (g.bodyW > dW + lw * 2 + w * 3.4) {
      [left + w * .9, left + g.bodyW - w * .9 - lw].forEach(function (x) {
        var lg = ctx.createLinearGradient(0, g.baseY - lh - w * .35, 0, g.baseY - w * .35);
        lg.addColorStop(0, "rgba(245,230,200,.24)"); lg.addColorStop(1, "rgba(245,230,200,.1)");
        ctx.fillStyle = lg; ctx.fillRect(x, g.baseY - lh - w * .35, lw, lh);
        ctx.fillStyle = "rgba(0,0,0,.55)"; ctx.fillRect(x + lw / 2 - .6, g.baseY - lh - w * .35, 1.2, lh); ctx.fillRect(x + lw / 4 - .6, g.baseY - lh - w * .35, 1.2, lh); ctx.fillRect(x + lw * .75 - .6, g.baseY - lh - w * .35, 1.2, lh);
      });
    }

    for (var i = 0; i < state.n; i++) drawWindow(win[i], t, 1);

    /* wet pavement: light pooling from the entrance, then a fade to black */
    ctx.save();
    ctx.beginPath(); ctx.rect(0, g.baseY, W, H - g.baseY); ctx.clip();
    ctx.translate(0, g.baseY * 2); ctx.scale(1, -1);
    ctx.fillStyle = "rgba(245,230,200,.3)"; ctx.fillRect(dx, dy, dW, dH);
    ctx.restore();
    var pool = ctx.createRadialGradient(g.cx, g.baseY, 0, g.cx, g.baseY, g.bodyW * .55);
    pool.addColorStop(0, "rgba(245,230,200,.16)"); pool.addColorStop(1, "rgba(245,230,200,0)");
    ctx.save(); ctx.beginPath(); ctx.rect(0, g.baseY, W, 44); ctx.clip(); ctx.scale(1, 1); ctx.fillStyle = pool; ctx.fillRect(0, g.baseY, W, 44); ctx.restore();
    var fade = ctx.createLinearGradient(0, g.baseY, 0, g.baseY + Math.min(72, g.py * 1.1));
    fade.addColorStop(0, "rgba(0,0,0,.35)"); fade.addColorStop(1, "rgba(0,0,0,1)");
    ctx.fillStyle = fade; ctx.fillRect(0, g.baseY, W, H - g.baseY);
    ctx.fillStyle = "rgba(242,242,242,.14)"; ctx.fillRect(0, g.baseY, W, 1);

    if (hover >= 0 && hover < state.n) { var o = win[hover]; ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.5; ctx.strokeRect(o.x - 2.5, o.y - 2.5, g.w + 5, g.hW + 5); }
  }

  var hover = -1, running = false, onScreen = true;
  function settle(instant) {
    for (var i = 0; i < MAXW; i++) { var o = win[i];
      if (instant || reduce) { o.lit = o.tLit; o.gold = o.tGold; o.wait = 0; continue; }
      if (o.wait > 0) { o.wait--; continue; }
      o.lit += (o.tLit - o.lit) * o.ease; o.gold += (o.tGold - o.gold) * o.ease;
    }
  }
  function frame(now) { par.x += (par.tx - par.x) * .06; settle(false); draw(now / 1000); if (!document.hidden && onScreen) requestAnimationFrame(frame); else running = false; }
  function start() { if (reduce) { settle(true); draw(0); return; } if (!running && onScreen) { running = true; requestAnimationFrame(frame); } }
  document.addEventListener("visibilitychange", function () { if (!document.hidden) start(); });
  if (window.IntersectionObserver) new IntersectionObserver(function (es) { onScreen = es[0].isIntersecting; if (onScreen) start(); }).observe(scene);

  function hit(e) {
    var b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, g = geo, found = -1;
    for (var i = 0; i < state.n; i++) { var o = win[i]; if (x >= o.x - 3 && x <= o.x + g.w + 3 && y >= o.y - 3 && y <= o.y + g.hW + 3) { found = i; break; } }
    hover = found;
    var tip = $("tip");
    if (found < 0) { tip.hidden = true; cv.style.cursor = "default"; }
    else {
      var w = win[found], fee = "$" + fmt.format(Math.round(state.rate * state.comm / 100 * state.unit));
      var body = w.tLit < .5 ? "Empty tonight" : w.tGold > .5 ? "Booked direct. No commission." : "Booked through an OTA. " + fee + " commission. Click to book it direct.";
      tip.innerHTML = "<b>Room " + (w.floor * 100 + w.col) + "</b><span>" + body + "</span>";
      tip.style.left = Math.min(W - 120, Math.max(120, w.x + g.w / 2)) + "px"; tip.style.top = w.y + "px";
      tip.hidden = false; cv.style.cursor = "pointer";
    }
    if (reduce) draw(0);
  }
  cv.addEventListener("pointermove", hit);
  cv.addEventListener("pointerdown", hit);
  /* click a window to move that one booking between OTA and direct */
  function counts(m) { var occN = Math.round(state.n * num("occ", 0, 100) / 100); return Math.round(occN * (num("ota", 0, 100) / 100) * (1 - m / 100)); }
  cv.addEventListener("click", function (e) {
    hit(e); if (hover < 0) return;
    var w = win[hover]; if (w.tLit < .5) return;
    var toDirect = w.tGold < .5, m = num("move", 0, 80), now = counts(m), pick = -1, i;
    for (i = 0; i < state.n; i++) { var o = win[i]; if (o.tLit < .5 || (o.tGold < .5) !== toDirect) continue; if (pick < 0 || (toDirect ? o.rDir < win[pick].rDir : o.rDir > win[pick].rDir)) pick = i; }
    if (pick < 0) return;
    var m2 = m;
    if (toDirect) { while (m2 < 80 && counts(m2) >= now) m2++; if (counts(m2) >= now) return; }
    else { while (m2 > 0 && counts(m2) <= now) m2--; if (counts(m2) <= now) return; }
    var t = win[pick].rDir; win[pick].rDir = w.rDir; w.rDir = t;
    $("move").value = m2; update(false); hit(e);
  });
  cv.addEventListener("pointerleave", function () { hover = -1; $("tip").hidden = true; if (reduce) draw(0); });

  var shown = 0, raf, done;
  function paintKept(v) { if (!cv.isConnected) return; var s = "$" + fmt.format(r100(v)); $("kept").textContent = s; $("kept").classList.toggle("long", s.length > 10); }
  function tween(to) {
    cancelAnimationFrame(raf); clearTimeout(done);
    done = setTimeout(function () { cancelAnimationFrame(raf); shown = to; paintKept(to); }, 400);
    if (reduce) { shown = to; paintKept(to); return; }
    var from = shown, t0 = performance.now();
    (function step(t) { var p = Math.min(1, (t - t0) / 300), e = 1 - Math.pow(1 - p, 3); shown = from + (to - from) * e; paintKept(shown); if (p < 1) raf = requestAnimationFrame(step); })(t0);
  }
  function update(instant) {
    var rooms = num("rooms", 1, 999), rate = num("rate", 0, 9999), occ = num("occ", 0, 100), ota = num("ota", 0, 100), comm = num("comm", 0, 40), move = num("move", 0, 80);
    var r = work(rooms, rate, occ, ota, comm, move);
    state.rate = rate; state.comm = comm; state.commission = r.commission;
    var before = state.n, c = assign(rooms, occ, ota, move);
    if (state.n !== before || !geo) layout();
    $("nDirect").textContent = fmt.format(Math.round(c.direct * state.unit));
    $("nOta").textContent = fmt.format(Math.round(c.ota * state.unit));
    $("perRoom").textContent = "$" + fmt.format(Math.round(rate * comm / 100));
    $("moveOut").textContent = move + "%";
    $("move").style.setProperty("--fill", (move / 80 * 100) + "%");
    $("was").textContent = move > 0 ? "OTA commission falls from $" + fmt.format(r100(r.commission)) + " to $" + fmt.format(r100(r.after)) + "." : "You pay $" + fmt.format(r100(r.commission)) + " a year in OTA commission. Drag to change that.";
    $("revenue").textContent = "$" + fmt.format(r100(r.revenue));
    $("pillFig").textContent = "$" + fmt.format(r100(r.commission));
    $("scaleNote").textContent = state.unit > 1.01 ? "Each window stands for about " + state.unit.toFixed(1) + " rooms." : "";
    if (instant) { shown = r.kept; paintKept(r.kept); settle(true); draw(0); } else tween(r.kept);
    refreshAgenda();
    start();
  }
  ["rooms", "rate", "occ", "ota", "comm", "move"].forEach(function (id) { $(id).addEventListener("input", function () { update(false); }); });

  /* ---------- guest journey ---------- */
  var STAGES = [
    { says: "They are on the sofa, scrolling. They have not chosen where to go yet, and your property could be the reason they do.",
      svc: [["TikTok Ads", "Authentic, trend-driven campaigns that put your property in front of the next generation of travellers."],
            ["Meta Ads", "Facebook and Instagram campaigns that fill rooms in quiet periods and build interest in seasonal offers."],
            ["Content Creation", "Photos, cinematic video and Reels that show your rooms, experiences and surroundings as guests see them."]] },
    { says: "They type your area into Google. Whoever shows up first gets the click, and today that is usually an OTA.",
      svc: [["Google Ads", "Capture high-intent travellers at the moment they search for properties like yours."],
            ["SEO and Google Business Profile", "Appear first when travellers search for accommodation in your area, driving organic traffic, calls and direct bookings without ad spend."],
            ["AI Search Visibility", "Show up when travellers ask ChatGPT, Gemini or Claude where to stay, not just when they type into Google."]] },
    { says: "They check your Instagram, your photos and your reviews before they trust you with a deposit.",
      svc: [["Social Media Management", "A consistent, on-brand presence across Instagram, Facebook and TikTok that keeps your property relevant between stays."],
            ["Photography", "Professional hospitality photography that captures the soul of your property, from hero room shots to signature experiences."],
            ["Copywriting", "Personality-rich copy for booking pages, emails and ads that gives guests a reason to choose you over the competition."]] },
    { says: "They book with you, not through a platform. You keep the commission and you keep the guest.",
      svc: [["Marketing Strategy", "A data-driven roadmap built around your goals, your market and your guests, so every dollar drives bookings."],
            ["Email Marketing", "Turn one-time guests into returning visitors with automated sequences and targeted campaigns that drive repeat stays."],
            ["Booking Tracking and Attribution", "Every direct booking traced to the channel that sent it, live in your Advantage Pro dashboard."]] }
  ];
  function showStage(i) {
    var tabs = $("stages").querySelectorAll(".stage");
    for (var k = 0; k < tabs.length; k++) tabs[k].setAttribute("aria-selected", k === i ? "true" : "false");
    $("panel").setAttribute("aria-labelledby", "st" + i);
    $("guestSays").textContent = STAGES[i].says;
    var tb = $("st" + i); $("dot").style.left = tb.offsetLeft + "px"; $("dot").style.top = tb.offsetTop + "px";
    $("svcList").innerHTML = STAGES[i].svc.map(function (s) { return "<li><h3>" + s[0] + "</h3><p>" + s[1] + "</p><a class=\"lnk\" href=\"#" + SLUG[s[0]] + "\">Learn more<span class=\"vh\"> about " + s[0] + "</span></a></li>"; }).join("");
  }
  $("stages").addEventListener("click", function (e) {
    var b = e.target.closest(".stage"); if (!b) return; var j = +b.id.slice(2); auto.j = false;
    if (pinOn) { var sec = $("s-services"), total = sec.offsetHeight - window.innerHeight; window.scrollTo({ top: sec.getBoundingClientRect().top + window.scrollY + total * (j + .5) / 4, behavior: "smooth" }); }
    else showStage(j);
  });
  $("stages").addEventListener("keydown", function (e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    var cur = +document.activeElement.id.slice(2); if (isNaN(cur)) return;
    var n = (cur + (e.key === "ArrowRight" ? 1 : 3)) % 4; showStage(n); $("st" + n).focus();
  });
  showStage(0);

  /* ---------- case studies ---------- */
  var CASES = [
    { place: "Boutique safari lodge, South Africa", short: "From OTA-dependent to a property that books itself direct", flip: true,
      body: "When we began, 90% of all reservations came through third-party platforms. That left the lodge exposed to heavy commission fees, with little control over its guest relationships.",
      tags: ["Viral content", "Paid media", "Conversion optimisation"],
      stats: [["80<em>%+</em>", "Direct booking rate"], ["2<em>M+</em>", "Total digital views"], ["13<em>%</em>", "Ad click-through rate"], ["<em>+</em>67<em>%</em>", "Time on booking page"]] },
    { place: "Ultra-luxury private island, Seychelles", short: "From hidden gem to market leader with a full-funnel digital strategy",
      tags: ["Full-funnel strategy", "Google Ads", "Meta Ads", "SEO and content"],
      stats: [["<em>+</em>114<em>%</em>", "Active user growth"], ["<em>+</em>36<em>%</em>", "Organic traffic growth"], ["7,200<em>+</em>", "Google Ads sessions"]] },
    { place: "Event rental, Gauteng, South Africa", short: "A growth engine that outperformed at every stage",
      tags: ["Paid search", "Lead generation", "Conversion optimisation"],
      stats: [["100<em>%</em>", "Year-on-year traffic growth"], ["120<em>+</em>", "Qualified leads"], ["15.5<em>%</em>", "Top ad click-through rate"]] }
  ];
  CASES[0].slug = "case-boutique-safari-lodge"; CASES[1].slug = "case-luxury-private-island"; CASES[2].slug = "case-event-furniture-rental";
  CASES[0].short = "From OTA-dependent to direct booking powerhouse"; CASES[2].short = "Building a high-performance growth engine that outperformed at every stage";
  var FLIP = "<div class='flip'><div class='seg' role='group' aria-label='Before and after'><button type='button' class='fb' aria-pressed='false'>When we started</button><button type='button' class='fa' aria-pressed='true'>Today</button></div><div class='wins' role='img' aria-label='Twenty windows showing the share of bookings made direct'></div><input class='fr' type='range' min='0' max='14' step='1' value='14' aria-label='Share of bookings made direct, from when we started to today'><p class='says' aria-live='polite'></p></div>";
  var ORDER = [7, 13, 2, 18, 5, 10, 15, 0, 12, 8, 3, 17, 6, 19, 11, 1];
  function mountFlip(root) {
    var box = root.querySelector(".flip"); if (!box) return;
    var wins = box.querySelector(".wins"), fb = box.querySelector(".fb"), fa = box.querySelector(".fa"), says = box.querySelector(".says"), fr = box.querySelector(".fr");
    for (var k = 0; k < 20; k++) { var el = document.createElement("i"); el.style.setProperty("--i", k); wins.appendChild(el); }
    function set(n) {
      n = Math.max(0, Math.min(14, n)); var cells = wins.children;
      for (var k = 0; k < 16; k++) cells[ORDER[k]].classList.toggle("on", k < 2 + n);
      fr.value = n; fr.style.setProperty("--fill", (n / 14 * 100) + "%");
      fa.setAttribute("aria-pressed", n === 14 ? "true" : "false"); fb.setAttribute("aria-pressed", n === 0 ? "true" : "false");
      says.innerHTML = n === 14 ? "<b>More than 80%</b> of bookings now come direct. The commission on those stays with the lodge." : n === 0 ? "<b>Only 10%</b> of bookings were direct. Nine in every ten paid commission to a platform." : "<b>" + (10 + n * 5) + "%</b> direct, and climbing. Keep dragging to reach today.";
    }
    fb.addEventListener("click", function () { set(0); }); fa.addEventListener("click", function () { set(14); });
    fr.addEventListener("input", function () { set(+fr.value); });
    set(14);
  }
  function statsHTML(c) { return "<div class='stats'>" + c.stats.map(function (x) { return "<div class='stat'><b>" + x[0] + "</b><span>" + x[1] + "</span></div>"; }).join("") + "</div>"; }
  function tagsHTML(c) { return "<div class='tags'>" + c.tags.map(function (t) { return "<span>" + t + "</span>"; }).join("") + "</div>"; }
  $("caseTabs").innerHTML = CASES.map(function (c, j) { return "<button class='case-tab' role='tab' type='button' data-i='" + j + "' aria-selected='" + (j === 0) + "'><span class='place'>" + c.place + "</span><span class='t'>" + c.short + "</span></button>"; }).join("");
  function showCase(j) {
    var c = CASES[j], tabs = $("caseTabs").children;
    for (var k = 0; k < tabs.length; k++) tabs[k].setAttribute("aria-selected", k === j ? "true" : "false");
    $("casePanel").innerHTML = (c.body ? "<p class='body'>" + c.body + "</p>" : "") + (c.flip ? FLIP : "") + statsHTML(c) + tagsHTML(c) + "<div><a class='btn btn-primary' href='#" + c.slug + "'>Read the case study</a></div>";
    mountFlip($("casePanel"));
  }
  $("caseTabs").addEventListener("click", function (e) { var b = e.target.closest(".case-tab"); if (b) showCase(+b.dataset.i); });
  showCase(0);
  $("caseBlocks").innerHTML = CASES.map(function (c) {
    return "<article class='case-block'><div class='case-top'><div><div class='place'>" + c.place + "</div><h3>" + c.short + "</h3>" + (c.body ? "<p class='body' style='margin-top:18px'>" + c.body + "</p>" : "") + tagsHTML(c) + "</div>" + (c.flip ? FLIP : "<div></div>") + "</div>" + statsHTML(c) + "<div><a class='btn btn-sec' href='#" + c.slug + "'>Read the case study</a></div></article>";
  }).join("");
  var blocks = $("caseBlocks").children; for (i = 0; i < blocks.length; i++) mountFlip(blocks[i]);
  /* case gallery: drag, scroll sideways, buttons or arrow keys */
  var gal = $("caseBlocks");
  function galStep() { var c = gal.children; return c.length > 1 ? c[1].offsetLeft - c[0].offsetLeft : gal.clientWidth; }
  function galIdx() { return Math.max(0, Math.min(gal.children.length - 1, Math.round(gal.scrollLeft / (galStep() || 1)))); }
  var galLock = 0;
  function galShow(j) { var n = gal.children.length; $("galCount").textContent = (j + 1) + " / " + n; $("galPrev").disabled = j === 0; $("galNext").disabled = j === n - 1; }
  function galGo(j) { j = Math.max(0, Math.min(gal.children.length - 1, j)); galShow(j); galLock = Date.now() + 700; gal.scrollTo({ left: j * galStep(), behavior: reduce ? "auto" : "smooth" }); }
  function galSync() { if (Date.now() < galLock) return; galShow(galIdx()); }
  gal.addEventListener("scroll", galSync, { passive: true });
  $("galPrev").addEventListener("click", function () { galGo(galIdx() - 1); });
  $("galNext").addEventListener("click", function () { galGo(galIdx() + 1); });
  gal.addEventListener("keydown", function (e) { if (e.target !== gal) return; if (e.key === "ArrowRight") { e.preventDefault(); galGo(galIdx() + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); galGo(galIdx() - 1); } });
  var dg = null;
  gal.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse" || e.target.closest("input, button, a, select")) return; dg = { x: e.clientX, l: gal.scrollLeft, j: galIdx() }; gal.classList.add("dragging"); try { gal.setPointerCapture(e.pointerId); } catch (err) {} });
  gal.addEventListener("pointermove", function (e) { if (dg) gal.scrollLeft = dg.l - (e.clientX - dg.x); });
  var galEnd = function (e) { if (!dg) return; var dx = e.clientX - dg.x, j = dg.j + (dx < -60 ? 1 : dx > 60 ? -1 : 0); dg = null; gal.classList.remove("dragging"); galGo(j); };
  gal.addEventListener("pointerup", galEnd); gal.addEventListener("pointercancel", galEnd);
  galSync();

  /* ---------- approach ---------- */
  var STEPS = [["Audit", "We analyse your current marketing, website and competitive landscape to uncover what is working, what is not, and where the biggest opportunities sit."],
    ["Strategy", "We build a custom plan aligned to your revenue goals, mapping channels, audiences, creative direction and budget to a clear 90-day roadmap."],
    ["Execute", "We implement across the right channels with hospitality-specific creative that speaks directly to the guests you want to attract."],
    ["Optimise", "We continuously refine based on data to maximise your return, adjusting bids, creative, targeting and messaging to keep improving results."]];
  function showStep(j) {
    var tabs = $("apStages").querySelectorAll(".stage");
    for (var k = 0; k < tabs.length; k++) tabs[k].setAttribute("aria-selected", k === j ? "true" : "false");
    $("apPanel").setAttribute("aria-labelledby", "ap" + j);
    $("apNum").textContent = "0" + (j + 1); $("apTitle").textContent = STEPS[j][0]; $("apText").textContent = STEPS[j][1];
    var tb = $("ap" + j); $("apDot").style.left = tb.offsetLeft + "px"; $("apDot").style.top = tb.offsetTop + "px";
  }
  $("apStages").addEventListener("click", function (e) { var b = e.target.closest(".stage"); if (b) { auto.a = false; showStep(+b.id.slice(2)); } });
  showStep(0);

  /* ---------- statement and marquee ---------- */
  var stateEl = $("state"), words = stateEl.textContent.split(" ");
  stateEl.innerHTML = words.map(function (w) { return "<span class='w on'>" + w + "</span>"; }).join(" ");
  var wEls = stateEl.querySelectorAll(".w");
  function fill() {
    if (reduce) return;
    var r = stateEl.getBoundingClientRect(), vh = window.innerHeight; if (!r.height) return;
    var p = Math.min(1, Math.max(0, (vh * .88 - r.top) / (vh * .45))), n = Math.round(p * wEls.length);
    for (var k = 0; k < wEls.length; k++) wEls[k].classList.toggle("on", k < n);
  }
  var TYPES = ["Boutique hotels", "Safari lodges", "Guest houses", "Wine estates", "Eco-lodges", "Private islands", "Luxury resorts"];

  /* ---------- accordions ---------- */
  function accordion(el, items, first) {
    el.innerHTML = items.map(function (x, j) { return "<li" + (j === first ? " class='open'" : "") + "><button class='acc-btn' type='button' aria-expanded='" + (j === first) + "'><span>" + x[0] + "</span><span class='pm'></span></button><div class='acc-panel'><div><div class='in'><p>" + x[1] + "</p>" + (x[2] || "") + "</div></div></div></li>"; }).join("");
    if (el._bound) return; el._bound = true;
    el.addEventListener("click", function (e) {
      var b = e.target.closest(".acc-btn"); if (!b) return;
      var li = b.parentNode, open = !li.classList.contains("open"), all = el.children;
      for (var k = 0; k < all.length; k++) { all[k].classList.remove("open"); all[k].querySelector(".acc-btn").setAttribute("aria-expanded", "false"); }
      if (open) { li.classList.add("open"); b.setAttribute("aria-expanded", "true"); }
    });
  }
  var SERVICES = [["Marketing Strategy", "A data-driven roadmap tailored to your property's goals, market position and guest demographics, so every dollar you spend drives bookings, occupancy and revenue."],
    ["Google Ads", "Capture high-intent travellers at the exact moment they are searching for properties like yours, turning Google searches into direct bookings and enquiries."],
    ["Meta Ads", "Scroll-stopping Facebook and Instagram campaigns that fill rooms during quiet periods, build interest in seasonal offers, and keep your property top of mind for travellers."],
    ["TikTok Ads", "Reach the next generation of travellers with authentic, trend-driven TikTok campaigns that inspire real bookings."],
    ["Social Media Management", "A consistent, on-brand presence across Instagram, Facebook and TikTok that builds community, drives engagement, and keeps your property relevant between guest stays."],
    ["Content Creation", "Photos, cinematic video and Reels that showcase your rooms, experiences and surroundings exactly as guests experience them."],
    ["Photography", "Professional hospitality photography that captures the soul of your property, from hero room shots and signature experiences to the ambience that makes guests feel something."],
    ["Copywriting", "Persuasive, personality-rich copy for booking pages, emails and ads that captures your property's voice and gives guests a reason to choose you over the competition."],
    ["SEO and Google Business Profile", "Appear first when travellers search for accommodation in your area, driving organic traffic, calls and direct bookings without ad spend."],
    ["AI Search Visibility", "Get found, read and recommended by ChatGPT, Gemini, Claude and the search engines behind them."],
    ["Booking Tracking and Attribution", "Tracking connected to your booking engine, so every booking is traced to its source and shown live in Advantage Pro."],
    ["Email Marketing", "Turn one-time guests into loyal returning visitors with automated email sequences and targeted campaigns that drive repeat stays, event bookings and group enquiries."]];
  /* photography is the one service that needs a person on site */
  function availOf(slug) { return slug === "photography" ? ["South Africa only", true] : slug === "content-creation" ? ["Available worldwide, filming in South Africa", false] : ["Available worldwide", false]; }
  /* services index: point at a name to preview it */
  var SXK = ["Strategy", "Paid media", "Paid media", "Paid media", "Social and content", "Social and content", "Social and content", "Social and content", "Search", "Search", "Measurement", "Retention"];
  $("sxList").innerHTML = DATA.services.map(function (x, j) { return "<li><a href='#" + x.slug + "' data-i='" + j + "'><span class='t'>" + x.name + "</span><span class='k'>" + SXK[j] + "</span></a></li>"; }).join("");
  var sxCur = -1;
  function sxShow(j) {
    if (j === sxCur) return; sxCur = j; var x = DATA.services[j];
    var as = $("sxList").querySelectorAll("a"); for (var k = 0; k < as.length; k++) as[k].classList.toggle("on", k === j);
    $("sxPrev").innerHTML = "<div class='swap'><span class='k'>" + SXK[j] + "</span><span class='nm'>" + x.name + "</span><span class='avail" + (availOf(x.slug)[1] ? " sa" : "") + "'>" + availOf(x.slug)[0] + "</span><p class='q'>" + x.hero + "</p><ul>" + x.included.slice(0, 4).map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul><a class='lnk' href='#" + x.slug + "'>View the service</a></div>";
  }
  $("sxList").addEventListener("pointerover", function (e) { var a = e.target.closest("a"); if (a) sxShow(+a.dataset.i); });
  $("sxList").addEventListener("focusin", function (e) { var a = e.target.closest("a"); if (a) sxShow(+a.dataset.i); });
  sxShow(0);

  /* about: the season decides the work */
  var DEM = [88, 80, 66, 52, 40, 30, 34, 44, 58, 72, 84, 100], MON = "January February March April May June July August September October November December".split(" ");
  var SEA = [["Peak season", "Capture the demand that already exists, at full rate.", ["Branded search, so OTAs don't sit above your own name", "Google Hotel Ads tied to your Business Profile", "Direct-booking offers that protect your rate"]],
    ["Shoulder season", "Fill the gaps before they become empty rooms.", ["Meta campaigns tied to the dates you need to fill", "Midweek and seasonal packages", "Return offers to past guests by email"]],
    ["Quiet season", "Create demand, and build what peak season will rely on.", ["Discovery campaigns on TikTok and Meta", "Content production for the year ahead", "SEO and Google Business Profile groundwork"]]];
  var seaOf = function (v) { return v >= 80 ? 0 : v >= 50 ? 1 : 2; };
  $("seaChart").innerHTML = DEM.map(function (v, j) { var z = seaOf(v); return "<button type='button' class='s" + z + "' data-i='" + j + "' aria-pressed='false' aria-label='" + MON[j] + ", " + SEA[z][0].toLowerCase() + "'><span class='bw'><span class='b' style='--h:" + v + "%'></span></span><span class='m'><b>" + MON[j].slice(0, 3) + "</b><i>" + MON[j].slice(0, 1) + "</i></span></button>"; }).join("");
  var seaCur = -1;
  function seaShow(j) {
    if (j === seaCur) return; seaCur = j; var z = SEA[seaOf(DEM[j])];
    var bs = $("seaChart").children; for (var k = 0; k < bs.length; k++) bs[k].setAttribute("aria-pressed", k === j ? "true" : "false");
    $("seaOut").innerHTML = "<div class='swap'><span class='mo'>" + MON[j].slice(0, 3) + "</span><span class='se'>" + z[0] + "</span><p class='ln'>" + z[1] + "</p><ul>" + z[2].map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul></div>";
  }
  $("seaChart").addEventListener("pointerover", function (e) { var b = e.target.closest("button"); if (b) seaShow(+b.dataset.i); });
  $("seaChart").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) seaShow(+b.dataset.i); });
  $("seaChart").addEventListener("focusin", function (e) { var b = e.target.closest("button"); if (b) seaShow(+b.dataset.i); });
  seaShow(11);
  accordion($("faqAcc"), [["Do you work with properties outside South Africa?", "Yes. All of our digital marketing services, including paid advertising, social media management and SEO, are delivered remotely. We work with hospitality properties across Africa and internationally."],
    ["What is the minimum contract period?", "We recommend a minimum of 3 months for any ongoing service. This gives enough time to implement strategies, gather data and start seeing meaningful results."],
    ["How quickly will I see results?", "Paid advertising campaigns can generate results within the first few weeks of launch. SEO and organic social media typically take 3 to 6 months to build significant momentum. We set clear expectations upfront so there are no surprises."],
    ["What information should I have ready for the call?", "It helps to know your average occupancy rate, your current marketing budget if you have one, and your main goals. If you don't have everything, we will guide the conversation."]], -1);
  $("mailCopy").addEventListener("click", function () {
    var done = function () { $("mailCopy").textContent = "Copied"; setTimeout(function () { $("mailCopy").textContent = "Copy address"; }, 1600); };
    var fb = function () { var r = document.createRange(); r.selectNodeContents($("mailAddr")); var sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); };
    try { navigator.clipboard.writeText($("mailAddr").textContent).then(done, fb); } catch (err) { fb(); }
  });

  /* ---------- packages ---------- */
  var PK = [["Visibility", "Be found and be measured. Tracking, listings and search foundations."], ["Boost", "Ads measured on bookings, not clicks."], ["Foundation", "Own your search results with ongoing SEO and Google Business Profile."], ["Growth", "Search plus paid, with every booking traced."], ["Performance", "Win bookings back from the OTAs with metasearch and rate checks."], ["Total Revenue", "The full direct-revenue programme, email included."]];
  var FITS = [["Boutique property", "Up to 10 rooms", "You need visibility and a consistent online presence.", [0, 2]], ["Medium-sized property", "10 to 50 rooms", "You need growth-focused marketing and a strategy to reduce OTA dependency.", [2, 3]], ["Large property", "50 to 150 rooms", "You need performance at scale across every channel.", [4, 5]], ["Enterprise or group", "150+ rooms or multi-property", "You need a full-service digital partner.", [5]]];
  var Y = true, N = false;
  var CMP = ["Tracking and systems", ["Booking tracking and revenue attribution by channel", Y, Y, Y, Y, Y, Y], ["Advantage Pro live dashboard", Y, Y, Y, Y, Y, Y],
    "Search", ["Google Business Profile management", Y, Y, Y, Y, Y, Y], ["Bing and Apple Maps listings", N, N, Y, Y, Y, Y], ["Technical SEO basics", Y, Y, Y, Y, Y, Y], ["AI search basics", Y, N, Y, Y, Y, Y], ["SEO pages or articles a month", N, N, "1", "1", "2", "4"], ["Google Hotel Ads", N, Y, N, Y, Y, Y], ["Tripadvisor and Trivago metasearch", N, N, N, N, Y, Y],
    "Paid", ["Google and Meta ads", N, Y, N, Y, Y, Y], ["Retargeting booking-engine visitors", N, Y, N, Y, Y, Y],
    "Revenue and retention", ["OTA rate check in the monthly report", Y, Y, Y, Y, Y, Y], ["Email marketing", N, N, N, N, N, Y], ["Quarterly revenue review", N, N, N, N, N, Y],
    "Content, as support", ["Social posts a month", "6", N, "12", "12", "16", "16+"], ["Strategy calls", "Monthly", "Monthly", "Twice a month", "Weekly", "Weekly", "Fortnightly"]];
  var fitSel = -1, fitTouched = false;
  function renderFit() {
    var rec = fitSel >= 0 ? FITS[fitSel][3] : [];
    $("fits").innerHTML = FITS.map(function (f, j) { return "<button class='fit' type='button' data-i='" + j + "' aria-pressed='" + (j === fitSel) + "'><span class='rooms'>" + f[1] + "</span><span class='t'>" + f[0] + "</span><span class='d'>" + f[2] + "</span></button>"; }).join("");
    $("pks").className = "pks" + (rec.length ? " has-rec" : "");
    $("pks").innerHTML = PK.map(function (x, j) { return "<div class='pk" + (rec.indexOf(j) >= 0 ? " rec" : "") + "'><span class='badge'>Fits your property</span><h3>" + x[0] + "</h3><p>" + x[1] + "</p></div>"; }).join("");
    var c = function (j) { return rec.indexOf(j) >= 0 ? " class='rec'" : ""; };
    $("cmp").innerHTML = "<thead><tr><th scope='col'>What is included</th>" + PK.map(function (x, j) { return "<th scope='col'" + c(j) + ">" + x[0] + "</th>"; }).join("") + "</tr></thead><tbody>" + CMP.map(function (r) {
      if (typeof r === "string") return "<tr class='grp'><td colspan='7'>" + r + "</td></tr>";
      return "<tr><td>" + r[0] + "</td>" + r.slice(1).map(function (v, j) { return "<td" + c(j) + ">" + (v === true ? "<span class='yes' aria-label='Included'></span>" : v === false ? "<span class='no' aria-label='Not included'></span>" : v) + "</td>"; }).join("") + "</tr>";
    }).join("") + "</tbody>";
  }
  $("fits").addEventListener("click", function (e) { var b = e.target.closest(".fit"); if (!b) return; fitTouched = true; fitSel = +b.dataset.i; $("fitNote").textContent = ""; renderFit(); });
  function syncFit() {
    if (fitTouched) return;
    var n = num("rooms", 1, 999); fitSel = n <= 10 ? 0 : n <= 50 ? 1 : n <= 150 ? 2 : 3;
    $("fitNote").textContent = "Selected from the " + n + " rooms in your homepage calculator. Pick another size to change it.";
    renderFit();
  }
  /* draw the property at the size picked: one window per room, about two thirds lit */
  var FV = [[10, "Up to 10 rooms"], [32, "10 to 50 rooms"], [110, "50 to 150 rooms"], [180, "150+ rooms or multi-property"]];
  function building(n, seed) {
    var r = rng(seed), cols = n <= 12 ? 5 : n <= 40 ? 8 : n <= 120 ? 22 : 15, rows = Math.ceil(n / cols), w = 10, h = 14, gx = 7, gy = 10, pad = 12, gr = 34;
    var W = cols * w + (cols - 1) * gx + pad * 2, H = rows * h + (rows - 1) * gy + pad * 2 + gr, out = [], k = 0;
    out.push("<rect class='bd' x='0' y='0' width='" + W + "' height='" + H + "' fill='#0b0b0b'/><rect x='-3' y='-3' width='" + (W + 6) + "' height='3' fill='rgba(242,242,242,.2)'/>");
    for (var y = 0; y < rows; y++) for (var x = 0; x < cols && k < n; x++, k++) {
      var lit = r() < .66, fill = lit ? (r() < .55 ? "#F5E6C8" : "rgba(242,242,242,.24)") : "#161616";
      out.push("<rect class='w' style='--d:" + Math.round(200 + k * (900 / n)) + "' x='" + (pad + x * (w + gx)) + "' y='" + (pad + (rows - 1 - y) * (h + gy)) + "' width='" + w + "' height='" + h + "' fill='" + fill + "'/>");
    }
    out.push("<rect x='" + (W / 2 - 9) + "' y='" + (H - 24) + "' width='18' height='24' fill='#F5E6C8'/>");
    return "<svg viewBox='-3 -3 " + (W + 6) + " " + (H + 3) + "' width='" + Math.round((W + 6) * 1.45) + "' height='" + Math.round((H + 3) * 1.45) + "' aria-hidden='true'>" + out.join("") + "</svg>";
  }
  function fitViz() {
    var v = $("fitViz");
    if (fitSel < 0) { v.innerHTML = "<p class='empty'>Pick a property size above to see it drawn here.</p>"; return; }
    var f = FV[fitSel], svgs = fitSel === 3 ? building(90, 7) + building(60, 11) + building(48, 13) : building(f[0], 3 + fitSel);
    v.innerHTML = "<div class='cap'><span>Your property</span><b>" + f[1] + "</b></div>" + svgs;
  }
  var rf0 = renderFit; renderFit = function () { rf0(); fitViz(); };
  renderFit();
  var VAN = ["Scroll depth", "Total page clicks", "Impressions and reach", "Total ad spend", "Page views", "Follower count", "Post engagement rate", "Generic session data"];
  var REAL = ["Bookings and revenue from your booking engine", "Direct booking link clicks", "Form submissions and enquiries", "Click-to-call and WhatsApp", "Google Business Profile actions", "Cost per booking by channel", "Commission saved against OTAs", "Return on ad spend"];
  function showTrack(real) {
    $("tReal").setAttribute("aria-pressed", real ? "true" : "false"); $("tVan").setAttribute("aria-pressed", real ? "false" : "true");
    $("tlist").className = "tlist" + (real ? "" : " vanity");
    $("tlist").innerHTML = (real ? REAL : VAN).map(function (t) { return "<li>" + t + "</li>"; }).join("");
    $("tcap").textContent = real ? "We still report reach and engagement, because they matter for growth. But our key conversions are tied to real business actions." : "Presented as conversions, these make campaigns look healthy when nobody may have called, enquired or booked.";
  }
  $("tReal").addEventListener("click", function () { showTrack(true); }); $("tVan").addEventListener("click", function () { showTrack(false); });
  showTrack(true);
  $("ins").innerHTML = [["Cost per acquisition", "How much it costs to acquire each guest."], ["Cost per lead", "What you pay for each enquiry or call."], ["Customer lifetime value", "The long-term revenue value of each guest."], ["Revenue per channel", "Which marketing channel drives the most bookings."], ["Cross-channel attribution", "How channels work together to convert guests."], ["True return on ad spend", "Real return on every dollar spent on advertising."]].map(function (x) { return "<div><h3>" + x[0] + "</h3><p>" + x[1] + "</p></div>"; }).join("");
  var FOUND = [["Organic foundation", "Social media management, content and reporting. Starts at the level of our Visibility package."], ["Paid ads foundation", "Campaign management with conversion tracking from day one. Starts at the level of our Boost package."]];
  var ADDS = [["Organic and content", ["More posts and stories a month", "Additional platform management", "Google Business Profile management", "Blog writing (SEO and AEO focused)", "Email marketing", "Copywriting"]], ["Paid advertising", ["Additional ad campaigns", "Additional ad platform (Google, Meta or TikTok)", "Advanced tracking and attribution"]], ["Content production", ["Photography bundle (South Africa only)", "Remote Content System", "Video production by Revolution Motion (South Africa only)"]], ["One-time services", ["Digital Presence Audit", "Direct Booking Strategy", "Content Calendar and Scripts", "Ad Campaign Setup", "Google Business Profile Overhaul"]]];
  $("founds").innerHTML = FOUND.map(function (f) { return "<button class='fit' type='button' aria-pressed='false'><span class='t'>" + f[0] + "</span><span class='d'>" + f[1] + "</span></button>"; }).join("");
  $("addGroups").innerHTML = ADDS.map(function (g) { return "<div class='grp-k'>" + g[0] + "</div><div class='adds'>" + g[1].map(function (a) { return "<button type='button' aria-pressed='false' disabled>" + a + "</button>"; }).join("") + "</div>"; }).join("");
  function sumUp() {
    var f = [], a = [], fb = $("founds").querySelectorAll("button"), ab = $("addGroups").querySelectorAll("button"), k;
    for (k = 0; k < fb.length; k++) if (fb[k].getAttribute("aria-pressed") === "true") f.push(fb[k].querySelector(".t").textContent);
    for (k = 0; k < ab.length; k++) { ab[k].disabled = !f.length; if (!f.length) ab[k].setAttribute("aria-pressed", "false"); else if (ab[k].getAttribute("aria-pressed") === "true") a.push(ab[k].textContent); }
    $("sumList").innerHTML = f.length ? f.concat(a).map(function (t) { return "<li>" + t + "</li>"; }).join("") : "<li class='empty'>Choose a foundation to start</li>";
    $("sumBtn").disabled = !f.length;
  }
  function toggle(e) { var b = e.target.closest("button"); if (!b || b.disabled) return; b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true"); sumUp(); }
  $("founds").addEventListener("click", toggle); $("addGroups").addEventListener("click", toggle);
  sumUp();
  function pickOne(id) { $(id).addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; var all = this.querySelectorAll("button"); for (var k = 0; k < all.length; k++) all[k].setAttribute("aria-pressed", all[k] === b ? "true" : "false"); }); }
  pickOne("b3Goal"); pickOne("b3When");
  function chosen(id) { var b = $(id).querySelector("[aria-pressed='true']"); return b ? b.textContent : ""; }
  var sumIdle = null;
  $("sumBtn").addEventListener("click", function () {
    var f = $("b3"); f.hidden = false;
    f.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    setTimeout(function () { $("b3Name").focus({ preventScroll: true }); }, reduce ? 0 : 450);
    this.textContent = "Complete step three";
  });
  $("b3Email").addEventListener("input", function () { this.removeAttribute("aria-invalid"); $("b3Err").textContent = ""; });
  $("b3").addEventListener("submit", function (e) {
    e.preventDefault();
    var em = $("b3Email").value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { $("b3Email").setAttribute("aria-invalid", "true"); $("b3Err").textContent = em ? "That email address looks incomplete." : "Add an email so we can send the proposal."; $("b3Email").focus(); return; }
    if (!this._ok) {
      var form = this, btn = form.querySelector("button[type=submit]"), label = btn.textContent, pick = function (sel) { return Array.prototype.map.call(document.querySelectorAll(sel), function (b) { return b.textContent; }); };
      btn.disabled = true; btn.textContent = "Sending"; $("b3Err").textContent = "";
      fetch("/api/packages/builder", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ foundations: pick("#founds button[aria-pressed=true] .t"), addOns: pick("#addGroups button[aria-pressed=true]"), propertyName: $("b3Name").value.trim(), propertyType: $("b3Type").value, rooms: $("b3Rooms").value.trim(), country: $("b3Where").value.trim(), goal: chosen("b3Goal"), start: chosen("b3When"), calculator: calcFigure(), email: em, company_site: $("b3Hp").value }) })
        .then(function (r) { if (!r.ok) throw 0; btn.disabled = false; btn.textContent = label; form._ok = 1; form.dispatchEvent(new Event("submit", { cancelable: true })); })
        .catch(function () { btn.disabled = false; btn.textContent = label; $("b3Err").textContent = "That did not send. Please email info@revolutionmedia.agency and we will reply from there."; });
      return;
    }
    this._ok = 0;
    var sum = $("sumBtn").parentNode; if (!sumIdle) sumIdle = sum.innerHTML;
    var items = Array.prototype.map.call($("sumList").querySelectorAll("li"), function (l) { return l.textContent; });
    var nm = $("b3Name").value.trim() || "Your property", rm = parseInt($("b3Rooms").value, 10), wh = $("b3Where").value.trim();
    var who = $("b3Type").value + (rm > 0 ? ", " + rm + " " + (rm === 1 ? "room" : "rooms") : "") + (wh ? ", " + wh : "");
    var esc = function (t) { return t.replace(/&/g, "&amp;").replace(/</g, "&lt;"); };
    sum.innerHTML = "<span class='sent-k'>Proposal request sent</span><p class='sent-t'>" + esc(nm) + "</p><p class='pwho'>" + esc(who) + ". Goal: " + chosen("b3Goal").toLowerCase() + ". Start: " + chosen("b3When").toLowerCase() + ".</p><ul>" + items.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul><ul class='next' aria-label='What happens next'><li><b>Today</b><span>We review your selection against your property type and size.</span></li><li><b>2 days</b><span>Your tailored proposal arrives at " + esc(em) + ", with scope, timeline and reporting.</span></li><li><b>Then</b><span>A 30-minute call to walk through it and adjust anything.</span></li></ul><p class='fine'>Sent to our team. We reply by email.</p><button class='lnk' type='button' id='sumEdit'>Change my package</button>";
    $("sumEdit").focus();
    if (window.innerWidth < 960) sum.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest("#sumEdit")) return;
    var sum = e.target.closest(".sum"); sum.innerHTML = sumIdle; sumUp();
    $("sumBtn").textContent = "Complete step three";
    $("sumBtn").addEventListener("click", function () { $("b3").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); $("b3Name").focus({ preventScroll: true }); });
  });

  /* ---------- problem checklist ---------- */
  function flagged() { var out = [], rows = document.querySelectorAll(".row"); for (var j = 0; j < rows.length; j++) if (rows[j].getAttribute("aria-pressed") === "true") out.push(rows[j].querySelector(".h").textContent); return out; }
  Q(".rows").addEventListener("click", function (e) {
    var b = e.target.closest(".row"); if (!b) return;
    b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true");
    var n = flagged().length;
    $("tally").textContent = n === 0 ? "We built Revolution Media to fix exactly this." : n === 6 ? "All six. That is exactly who we built Revolution Media for." : n + " of 6 sound familiar. That is where our first call starts.";
    refreshAgenda();
  });

  /* ---------- reservation card ---------- */
  var DAYS = [], d = new Date();
  while (DAYS.length < 5) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0 && d.getDay() !== 6) DAYS.push(new Date(d)); }
  var dayFmt = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short" });
  var longFmt = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" });
  $("days").innerHTML = DAYS.map(function (x, j) { return "<button type=\"button\" aria-pressed=\"" + (j === 0) + "\" data-v=\"" + j + "\">" + dayFmt.format(x).replace(",", "") + "</button>"; }).join("");
  ["days", "times"].forEach(function (id) {
    $(id).addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; var all = $(id).querySelectorAll("button"); for (var j = 0; j < all.length; j++) all[j].setAttribute("aria-pressed", all[j] === b ? "true" : "false"); });
  });
  /* no Friday afternoons: we are offline from Friday evening */
  function syncTimes() {
    var sel = $("days").querySelector("[aria-pressed=true]"), fri = !!sel && DAYS[+sel.dataset.v].getDay() === 5;
    var aft = $("times").querySelector("[data-v=afternoon]"), mor = $("times").querySelector("[data-v=morning]");
    aft.disabled = fri; aft.title = fri ? "Not available on Fridays" : "";
    if (fri && aft.getAttribute("aria-pressed") === "true") { aft.setAttribute("aria-pressed", "false"); mor.setAttribute("aria-pressed", "true"); }
  }
  $("days").addEventListener("click", syncTimes); syncTimes();
  function agendaItems() {
    var f = flagged(), out = document.getElementById("rooms") ? ["<li>$" + fmt.format(r100(state.commission || 0)) + " a year in OTA commission, from the calculator above</li>"] : [];
    if (f.length) out.push("<li>" + f.length + (f.length === 1 ? " problem" : " problems") + " you ticked: " + f.join(". ") + "</li>");
    else out.push("<li class=\"empty\">The problems you tick on the homepage will appear here.</li>");
    return out.join("");
  }
  function refreshAgenda() { if ($("agenda")) $("agenda").innerHTML = agendaItems(); }
  $("resvForm").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!this._ok) {
      var form = this, nm = $("rvName").value.trim(), em = $("rvEmail").value.trim(), btn = form.querySelector("button[type=submit]");
      $("rvErr").textContent = ""; $("rvEmail").removeAttribute("aria-invalid"); $("rvName").removeAttribute("aria-invalid");
      if (!nm) { $("rvName").setAttribute("aria-invalid", "true"); $("rvErr").textContent = "Add your name so we know who to expect."; $("rvName").focus(); return; }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { $("rvEmail").setAttribute("aria-invalid", "true"); $("rvErr").textContent = em ? "That email address looks incomplete." : "Add an email so we can confirm the time."; $("rvEmail").focus(); return; }
      var dd = DAYS[+$("days").querySelector("[aria-pressed=true]").dataset.v], tt = $("times").querySelector("[aria-pressed=true]").dataset.v;
      var label = btn.textContent; btn.disabled = true; btn.textContent = "Sending";
      fetch("/api/discovery-call", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ day: longFmt.format(dd).replace(",", ""), time: tt, timezone: TZ || "", propertyType: $("ptype").value, propertyName: $("rvProp").value.trim(), name: nm, email: em, problems: flagged(), calculator: calcFigure(), page: location.pathname, company_site: $("rvHp").value }) })
        .then(function (r) { if (!r.ok) throw 0; btn.disabled = false; btn.textContent = label; form._ok = 1; form.dispatchEvent(new Event("submit", { cancelable: true })); })
        .catch(function () { btn.disabled = false; btn.textContent = label; $("rvErr").textContent = "That did not send. Please email info@revolutionmedia.agency and we will reply from there."; });
      return;
    }
    this._ok = 0;
    var day = DAYS[+$("days").querySelector("[aria-pressed=true]").dataset.v], time = $("times").querySelector("[aria-pressed=true]").dataset.v;
    $("doneWhen").textContent = longFmt.format(day).replace(",", "") + ", " + time + (TZ ? " (" + TZ + ")" : "");
    $("doneList").innerHTML = "<li>" + $("ptype").value + "</li>" + agendaItems().replace(/<li class="empty">.*?<\/li>/, "");
    $("resvForm").hidden = true; $("resvDone").hidden = false; $("resvBack").focus();
  });
  $("resvBack").addEventListener("click", function () { $("resvDone").hidden = true; $("resvForm").hidden = false; });

  /* ---------- service pages, blog and articles ---------- */
  function rtOf(sl) { return RT[sl] || 0; }
  function postRow(x) { var rt = rtOf(x.slug); return "<li><a href='#" + x.slug + "'><span class='meta'><span>" + x.date + "</span><span>" + x.cat + "</span>" + (rt ? "<span class='rt'>" + rt + " min read</span>" : "") + "</span><span class='t'>" + x.title + "</span><span class='d'>" + x.excerpt + "</span></a></li>"; }
  $("homePosts").innerHTML = DATA.posts.slice(0, 3).map(postRow).join("");
  var KEY = { "marketing-strategy": /ROI|Direct Booking Strategy/, "google-ads": /Google Ads/, "meta-ads": /Meta Ads/, "tiktok-ads": /TikTok/, "social-media-management": /Social Media Strategy|Instagram/, "content-creation": /Content Creation|Filming/, "photography": /Filming|Content Creation/, "copywriting": /Content Marketing|ChatGPT/, "seo-google-business-profile": /ChatGPT|Beyond Google/, "ai-search": /ChatGPT|Beyond Google/, "booking-tracking": /ROI|Booking Engine/, "email-marketing": /Email|Direct Booking Strategy/ };
  function renderService(slug) {
    var x = SV[slug], idx = DATA.services.indexOf(x), n = DATA.services.length;
    $("svName").textContent = x.name; $("svHero").innerHTML = x.hero; $("svSub").innerHTML = x.sub;
    $("svPtitle").innerHTML = x.ptitle; $("svBuilt").innerHTML = x.built; $("svProblem").innerHTML = x.problem;
    $("svApproach").innerHTML = x.approach.map(function (t, j) { return "<li><span class='n'>0" + (j + 1) + "</span><p>" + t + ".</p></li>"; }).join("");
    $("svIncl").innerHTML = x.included.map(function (t) { return "<li>" + t + "</li>"; }).join("");
    var av = availOf(x.slug); $("svAvail").textContent = av[0]; $("svAvail").className = "avail" + (av[1] ? " sa" : "");
    $("svFaqTitle").textContent = x.name + " questions";
    var JN = ["Dreaming", "Searching", "Deciding", "Booking direct"];
    $("svJr").innerHTML = JN.map(function (n, j) { var on = STAGES[j].svc.some(function (q) { return q[0] === x.name; }); return "<li class='" + (on ? "" : "") + "' style='--i:" + j + "' data-on='" + on + "'>" + n + "</li>"; }).join("");
    setTimeout(function () { [].forEach.call($("svJr").children, function (li) { if (li.dataset.on === "true") li.classList.add("on"); }); }, 60);
    accordion($("svFaq"), x.faq, 0);
    var posts = DATA.posts.filter(function (q) { return KEY[slug].test(q.title); }).slice(0, 2);
    var rows = posts.map(function (q) { return "<a href='#" + q.slug + "'><span class='k'>Guide</span><span class='t'>" + q.title + "</span><span class='d'>" + q.excerpt + "</span></a>"; });
    for (var k = 1; k <= 3; k++) { var o = DATA.services[(idx + k) % n], d = SERVICES[(idx + k) % n][1]; rows.push("<a href='#" + o.slug + "'><span class='k'>Service</span><span class='t'>" + o.name + "</span><span class='d'>" + d + "</span></a>"); }
    $("svRel").innerHTML = rows.join("");
  }
  var CATS = ["All"]; DATA.posts.forEach(function (x) { if (CATS.indexOf(x.cat) < 0) CATS.push(x.cat); });
  var blogCat = "All";
  function renderBlog() {
    var q = $("blogQ").value.trim().toLowerCase();
    $("blogCats").innerHTML = CATS.map(function (c) { return "<button type='button' aria-pressed='" + (c === blogCat) + "' data-c='" + c + "'>" + c + "<span class='cnt'>" + (c === "All" ? DATA.posts.length : DATA.posts.filter(function (x) { return x.cat === c; }).length) + "</span></button>"; }).join("");
    var list = DATA.posts.filter(function (x) { return (blogCat === "All" || x.cat === blogCat) && (!q || (x.title + " " + x.excerpt).toLowerCase().indexOf(q) >= 0); });
    $("blogCount").textContent = list.length === DATA.posts.length ? list.length + " articles" : list.length + " of " + DATA.posts.length + " articles";
    var f = !q && list.length ? list[0] : null;
    $("blogFeat").innerHTML = f ? "<a class='feat' href='#" + f.slug + "'><span class='meta'>" + f.date + " &middot; " + f.cat + "</span><span class='t'>" + f.title + "</span><span class='d'>" + f.excerpt + "</span><span class='go'>Read the article</span></a>" : "";
    var rest = f ? list.slice(1) : list, cap = q || blogAll ? rest.length : 8;
    /* every article stays in the page, the later ones hidden, so search engines find each link */
    $("blogList").innerHTML = rest.map(function (x, i) { var r = postRow(x); return i < cap ? r : r.replace("<li>", "<li hidden>"); }).join("") || (list.length ? "" : "<li class='none'>No articles match that search. Try a shorter word, or pick another category.</li>");
    var left = Math.max(0, rest.length - cap);
    $("blogMoreWrap").hidden = left <= 0;
    $("blogMore").textContent = "Show " + left + " more " + (left === 1 ? "article" : "articles");
  }
  var blogAll = false;
  $("blogMore").addEventListener("click", function () {
    var n = $("blogList").querySelectorAll("li:not([hidden])").length; blogAll = true; renderBlog();
    var nx = $("blogList").children[n]; if (nx) { var a = nx.querySelector("a"); if (a) a.focus({ preventScroll: true }); }
  });
  $("blogCats").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; blogCat = b.dataset.c; blogAll = false; renderBlog(); });
  $("blogQ").addEventListener("input", renderBlog);
  var ARTS = {};
  var PO_CTA = {
    "Direct Bookings and Revenue": [["ota-calculator", "Tool", "OTA commission calculator", "See what commission costs your property each year, platform by platform."], ["marketing-strategy", "Service", "Marketing Strategy", "A direct booking plan built around your rooms, rates and seasons."]],
    "Paid Media and Search": [["google-ads", "Service", "Google Ads", "Campaigns that capture travellers already searching for a stay like yours."], ["meta-ads", "Service", "Meta Ads", "Demand creation on Facebook and Instagram, tracked to the booking."]],
    "Social and Content": [["content-creation", "Service", "Content Creation", "Short-form video and photography that makes people want to stay."], ["social-media-management", "Service", "Social Media Management", "Consistent, on-brand channels that send guests to your booking engine."]],
    "Strategy and Measurement": [["marketing-strategy", "Service", "Marketing Strategy", "Know where every dollar goes and what it brings back."], ["ota-calculator", "Tool", "OTA commission calculator", "Put a number on what your OTA mix costs before you plan."]],
    "Hospitality Tech": [["marketing-strategy", "Service", "Marketing Strategy", "A stack and a plan that work together to win direct bookings."], ["ota-calculator", "Tool", "OTA commission calculator", "See what moving bookings direct is worth to your property."]]
  };
  var PATHS = [
    ["Cut what you pay OTAs", "For properties where most bookings arrive through Booking.com, Expedia or Airbnb.", [
      ["post-ota-dependency-the-hidden-risk-facing-south-african-lodg", "Why a high OTA share is a business risk, not just a cost."],
      ["post-how-to-reduce-ota-commissions-the-real-maths-behind-15-to", "What commission really costs a year, and seven levers that move it."],
      ["post-the-complete-direct-booking-strategy-for-lodges-and-bout", "The full system for winning bookings direct."],
      ["post-how-to-set-up-a-booking-engine-that-drives-more-direct-r", "Make sure the last click actually converts."]], "ota-calculator", "Work out your own commission bill"],
    ["Fill the quiet months", "For seasonal properties with midweek gaps or a low season they dread.", [
      ["post-meta-ads-for-hotels-how-to-fill-empty-rooms-in-off-peak", "Create demand for dates nobody was searching for."],
      ["post-the-festive-season-playbook-fill-your-december-calendar", "Plan peak season early enough to protect the rate."],
      ["post-google-ads-for-hotels-the-complete-2026-guide", "Capture travellers who are already looking."],
      ["post-email-marketing-for-hotels-build-loyalty-and-drive-repea", "Bring past guests back when you need them most."]], "meta-ads", "See how we run off-peak campaigns"],
    ["Prove what marketing returns", "For owners who want to know which spend is working before adding more.", [
      ["post-the-8-point-hotel-digital-marketing-audit-run-it-yoursel", "Find the gaps in an afternoon."],
      ["post-how-to-measure-hotel-marketing-roi-and-stop-guessing", "Track bookings, not likes."],
      ["post-google-search-console-now-tracks-your-instagram-and-tikt", "Use the free data you already have."],
      ["post-hotel-marketing-beyond-google-the-channels-everyone-forg", "Check the channels most properties forget."]], "marketing-strategy", "See how we build a strategy"],
    ["Build content that books", "For properties ready to show up properly on Instagram and TikTok.", [
      ["post-hotel-content-creation-that-drives-bookings-not-just-lik", "Content that leads to a booking, not just a like."],
      ["post-tiktok-marketing-for-hotels-vs-instagram-where-should-yo", "Choose where your effort goes first."],
      ["post-the-complete-phone-filming-kit-for-hotels-gear-by-budget", "Film it well with a phone and a small budget."],
      ["post-social-media-strategy-for-hotels-beyond-likes-to-direct", "Turn followers into direct enquiries."]], "content-creation", "See our content service"]
  ];
  var pathSel = 0;
  PATHS.forEach(function (p) { p[2] = p[2].filter(function (x) { return PO[x[0]]; }); });
  function renderPaths(anim) {
    $("pathTabs").innerHTML = PATHS.map(function (p, j) {
      var mins = p[2].reduce(function (t, x) { return t + rtOf(x[0]); }, 0);
      return "<button type='button' aria-pressed='" + (j === pathSel) + "' data-i='" + j + "'><span class='n'>0" + (j + 1) + "</span><span class='t'>" + p[0] + "</span><span class='m'>" + mins + " min</span><span class='q'>" + p[1] + "</span></button>";
    }).join("");
    var p = PATHS[pathSel], mins = p[2].reduce(function (t, x) { return t + rtOf(x[0]); }, 0), b = $("pathBody");
    b.innerHTML = "<span class='k'>" + p[2].length + " articles &middot; about " + mins + " minutes in total</span><ol>" + p[2].map(function (x, j) {
      var po = PO[x[0]]; return "<li><a href='#" + x[0] + "'><span class='pdot'>" + (j + 1) + "</span><span class='t'>" + po.title + "</span><span class='w'>" + rtOf(x[0]) + " min</span><span class='why'>" + x[1] + "</span></a></li>";
    }).join("") + "</ol><a class='lnk go' href='#" + p[3] + "'>" + p[4] + "</a>";
    b.classList.remove("swap"); if (anim) { void b.offsetWidth; b.classList.add("swap"); }
  }
  $("pathTabs").addEventListener("click", function (e) { var t = e.target.closest("button"); if (!t) return; pathSel = +t.dataset.i; renderPaths(true); var nb = $("pathTabs").querySelector("[data-i='" + pathSel + "']"); if (nb) nb.focus(); });
  renderPaths(false);
  $("homePosts").innerHTML = DATA.posts.slice(0, 3).map(postRow).join("");
  var poIO = null, poHeads = [], poWords = 0;
  function buildArticle(raw) {
    var box = document.createElement("div"); box.innerHTML = raw;
    var kids = Array.prototype.slice.call(box.children), out = document.createElement("div"), i = 0, n = 0, toc = [];
    while (i < kids.length) {
      var el = kids[i];
      if (el.tagName === "H2" && /frequently asked/i.test(el.textContent)) {
        n++; el.id = "po-h" + n; toc.push([el.id, el.textContent]); el.insertAdjacentHTML("afterbegin", "<span class='n'>" + (n < 10 ? "0" : "") + n + "</span>"); out.appendChild(el); i++;
        var wrapF = document.createElement("div"); wrapF.className = "faqs"; var cur = null;
        while (i < kids.length && kids[i].tagName !== "H2") {
          var k = kids[i];
          if (k.tagName === "H3") { cur = document.createElement("details"); cur.innerHTML = "<summary></summary><div class='a'></div>"; cur.firstChild.textContent = k.textContent; wrapF.appendChild(cur); }
          else if (cur) cur.lastChild.appendChild(k); else wrapF.appendChild(k);
          i++;
        }
        out.appendChild(wrapF); continue;
      }
      if (el.tagName === "H2") { n++; el.id = "po-h" + n; toc.push([el.id, el.textContent]); el.insertAdjacentHTML("afterbegin", "<span class='n'>" + (n < 10 ? "0" : "") + n + "</span>"); }
      if (el.tagName === "TABLE") { var t = document.createElement("figure"); t.innerHTML = "<div class='tbl'></div>"; t.firstChild.appendChild(el); el = t; }
      if (el.tagName === "FIGURE" && el.querySelector("table") && !el.querySelector(".tbl")) { var tb = el.querySelector("table"), w = document.createElement("div"); w.className = "tbl"; tb.parentNode.insertBefore(w, tb); w.appendChild(tb); }
      out.appendChild(el); i++;
    }
    return { node: out, toc: toc };
  }
  function tocHtml(toc) { return toc.map(function (t, j) { return "<a href='#' data-to='" + t[0] + "'><span>" + (j < 9 ? "0" : "") + (j + 1) + "</span>" + t[1].replace(/</g, "&lt;") + "</a>"; }).join(""); }
  function poProgress() {
    if (!PO[current]) return;
    var b = $("poBody"), r = b.getBoundingClientRect(), h = r.height - window.innerHeight * .6, p = Math.min(1, Math.max(0, -r.top / Math.max(1, h)));
    var left = Math.ceil(poWords * (1 - p) / 230);
    $("poLeft").textContent = p >= .98 ? "You have reached the end" : left <= 1 ? "Less than a minute left" : left + " minutes left";
  }
  window.addEventListener("scroll", function () { if (PO[current]) requestAnimationFrame(poProgress); }, { passive: true });
  function renderPost(slug) {
    var body = $("poBody");
    poWords = +(body.dataset.words || 0);
    poHeads = [].slice.call(body.querySelectorAll("h2[id]"));
    var links = document.querySelectorAll("#poToc a");
    if (poIO) poIO.disconnect();
    if (window.IntersectionObserver) {
      poIO = new IntersectionObserver(function (es) { es.forEach(function (en) { if (!en.isIntersecting) return; for (var k = 0; k < links.length; k++) links[k].classList.toggle("on", links[k].dataset.to === en.target.id); }); }, { rootMargin: "-20% 0px -70% 0px" });
      poHeads.forEach(function (h) { poIO.observe(h); });
    }
    if (links[0]) links[0].classList.add("on");
    setTimeout(poProgress, 0);
  }
  function tocJump(e) {
    var a = e.target.closest("a[data-to]"); if (!a) return; e.preventDefault();
    var t = $(a.dataset.to); if (!t) return;
    t.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    if (a.closest("#poTocM")) $("poTocM").open = false;
  }
  $("poToc").addEventListener("click", tocJump); $("poTocMNav").addEventListener("click", tocJump);
  $("poCopy").addEventListener("click", function () {
    var u = location.href, b = this, done = function () { b.textContent = "Link copied"; setTimeout(function () { b.textContent = "Copy link to this article"; }, 2200); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(done, done); else done();
  });

  /* ---------- case study pages ---------- */
  var CP = [{"slug": "case-boutique-safari-lodge", "place": "Boutique safari lodge", "region": "South Africa", "title": "From OTA-dependent to direct booking powerhouse", "tags": ["Viral content", "Paid media", "Conversion optimisation"], "metrics": [["80<em>%+</em>", "Direct booking rate"], ["2<em>M+</em>", "Total digital views"], ["13<em>%</em>", "Ad click-through rate"], ["<em>+</em>67<em>%</em>", "Time on booking page"]], "tldr": "A boutique safari lodge stuck at 90% OTA-driven bookings rebuilt its demand around viral organic content and high-performance paid media. Direct bookings rose from 10% to over 80% alongside a rate increase, giving the property full control of its guest data, pricing and margin.", "problem": "The lodge was almost entirely dependent on online travel agencies for bookings. When we began, 90% of all reservations came through third-party platforms, leaving the business exposed to heavy commission fees and with little control over its guest relationships. Only 10% of bookings were direct.", "strategy": "Rather than a conventional marketing funnel, we built a self-perpetuating ecosystem with four connected stages. Each one feeds the next.", "stages": [["The Spark", "Viral content for mass awareness"], ["The Acceleration", "High-performance paid advertising"], ["The Momentum", "An optimised on-site experience that converts visitors"], ["The Impact", "Direct bookings replacing OTA dependency, compounding over time"]], "execution": "We created content that reached over 2 million organic views across Facebook and Instagram before any money was spent on ads. Paid campaigns then achieved a 13% click-through rate, five times the industry average, at a cost per click between a twentieth and an eighth of the usual industry range. Time on the reservations page ran 67% above the industry standard, a sign that visitors arrived ready to book. One finding changed the build: 90% of visitors arrived on Android through Facebook's in-app browser, so we optimised the booking engine for exactly that.", "bench": [["Direct share of bookings", 80, "80%+", 35, "30% to 40%", "Industry norm for independent hotels", false], ["Link click to reservation", 9.7, "9.7%", 2.82, "2.82%", "Industry average", false], ["Ad click-through rate", 13, "13%", 2.6, "about 2.6%", "Industry average, implied by five times", false], ["Time on the reservations page", 167, "+67%", 100, "standard", "Industry standard set to 100", false]], "results": "Direct bookings rose from 10% to over 80%, alongside a rate increase. The norm for independent hotels is 30% to 40% direct, so the lodge now sits at more than double the industry benchmark, with full ownership of its guest data, pricing and brand. Link clicks converted to reservations at 9.7%, over three times the industry average of 2.82%.", "flip": true, "services": ["meta-ads", "content-creation", "google-ads"]}, {"slug": "case-luxury-private-island", "place": "Ultra-luxury private island", "region": "Seychelles", "title": "From hidden gem to market leader with a full-funnel digital strategy", "tags": ["Full-funnel strategy", "Google Ads", "Meta Ads", "SEO and content"], "metrics": [["<em>+</em>114<em>%</em>", "Active user growth"], ["<em>+</em>36<em>%</em>", "Organic traffic growth"], ["7,200<em>+</em>", "Google Ads sessions"], ["340<em>K+</em>", "Facebook reach"]], "tldr": "An ultra-luxury private island resort relying on passive organic traffic moved to a proactive, full-funnel model spanning Meta awareness, organic search authority and high-intent Google Ads. Active users grew 114% and organic traffic 36%, turning a hidden gem into a market leader with a repeatable acquisition engine.", "problem": "The resort ran an organic-only digital strategy, relying on people who already knew the brand or searched for very specific terms. That capped growth and left revenue for competitors to capture. There was no way to create awareness, build trust with new audiences, or reach high-value travellers at the moment they showed interest.", "strategy": "We moved the property to a proactive, full-funnel acquisition model built on three pillars. The results came from how they work together: fame creates recognition, trust builds credibility, demand captures the booking.", "stages": [["Fame", "Meta ads for mass awareness and brand recall"], ["Trust", "Organic content that builds search authority"], ["Demand", "Google Ads that capture travellers who are searching and ready to book"]], "execution": "Two high-quality blog posts a month lifted organic traffic by 36%. Google Ads targeted high-intent searches and generated 7,200+ qualified sessions at a mobile click-through rate of 10.3%, 37% above the industry standard, with a cost per click 60% below the benchmark. Google classifies that combination as 'Unicorn' status. Facebook campaigns reached 340,000+ people with 1.3M+ impressions, at a cost per thousand impressions about eight times lower than the industry benchmark.", "bench": [["Active users", 48732, "48,732", 22762, "22,762", "Before the campaign", false], ["Mobile click-through rate", 10.3, "10.3%", 7.5, "about 7.5%", "Industry standard, implied by 37% above", false], ["Cost per click", 40, "60% lower", 100, "benchmark", "Benchmark set to 100. Lower is better", true], ["Cost per thousand impressions", 12.5, "8x lower", 100, "benchmark", "Benchmark set to 100. Lower is better", true]], "results": "Active users grew 114%, from 22,762 to 48,732. The key international markets grew fastest: the United States by 115%, Germany by 116% and the United Kingdom by 128%. The campaign tracked 344 click-to-book events, 315 visits of 60 seconds or more, and 64 contact form submissions, all signs of genuine purchase intent from high-value travellers.", "markets": [["United Kingdom", 128], ["Germany", 116], ["United States", 115]], "services": ["google-ads", "meta-ads", "seo-google-business-profile"]}, {"slug": "case-event-furniture-rental", "place": "Event rental, business and consumer", "region": "Gauteng, South Africa", "title": "Building a high-performance growth engine that outperformed at every stage", "tags": ["Paid search", "Lead generation", "Conversion optimisation"], "metrics": [["100<em>%</em>", "Year-on-year traffic growth"], ["120<em>+</em>", "Qualified leads"], ["15.5<em>%</em>", "Top ad click-through rate"], ["6.6<em>%</em>", "Form conversion rate"]], "tldr": "An event furniture rental company needed higher-quality traffic and a sustainable lead engine in a competitive market. A three-stage paid search and conversion system doubled year-on-year traffic and generated 120+ qualified leads, at a cost per lead that suits high-value recurring contracts.", "problem": "The company needed to grow its digital presence and generate qualified leads in a competitive business and consumer market. The goal was not simply to buy traffic. It was to attract and convert better traffic than its competitors, and to build a sustainable lead engine with a measurable cost per acquisition.", "strategy": "We built a three-stage, self-reinforcing system, where each stage strengthens the next.", "stages": [["Winning the click", "Highly relevant ad copy aimed at high-intent searches"], ["Earning the engagement", "An on-site experience that guides visitors toward a commercial action"], ["Driving the action", "Two ways to convert: instant chat for quick enquiries, and a formal quote form for serious business leads"]], "execution": "Top headline ads achieved a 15.5% click-through rate, three times the industry norm. Average time on page reached 80 seconds, 48% above the global average, and the bounce rate was 49.55% against an industry norm of 60% to 70% for business paid traffic. The catalogue page became the second most visited page on the site, with 1,710 views. Mobile calls to action, including click-to-call and WhatsApp chat, confirmed the mobile-first approach.", "bench": [["Top ad click-through rate", 15.5, "15.5%", 5.2, "about 5%", "Industry norm, implied by three times", false], ["Average time on page", 80, "80 sec", 54, "54 sec", "Global average, implied by 48% above", false], ["Bounce rate", 49.55, "49.55%", 65, "60% to 70%", "Industry norm. Lower is better", true], ["Quote form conversion", 6.6, "6.6%", 3.5, "2% to 5%", "Industry standard", false]], "results": "Year-on-year traffic and acquisition doubled. The campaign generated 120+ qualified leads and 2,000+ high-intent active users. The ad conversion rate reached 3.5%, 28% above the 2.73% industry average, and the formal quote form converted at 6.6%, well above the 2% to 5% industry standard. The cost per qualified lead is sustainable given the lifetime value of recurring event rental contracts.", "services": ["google-ads", "marketing-strategy", "copywriting"]}], CPS = {}; CP.forEach(function (c) { CPS[c.slug] = c; });

  /* ---------- case studies index: benchmark board and pattern ---------- */
  var BB = [];
  CP.forEach(function (c, ci) { c.bench.forEach(function (b) { BB.push({ ci: ci, b: b, x: b[6] ? b[3] / b[1] : b[1] / b[3] }); }); });
  var bbSel = -1, bbSort = "big";
  function fx(x) { var r = Math.round(x * 10) / 10; return (r % 1 === 0 ? r.toFixed(0) : r.toFixed(1)) + "x"; }
  function renderBB(anim) {
    $("bbCase").innerHTML = ["All three"].concat(CP.map(function (c) { return c.place; })).map(function (t, j) { return "<button type='button' aria-pressed='" + (j - 1 === bbSel) + "' data-i='" + (j - 1) + "'>" + t + "</button>"; }).join("");
    var rows = BB.filter(function (r) { return bbSel < 0 || r.ci === bbSel; }).slice();
    if (bbSort === "big") rows.sort(function (a, b) { return b.x - a.x; });
    var all = BB.length, beat = BB.filter(function (r) { return r.x > 1; }).length;
    $("bbSub").textContent = beat === all ? "Across " + all + " measured metrics in three case studies, each property beat its benchmark on every one." : beat + " of " + all + " metrics beat their benchmark.";
    $("bboard").innerHTML = rows.map(function (r) {
      var b = r.b, c = CP[r.ci], mx = Math.max(b[1], b[3]) * 1.06;
      return "<li><a href='#" + c.slug + "'><span class='lb'><span>" + c.place + "</span><b>" + b[0] + "</b></span><span class='bars'><span class='br us'><span><i style='--w:" + (b[1] / mx * 100).toFixed(1) + "%'></i></span><em>" + b[2] + "</em></span><span class='br them'><span><i style='--w:" + (b[3] / mx * 100).toFixed(1) + "%'></i></span><em>" + b[4] + "</em></span></span><span class='x'><b>" + fx(r.x) + "</b><small>" + (b[6] ? "lower than " : "vs ") + b[5].replace(/\. Lower is better$/, "").replace(/^Benchmark set to 100$/, "the benchmark").replace(/^Industry standard set to 100$/, "the industry standard").replace(/, implied by .*$/, " (implied)").toLowerCase() + "</small></span></a></li>";
    }).join("");
    var bd = $("bboard"); bd.classList.remove("go"); if (anim) { void bd.offsetWidth; bd.classList.add("go"); }
  }
  $("bbCase").addEventListener("click", function (e) { var t = e.target.closest("button"); if (!t) return; bbSel = +t.dataset.i; renderBB(true); });
  function bbSet(v) { bbSort = v; $("bbBig").setAttribute("aria-pressed", v === "big" ? "true" : "false"); $("bbCs").setAttribute("aria-pressed", v === "big" ? "false" : "true"); renderBB(true); }
  $("bbBig").addEventListener("click", function () { bbSet("big"); }); $("bbCs").addEventListener("click", function () { bbSet("case"); });
  renderBB(false);
  var COMMON = [
    ["We measured bookings, not reach", "Reach and engagement were reported, but every campaign was judged on the action that leads to revenue.", [
      [0, "9.7%", "of link clicks became reservations at the safari lodge"], [1, "344", "click-to-book events tracked for the private island"], [2, "120+", "qualified leads for the event rental company"]]],
    ["We built for the phone people actually use", "Each property's guests arrived on mobile, so the last step was designed for the screen in their hand.", [
      [0, "90%", "of lodge visitors came through Facebook's in-app browser on Android"], [1, "10.3%", "mobile click-through rate on the island's Google Ads"], [2, "6.6%", "quote form conversion, with click-to-call and WhatsApp alongside"]]],
    ["Each stage fed the next", "No channel ran on its own. Awareness, search and conversion were planned as one system.", [
      [0, "2M+", "organic views before any ad spend at the lodge"], [1, "+36%", "organic traffic growth from two blog posts a month"], [2, "15.5%", "top ad click-through rate, three times the industry norm"]]]
  ];
  $("common").innerHTML = COMMON.map(function (m, j) {
    return "<li><span class='n'>0" + (j + 1) + "</span><h3>" + m[0] + "</h3><p>" + m[1] + "</p><ul>" + m[2].map(function (e) { var c = CP[e[0]]; return "<li><a href='#" + c.slug + "'><b>" + e[1] + "</b><span>" + e[2] + "</span></a></li>"; }).join("") + "</ul></li>";
  }).join("");
  var chapIO = null;
  function renderCase(slug) {
    var c = CPS[slug];
    $("csPlace").textContent = c.place; $("csTitle").textContent = c.title; $("csWhere").textContent = c.region;
    $("csMetrics").innerHTML = c.metrics.map(function (m) { return "<div><b>" + m[0] + "</b><span>" + m[1] + "</span></div>"; }).join("");
    $("csTldr").textContent = c.tldr; $("csTags").innerHTML = c.tags.map(function (t) { return "<span>" + t + "</span>"; }).join("");
    $("csProblemT").textContent = c.problem; $("csStrategyT").textContent = c.strategy; $("csExecT").textContent = c.execution; $("csResultsT").textContent = c.results;
    $("csFlow").style.setProperty("--n", c.stages.length);
    $("csFlow").innerHTML = c.stages.map(function (st, j) { return "<li><i>Stage " + (j + 1) + "</i><b>" + st[0] + "</b><span>" + st[1] + "</span></li>"; }).join("");
    $("csBench").innerHTML = "<span class='k'>Against the industry benchmark</span><div class='bench-key'><span><i style='background:var(--black)'></i>This property</span><span><i style='box-shadow:inset 0 0 0 1.5px var(--g600)'></i>Benchmark</span></div><ul style='display:grid;gap:22px'>" + c.bench.map(function (b) {
      var mx = Math.max(b[1], b[3]) * 1.08;
      return "<li><div class='lb'>" + b[0] + "<small>" + b[5] + "</small></div><div class='bar us'><span><i style='--w:" + (b[1] / mx * 100).toFixed(1) + "%'></i></span><em>" + b[2] + "</em></div><div class='bar them'><span><i style='--w:" + (b[3] / mx * 100).toFixed(1) + "%'></i></span><em>" + b[4] + "</em></div></li>";
    }).join("") + "</ul>";
    var ex = "";
    if (c.markets) ex = "<ul class='mkts' aria-label='Growth in active users by market'>" + c.markets.map(function (m) { return "<li>" + m[0] + "<span><i style='--w:" + (m[1] / 140 * 100).toFixed(1) + "%'></i></span>+" + m[1] + "%</li>"; }).join("") + "</ul>";
    if (c.flip) ex = "<div class='cs-flip'>" + FLIP + "</div>";
    $("csExtra").innerHTML = ex; if (c.flip) mountFlip($("csExtra"));
    $("csRel").innerHTML = c.services.map(function (sl) { var x = SV[sl], d = SERVICES[DATA.services.indexOf(x)][1]; return "<a href='#" + sl + "'><span class='k'>Service</span><span class='t'>" + x.name + "</span><span class='d'>" + d + "</span></a>"; }).join("");
    var cb = $("csBench"); cb.classList.remove("in"); cb.classList.add("rv"); if (rv) rv.observe(cb); else cb.classList.add("in");
    var links = $("csChap").querySelectorAll("a");
    if (chapIO) chapIO.disconnect();
    if (window.IntersectionObserver) {
      chapIO = new IntersectionObserver(function (es) { es.forEach(function (en) { if (!en.isIntersecting) return; for (var k = 0; k < links.length; k++) links[k].classList.toggle("on", links[k].dataset.to === en.target.id); }); }, { rootMargin: "-40% 0px -55% 0px" });
      ["csProblem", "csStrategy", "csExecution", "csResults"].forEach(function (id) { chapIO.observe($(id)); });
    }
    links[0].classList.add("on");
  }
  $("csChap").addEventListener("click", function (e) { var a = e.target.closest("a"); if (!a) return; e.preventDefault(); $(a.dataset.to).scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); });

  /* ---------- OTA commission calculator ---------- */
  var PLAT = [["Booking.com", 15, 30, 5], ["Expedia", 18, 45, 5], ["Airbnb", 15, 2, 0], ["Agoda", 20, 40, 5], ["Hotels.com", 18, 45, 5], ["Trivago", 15, 30, 0], ["Vrbo", 8, 7, 0], ["Tripadvisor", 15, 35, 0], ["LekkeSlaap", 15, 0, 3]]; // name, commission %, days to payout (0 = before arrival), visibility programme %
  var ocOn = [true, true, false, false, false, false, false, false, false], ocTouched = false;
  $("ocPlats").innerHTML = PLAT.map(function (p, j) { return "<button type='button' data-i='" + j + "' aria-pressed='" + ocOn[j] + "'><b>" + p[0] + "</b><span>" + p[1] + "% commission, paid " + (p[2] ? "after " + p[2] + (p[2] === 1 ? " day" : " days") : "before arrival") + "</span></button>"; }).join("");
  function ocNum(id, lo, hi) { var v = parseFloat($(id).value); if (!isFinite(v)) v = 0; return Math.min(hi, Math.max(lo, v)); }
  function ocCalc() {
    var cur = $("ocCur").value, f = function (n) { return cur + fmt.format(Math.round(n)); };
    var rooms = ocNum("ocRooms", 0, 999), rate = ocNum("ocRate", 0, 99999), occ = ocNum("ocOcc", 0, 100), share = ocNum("ocShare", 0, 100), shift = ocNum("ocShift", 0, 80), vis = $("ocVis").getAttribute("aria-pressed") === "true";
    var sel = PLAT.filter(function (p, j) { return ocOn[j]; });
    var rev = rooms * rate * occ / 100 * 365, ota = rev * share / 100;
    var blend = sel.length ? sel.reduce(function (a, p) { return a + p[1] + (vis ? p[3] : 0); }, 0) / sel.length : 0;
    var delay = sel.length ? sel.reduce(function (a, p) { return a + p[2]; }, 0) / sel.length : 0;
    var comm = ota * blend / 100, save = comm * shift / 100;
    $("ocShareOut").textContent = share + "%"; $("ocShiftOut").textContent = shift + "%";
    $("ocShare").style.setProperty("--fill", share + "%"); $("ocShift").style.setProperty("--fill", (shift / 80 * 100) + "%");
    $("ocBig").textContent = sel.length ? f(comm) : "Pick a platform";
    $("ocMonth").textContent = f(comm / 12); $("ocBlend").textContent = (Math.round(blend * 10) / 10) + "%";
    $("ocOtaRev").textContent = f(ota); $("ocPipe").textContent = f(ota / 365 * delay);
    $("ocSave").textContent = f(save);
    var otaAfter = ota * (1 - shift / 100), commAfter = comm - save, direct = rev - otaAfter, pc = function (n) { return (rev > 0 ? n / rev * 100 : 0) + "%"; };
    $("ocSd").style.flexBasis = pc(direct); $("ocSo").style.flexBasis = pc(otaAfter - commAfter); $("ocSc").style.flexBasis = pc(commAfter);
    $("ocVd").textContent = f(direct); $("ocVo").textContent = f(otaAfter - commAfter); $("ocVc").textContent = f(commAfter);
    var lanes = {}, edge = function (d) { return d < 5 ? "transform:none;justify-items:start;" : ""; }, mk = sel.map(function (p) { var day = p[2] < 10 ? 0 : p[2], lane = lanes[day] = (lanes[day] || 0) + 1; return "<span class='mk' style='" + edge(p[2]) + "left:" + (p[2] / 60 * 100) + "%;--hh:" + (12 + lane * 16) + "px'>" + p[0] + "</span>"; });
    if (sel.length) mk.push("<span class='mk avg' style='" + edge(delay) + "left:" + (delay / 60 * 100) + "%;--hh:76px'>Average " + Math.round(delay) + " days</span>");
    $("ocAxis").innerHTML = mk.join("");
  }
  ["ocRooms", "ocRate", "ocOcc", "ocShare", "ocShift", "ocCur"].forEach(function (id) { $(id).addEventListener("input", function () { ocTouched = true; ocCalc(); }); });
  $("ocPlats").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; var j = +b.dataset.i; ocOn[j] = !ocOn[j]; b.setAttribute("aria-pressed", ocOn[j] ? "true" : "false"); ocCalc(); });
  $("ocVis").addEventListener("click", function () { var b = $("ocVis"); b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true"); ocCalc(); });
  function ocSync() { if (ocTouched) return; if (!document.getElementById("rooms")) { ocCalc(); return; } $("ocRooms").value = num("rooms", 1, 999); $("ocRate").value = num("rate", 0, 9999); $("ocOcc").value = num("occ", 0, 100); $("ocShare").value = num("ota", 0, 100); ocCalc(); }
  ocCalc();

  function calcFigure() {
    if (document.getElementById("rooms")) return { from: "Homepage calculator", commission: "$" + fmt.format(r100(state.commission || 0)) + " a year", rooms: String(num("rooms", 1, 999)), rate: "$" + num("rate", 0, 9999), occupancy: num("occ", 0, 100) + "%", otaShare: num("ota", 0, 100) + "%" };
    if (document.getElementById("ocRooms")) return { from: "OTA commission calculator", commission: $("ocBig").textContent + " a year", rooms: $("ocRooms").value, rate: $("ocCur").value + $("ocRate").value, occupancy: $("ocOcc").value + "%", otaShare: $("ocShare").value + "%", platforms: PLAT.filter(function (p, j) { return ocOn[j]; }).map(function (p) { return p[0]; }).join(", ") };
    return null;
  }
  /* ---------- header, views and reveal ---------- */
  var top = document.querySelector(".top"), waBtn = document.querySelector(".wa");
  var lastY = 0;
  function onScroll() {
    var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    top.classList.toggle("scrolled", y > 8); lastY = y;
    $("prog").style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
    fill();
    var bk = $("book").getBoundingClientRect(), pillOn = current === "home" && y > 760 && bk.top > window.innerHeight - 60;
    $("pill").classList.toggle("show", pillOn);
    waBtn.classList.toggle("show", y > 320 && !pillOn && !PO[current] && !CPS[current] && current !== "sample-report" && bk.top > window.innerHeight - 60);
    if (pinOn && current === "home") {
      var sec = $("s-services"), r = sec.getBoundingClientRect(), total = r.height - window.innerHeight;
      if (total > 0 && r.top <= 0 && r.bottom >= window.innerHeight) {
        var q = Math.min(.9999, Math.max(0, -r.top / total)) * 4, idx = Math.floor(q), tabs = sec.querySelectorAll(".stage");
        if (tabs[idx].getAttribute("aria-selected") !== "true") showStage(idx);
        for (var k = 0; k < 4; k++) tabs[k].style.setProperty("--p", k < idx ? 1 : k === idx ? (q - idx).toFixed(3) : 0);
      }
    }
  }
  var pinOn = false;
  function pinSetup() {
    var ok = !reduce && window.innerWidth >= 960 && window.innerHeight >= 760;
    if (ok !== pinOn) { pinOn = ok; $("s-services").classList.toggle("pinned", ok); if (current === "home") { var cs = document.querySelector("#stages .stage[aria-selected=true]"); if (cs) showStage(+cs.id.slice(2)); } }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  var rv = null;
  if (window.IntersectionObserver && !reduce) rv = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); rv.unobserve(en.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
  function arm(root) {
    if (!rv || !root || root._armed) return; root._armed = true;
    var els = root.querySelectorAll("section .head, .rows li, .who, .panel, .cases, .ap-panel, .plist li, .pcards li, .feat, .refer, .acc li, .incl li, .rel a, .sx, .gal, .season, .two-pt, .seq li, .nextp, .steps li, .fits, .pks, .cmp-wrap, .track, .ins, .build, .story, .case-block, .bigstats, .resv, .cs-sec, .flow li, .oc-in, .oc-out, .oc-explain");
    for (var q = 0; q < els.length; q++) { if (els[q].getBoundingClientRect().top > window.innerHeight) { els[q].classList.add("rv"); rv.observe(els[q]); } }
  }
  var VIEWS = ["home", "services", "packages", "case-studies", "about", "contact", "blog", "blog-category", "ota-calculator", "sample-report", "author"], current = "";
  function doRoute() {
    var h = PAGE.key || PAGE.view || "home", view = SV[h] ? "service" : PO[h] ? "post" : CPS[h] ? "case" : h;
    if (view === h && VIEWS.indexOf(h) < 0) { h = "home"; view = "home"; }
    if (h === current) return; current = h; document.documentElement.setAttribute("data-view", view);
    var navFor = view === "service" ? "services" : (view === "post" || view === "blog-category") ? "blog" : view === "case" ? "case-studies" : view === "author" ? "about" : h;
    if (view === "service") renderService(h); if (view === "post") renderPost(h); if (view === "blog") renderBlog(); if (view === "case") renderCase(h); if (view === "ota-calculator") ocSync();
    var vs = document.querySelectorAll(".view"), links = top.querySelectorAll("nav a"), k;
    for (k = 0; k < vs.length; k++) vs[k].hidden = vs[k].dataset.view !== view;
    var bk = $("book"); bk.hidden = view === "contact"; bk.classList.toggle("compact", view !== "home"); bk.classList.remove("open");
    var rsv = document.querySelector(".resv"); if (view === "contact") $("contactSlot").appendChild(rsv); else if (rsv.parentNode !== RESV_HOME) RESV_HOME.appendChild(rsv);
    var ml = document.querySelectorAll(".menu-list a"); for (k = 0; k < ml.length; k++) ml[k].setAttribute("aria-current", ml[k].getAttribute("href") === pathFor(navFor) ? "true" : "false");
    var NX = { home: ["services", "Services"], services: ["packages", "Packages"], packages: ["case-studies", "Case Studies"], "case-studies": ["about", "About"], about: ["blog", "Blog"], blog: ["contact", "Contact"], "blog-category": ["blog", "All articles"], author: ["blog", "All articles"], contact: ["home", "Home"], "sample-report": ["contact", "Contact"] }, nx, nk = "Next page";
    if (view === "service") { var si = DATA.services.indexOf(SV[h]), sn = DATA.services[(si + 1) % DATA.services.length]; nx = [sn.slug, sn.name]; nk = "Next service"; }
    else if (view === "post") { nx = ["blog", "All articles"]; nk = "Keep reading"; }
    else if (view === "case") { var ci = CP.indexOf(CPS[h]), cn = CP[(ci + 1) % CP.length]; nx = [cn.slug, cn.place]; nk = "Next case study"; }
    else if (view === "ota-calculator") { nx = ["contact", "Contact"]; }
    else nx = NX[view] || NX.home;
    $("nextp").setAttribute("href", pathFor(nx[0])); $("nextT").textContent = nx[1]; $("nextK").textContent = nk;
    if (view === "services") { var cA = document.querySelector("#apStages .stage[aria-selected=true]"); if (cA) setTimeout(function () { showStep(+cA.id.slice(2)); }, 30); }
    if (view === "case-studies") { gal.scrollLeft = 0; galSync(); }
    for (k = 0; k < links.length; k++) links[k].setAttribute("aria-current", links[k].getAttribute("href") === pathFor(navFor) ? "true" : "false");
    window.scrollTo({ top: 0, behavior: "instant" });
    if (h === "home") { resize(); draw(performance.now() / 1000); start(); var cs = document.querySelector("#stages .stage[aria-selected=true]"); if (cs) showStage(+cs.id.slice(2)); var ca = document.querySelector("#apStages .stage[aria-selected=true]"); if (ca) showStep(+ca.id.slice(2)); }
    if (h === "packages") syncFit();
    arm(document.querySelector(".view[data-view='" + view + "']")); arm($("book"));
    pinSetup(); onScroll();
  }
  /* page change: a black curtain rises, the view swaps underneath, the curtain leaves */
  var woke = false, ct1, ct2;
  function play() {
    var v = document.querySelector(".view:not([hidden])"); if (!v || reduce) return;
    v.classList.remove("play"); void v.offsetWidth; v.classList.add("play");
    if (v.dataset.view === "home" && !woke) {
      woke = true;
      for (var k = 0; k < MAXW; k++) { win[k].lit = 0; win[k].gold = 0; win[k].wait = 34 + Math.round(win[k].rOcc * 84); }
      start();
      setTimeout(function () { settle(true); draw(performance.now() / 1000); }, 3400);
    }
  }
  function route() {
    var h = PAGE.key || PAGE.view || "home";
    if (!(SV[h] || PO[h] || CPS[h] || VIEWS.indexOf(h) >= 0)) h = "home";
    if (h === current) return;
    if (reduce) { doRoute(); return; }
    doRoute(); play();
  }
  window.addEventListener("hashchange", function () { var k = (location.hash || "").slice(1); if (ROUTES[k]) location.replace(ROUTES[k]); });

  /* steppers move on by themselves until someone clicks one; panels fade as they change */
  function kick(el) { if (reduce) return; el.style.animation = "none"; void el.offsetWidth; el.style.animation = "swap .55s cubic-bezier(.16,.84,.24,1)"; }
  var ss0 = showStage, sp0 = showStep, sc0 = showCase;
  showStage = function (j) { ss0(j); kick($("panel")); };
  showStep = function (j) { sp0(j); kick($("apPanel")); };
  showCase = function (j) { sc0(j); kick($("casePanel")); };
  setInterval(function () {
    if ((current !== "home" && current !== "services") || document.hidden || reduce) return;
    var seen = function (el) { var r = el.getBoundingClientRect(); return r.top < window.innerHeight * .8 && r.bottom > window.innerHeight * .2; };
    if (auto.j && !pinOn && seen($("panel"))) showStage((+Q("#stages .stage[aria-selected=true]").id.slice(2) + 1) % 4);
    if (auto.a && seen($("apPanel"))) showStep((+Q("#apStages .stage[aria-selected=true]").id.slice(2) + 1) % 4);
  }, 5000);

  /* ---------- calculator labels scrub, and light follows the pointer ---------- */
  var STEP = { rooms: 1, rate: 10, occ: 1, ota: 1, comm: 1 };
  [].forEach.call(document.querySelectorAll(".bar .field label"), function (lab) {
    var inp = $(lab.htmlFor), x0 = 0, v0 = 0, on = false, moved = false;
    lab.title = "Drag left or right to change";
    lab.addEventListener("pointerdown", function (e) { on = true; moved = false; x0 = e.clientX; v0 = parseFloat(inp.value) || 0; try { lab.setPointerCapture(e.pointerId); } catch (err) {} });
    lab.addEventListener("pointermove", function (e) {
      if (!on) return; var d = Math.round((e.clientX - x0) / 7); if (!d && !moved) return; moved = true;
      inp.value = Math.min(+inp.max, Math.max(+inp.min, v0 + d * STEP[inp.id])); update(false);
    });
    var end = function () { on = false; };
    lab.addEventListener("pointerup", end); lab.addEventListener("pointercancel", end);
    lab.addEventListener("click", function (e) { if (moved) e.preventDefault(); });
  });
  scene.addEventListener("pointermove", function (e) { var r = scene.getBoundingClientRect(); scene.style.setProperty("--mx", (e.clientX - r.left) + "px"); scene.style.setProperty("--my", (e.clientY - r.top) + "px"); });
  scene.addEventListener("pointerleave", function () { scene.style.removeProperty("--mx"); scene.style.removeProperty("--my"); });

  /* ---------- hero: commission since midnight, at the visitor's own figures ---------- */
  var money2 = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  function tick() {
    if (current !== "home" || document.hidden) return;
    var d = new Date(), secs = d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds() + d.getMilliseconds() / 1000;
    $("liveFig").textContent = "$" + money2.format((state.commission || 0) / 365 * secs / 86400);
  }
  

  /* ---------- menu ---------- */
  var RESV_HOME = document.querySelector(".resv-grid");
  var menu = $("menu"), mBtn = $("menuBtn"), mT;
  function openMenu() { clearTimeout(mT); menu.hidden = false; void menu.offsetWidth; menu.classList.add("open"); mBtn.setAttribute("aria-expanded", "true"); document.documentElement.style.overflow = "hidden"; var f = menu.querySelector(".menu-list a"); if (f) f.focus({ preventScroll: true }); }
  function closeMenu(back) { menu.classList.remove("open"); mBtn.setAttribute("aria-expanded", "false"); document.documentElement.style.overflow = ""; mT = setTimeout(function () { menu.hidden = true; }, reduce ? 0 : 560); if (back) mBtn.focus(); }
  mBtn.addEventListener("click", openMenu);
  $("menuClose").addEventListener("click", function () { closeMenu(true); });
  menu.addEventListener("click", function (e) { if (e.target.closest(".menu-list a, [data-scroll]")) closeMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) closeMenu(true); });


  /* ---------- sample monthly report ---------- */
  var RP = {"avg": 676, "comm": 0.18, "trend": [["Jun", 96, 21], ["Jul", 104, 27], ["Aug", 110, 34], ["Sep", 118, 41], ["Oct", 124, 48], ["Nov", 130, 57]], "ch": ["Google Ads", "Meta Ads", "Organic search", "Email to past guests", "Returning and direct", "Google Business Profile"], "m": {"Sep": {"name": "September 2026", "prev": "Aug", "book": [14, 7, 8, 4, 6, 2], "spend": [1400, 900, 0, 0, 0, 0], "act": [["Booking engine visits", 468], ["WhatsApp chats", 52], ["Phone calls", 39], ["Enquiry forms", 17], ["Email clicks", 14]], "brand": 84, "worked": ["Branded search now wins 84% of searches for the lodge's name, up from 71% in August, so fewer guests who already know the lodge end up on an OTA listing.", "Google Ads bookings cost $100 each in ad spend, against $122 in commission on the same booking through an OTA."], "change": ["The booking engine loses 41% of mobile visitors on the dates page. We are moving the calendar above the room photos.", "Meta prospecting is reaching too many people outside the lodge's two main source markets. We are narrowing it."], "next": ["Launch the spring offer to past guests on 6 October", "Narrow Meta audiences to the two main source markets", "Move the booking calendar higher on mobile"]}, "Oct": {"name": "October 2026", "prev": "Sep", "book": [16, 9, 9, 5, 6, 3], "spend": [1500, 1000, 0, 0, 0, 0], "act": [["Booking engine visits", 541], ["WhatsApp chats", 63], ["Phone calls", 44], ["Enquiry forms", 20], ["Email clicks", 17]], "brand": 89, "worked": ["Moving the calendar higher on mobile cut drop-off on the dates page from 41% to 29%.", "The spring offer email to 1,840 past guests produced 5 bookings and $3,380 in revenue, with no ad spend."], "change": ["Meta cost per booking is still above Google. We are replacing the photo ads with short vertical video from the October shoot.", "WhatsApp chats are up, but replies take over three hours at weekends. We are setting up saved replies for the front desk."], "next": ["Three new vertical videos into Meta by 10 November", "Saved WhatsApp replies for weekend enquiries", "Plan the December past-guest email"]}, "Nov": {"name": "November 2026", "prev": "Oct", "book": [18, 12, 10, 7, 7, 3], "spend": [1500, 1100, 0, 0, 0, 0], "act": [["Booking engine visits", 612], ["WhatsApp chats", 71], ["Phone calls", 48], ["Enquiry forms", 23], ["Email clicks", 19]], "brand": 92, "worked": ["The new vertical video ads brought Meta's cost per booking down from $111 to $92.", "The email offering December stays to past guests produced 7 bookings, the best result from email so far.", "Direct bookings reached 44% of all bookings, up from 22% in June."], "change": ["38% of visitors still leave at the payment step. We are adding a WhatsApp link there so they can ask a question instead.", "Google is now the cheapest paid channel at $83 a booking. We are moving $200 a month from Meta prospecting into Google search for January dates."], "next": ["January low-season campaign live by 5 January", "WhatsApp link on the booking engine's payment step", "Check February availability so direct dates are never sold out before OTA dates"]}}, "aug": {"direct": 34, "roas": 5.8}}, rpMonth = "Nov", rpSort = [1, -1];
  function money(n) { return "$" + Math.round(n).toLocaleString("en-US"); }
  function rpRows(m) {
    return RP.ch.map(function (c, j) { var b = m.book[j], rev = b * RP.avg, sp = m.spend[j]; return { c: c, b: b, rev: rev, sp: sp, cpb: sp ? sp / b : null, roas: sp ? rev / sp : null }; });
  }
  function rpStats(k) {
    var m = RP.m[k], rows = rpRows(m), d = rows.reduce(function (t, r) { return t + r.b; }, 0), sp = m.spend.reduce(function (t, x) { return t + x; }, 0);
    var paid = rows.filter(function (r) { return r.sp; }).reduce(function (t, r) { return t + r.rev; }, 0);
    return { direct: d, rev: d * RP.avg, saved: d * RP.avg * RP.comm, roas: paid / sp, rows: rows };
  }
  function rpPrev(k) { var p = RP.m[k].prev; if (RP.m[p]) return rpStats(p); var a = RP.aug; return { direct: a.direct, rev: a.direct * RP.avg, saved: a.direct * RP.avg * RP.comm, roas: a.roas }; }
  function pct(a, b) { var v = Math.round((a - b) / b * 100); return (v >= 0 ? "+" : "") + v + "%"; }
  function rpChart() {
    var W = 560, H = 230, L = 34, B = 26, T = 22, n = RP.trend.length, slot = (W - L) / n, bw = Math.min(24, slot * .42), max = 50;
    var y = function (v) { return T + (H - T - B) * (1 - v / max); }, g = "";
    [0, 10, 20, 30, 40, 50].forEach(function (v) { g += "<line x1='" + L + "' x2='" + W + "' y1='" + y(v) + "' y2='" + y(v) + "'/><text x='" + (L - 8) + "' y='" + (y(v) + 4) + "' text-anchor='end'>" + v + "%</text>"; });
    var bars = RP.trend.map(function (t, j) {
      var share = t[2] / t[1] * 100, x = L + slot * j + (slot - bw) / 2, top = y(share), h = y(0) - top, on = t[0] === rpMonth, r = 4;
      var path = "M" + x + "," + y(0) + "V" + (top + r) + "Q" + x + "," + top + " " + (x + r) + "," + top + "H" + (x + bw - r) + "Q" + (x + bw) + "," + top + " " + (x + bw) + "," + (top + r) + "V" + y(0) + "Z";
      return "<rect class='hit' data-j='" + j + "' x='" + (L + slot * j) + "' y='" + T + "' width='" + slot + "' height='" + (H - T) + "'/><path class='col" + (on ? " on" : "") + "' d='" + path + "'/>" +
        (on || j === n - 1 ? "<text class='v' x='" + (x + bw / 2) + "' y='" + (top - 8) + "' text-anchor='middle'>" + Math.round(share) + "%</text>" : "") +
        "<text class='mo" + (on ? " on" : "") + "' x='" + (x + bw / 2) + "' y='" + (H - 6) + "' text-anchor='middle'>" + t[0] + "</text>";
    }).join("");
    $("rpChart").innerHTML = "<svg viewBox='0 0 " + W + " " + H + "' role='img' aria-label='Direct share of bookings rose from 22% in June to 44% in November'><g class='grid'>" + g + "</g>" + bars + "</svg><div class='rp-tip' id='rpTip'></div>";
    $("rpTrendT").innerHTML = "<thead><tr><th scope='col'>Month</th><th scope='col'>All bookings</th><th scope='col'>Direct</th><th scope='col'>Direct share</th></tr></thead><tbody>" + RP.trend.map(function (t) { return "<tr><td>" + t[0] + "</td><td>" + t[1] + "</td><td>" + t[2] + "</td><td>" + Math.round(t[2] / t[1] * 100) + "%</td></tr>"; }).join("") + "</tbody>";
  }
  $("rpChart").addEventListener("pointermove", function (e) {
    var h = e.target.closest(".hit"), tip = $("rpTip"), cols = this.querySelectorAll(".col");
    for (var k = 0; k < cols.length; k++) cols[k].classList.remove("hov");
    if (!h) { tip.classList.remove("show"); return; }
    var j = +h.dataset.j, t = RP.trend[j], svg = this.querySelector("svg"), sc = svg.getBoundingClientRect().width / 560, col = cols[j], bb = col.getBBox();
    col.classList.add("hov");
    tip.innerHTML = "<b>" + t[0] + " 2026</b><br>" + t[2] + " of " + t[1] + " bookings direct (" + Math.round(t[2] / t[1] * 100) + "%)";
    tip.style.left = ((bb.x + bb.width / 2) * sc) + "px"; tip.style.top = (bb.y * sc) + "px"; tip.classList.add("show");
  });
  $("rpChart").addEventListener("pointerleave", function () { var t = $("rpTip"); if (t) t.classList.remove("show"); var cols = this.querySelectorAll(".col"); for (var k = 0; k < cols.length; k++) cols[k].classList.remove("hov"); });
  $("rpChart").addEventListener("click", function (e) { var h = e.target.closest(".hit"); if (!h) return; var t = RP.trend[+h.dataset.j][0]; if (RP.m[t]) rpSet(t); });
  var RP_COLS = [["Channel", "c"], ["Bookings", "b"], ["Revenue", "rev"], ["Ad spend", "sp"], ["Cost per booking", "cpb"], ["Return on ad spend", "roas"]];
  function rpTable(st) {
    var rows = st.rows.slice(), key = RP_COLS[rpSort[0]][1], dir = rpSort[1];
    rows.sort(function (a, b) { var x = a[key], z = b[key]; if (key === "c") return dir * x.localeCompare(z); if (x === null) return 1; if (z === null) return -1; return dir * (x - z); });
    var mx = Math.max.apply(null, st.rows.map(function (r) { return r.rev; }));
    var sp = st.rows.reduce(function (t, r) { return t + r.sp; }, 0);
    $("rpCh").innerHTML = "<thead><tr>" + RP_COLS.map(function (c, j) { return "<th scope='col'" + (j === rpSort[0] ? " aria-sort='" + (dir > 0 ? "ascending" : "descending") + "'" : "") + "><button type='button' data-j='" + j + "'>" + c[0] + "</button></th>"; }).join("") + "</tr></thead><tbody>" +
      rows.map(function (r) { return "<tr><td>" + r.c + "</td><td>" + r.b + "</td><td><span class='cb'><i style='width:" + Math.max(3, r.rev / mx * 64).toFixed(1) + "px'></i>" + money(r.rev) + "</span></td>" + (r.sp ? "<td>" + money(r.sp) + "</td><td>" + money(r.cpb) + "</td><td>" + r.roas.toFixed(1) + "x</td>" : "<td class='na'>None</td><td class='na'>None</td><td class='na'>Not paid</td>") + "</tr>"; }).join("") +
      "</tbody><tfoot><tr><td>All direct</td><td>" + st.direct + "</td><td>" + money(st.rev) + "</td><td>" + money(sp) + "</td><td>" + money(sp / st.rows.filter(function (r) { return r.sp; }).reduce(function (t, r) { return t + r.b; }, 0)) + "</td><td>" + st.roas.toFixed(1) + "x</td></tr></tfoot>";
  }
  $("rpCh").addEventListener("click", function (e) { var b = e.target.closest("th button"); if (!b) return; var j = +b.dataset.j; rpSort = rpSort[0] === j ? [j, -rpSort[1]] : [j, j === 0 || j === 4 ? 1 : -1]; rpTable(rpStats(rpMonth)); var nb = $("rpCh").querySelector("th button[data-j='" + j + "']"); if (nb) nb.focus(); });
  function rpRender(anim) {
    var m = RP.m[rpMonth], st = rpStats(rpMonth), pv = rpPrev(rpMonth), pn = RP.m[m.prev] ? RP.m[m.prev].name.split(" ")[0] : "August";
    $("rpTitle").textContent = m.name;
    var shareOf = function (k) { var t = RP.trend.filter(function (x) { return x[0] === k; })[0]; return Math.round(t[2] / t[1] * 100); };
    var sh = shareOf(rpMonth), psh = shareOf(m.prev), dp = sh - psh;
    var K = [["Direct bookings", String(st.direct), pct(st.direct, pv.direct)], ["Direct share", sh + "%", (dp >= 0 ? "+" : "") + dp + " points"], ["Commission saved", money(st.saved), pct(st.saved, pv.saved)], ["Return on ad spend", st.roas.toFixed(1) + "x", pct(st.roas, pv.roas)]];
    $("rpKpis").innerHTML = K.map(function (k) { return "<li><span class='l'>" + k[0] + "</span><b>" + k[1] + "</b><span class='d'>" + k[2] + " <span>vs " + pn + "</span></span></li>"; }).join("");
    var amx = m.act[0][1];
    $("rpActCap").textContent = "Tracked in " + m.name.split(" ")[0] + ". Branded search: the lodge appears first for " + m.brand + "% of searches for its own name.";
    $("rpActs").innerHTML = m.act.map(function (a) { return "<li>" + a[0] + "<b>" + a[1].toLocaleString("en-US") + "</b><span class='tr'><i style='--w:" + (a[1] / amx * 100).toFixed(1) + "%'></i></span></li>"; }).join("");
    rpTable(st);
    $("rpWorked").innerHTML = m.worked.map(function (t) { return "<li>" + t + "</li>"; }).join("");
    $("rpChange").innerHTML = m.change.map(function (t) { return "<li>" + t + "</li>"; }).join("");
    $("rpNext").innerHTML = m.next.map(function (t) { return "<li>" + t + "</li>"; }).join("");
    rpChart();
    var bs = $("rpMonths").querySelectorAll("button"); for (var k = 0; k < bs.length; k++) bs[k].setAttribute("aria-pressed", bs[k].dataset.m === rpMonth ? "true" : "false");
    var r = $("rp"); r.classList.remove("swap"); if (anim) { void r.offsetWidth; r.classList.add("swap"); }
  }
  function rpSet(k) { rpMonth = k; rpRender(true); }
  $("rpMonths").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) rpSet(b.dataset.m); });
  rpRender(false);
  /* ---------- site search ---------- */
  var srch = $("srch"), sQ = $("srchQ"), sList = $("srchList"), sIdx = null, sSel = 0, sItems = [], sReturn = null;
  function plain(h) { var d = document.createElement("div"); d.innerHTML = h; return (d.textContent || "").replace(/\s+/g, " "); }
  function buildIndex() {
    var out = [];
    Array.prototype.forEach.call(document.querySelectorAll("#menu .menu-list a"), function (a) { out.push({ g: "Pages", t: a.textContent, d: a.dataset.d, h: a.getAttribute("href"), m: "Page", body: "" }); });
    DATA.services.forEach(function (x) { out.push({ g: "Services", t: x.name, d: x.hero + " " + x.sub, h: "#" + x.slug, m: availOf(x.slug)[1] ? availOf(x.slug)[0] : "Service", body: (x.problem || "") + " " + (x.approach || []).join(" ") + " " + (x.included || []).join(" ") + " " + (x.faq || []).map(function (f) { return f.join(" "); }).join(" ") }); });
    CP.forEach(function (c) { out.push({ g: "Case studies", t: c.title, d: c.place + ", " + c.region + ". " + c.tldr, h: "#" + c.slug, m: c.place, body: c.problem + " " + c.execution + " " + c.results }); });
    DATA.posts.forEach(function (x) { var a = ARTS[x.slug]; out.push({ g: "Articles", t: plain(x.title), d: plain(x.excerpt), h: "#" + x.slug, m: rtOf(x.slug) + " min read", body: a ? plain(a.b) : "" }); });
    var nz = function (t) { return " " + t.toLowerCase().replace(/[^a-z0-9%]/g, " "); };
    out.forEach(function (o) { o.lt = nz(o.t); o.ld = nz(o.d); o.lb = nz(o.body); });
    return out;
  }
  function escH(t) { return t.replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function hl(text, words) {
    var out = escH(text);
    words.forEach(function (w) { if (w.length < 2) return; out = out.replace(new RegExp("\\b(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"), "<mark>$1</mark>"); });
    return out;
  }
  function snippet(o, words) {
    var w = " " + words[0], i = o.ld.indexOf(w);
    if (i >= 0 || !o.body) return o.d;
    i = o.lb.indexOf(w); if (i < 0) return o.d;
    var st = Math.max(0, o.body.lastIndexOf(". ", i) + 2), sn = o.body.slice(st, st + 200);
    if (i - st > 140) { var cut = o.body.indexOf(" ", i - 60) + 1; sn = "…" + o.body.slice(cut, cut + 200); }
    return sn.trim() + (sn.length >= 200 ? "…" : "");
  }
  var SUGGEST = ["#ota-calculator", "#post-how-to-reduce-ota-commissions-the-real-maths-behind-15-to", "#google-ads", "#case-boutique-safari-lodge", "#packages"];
  function runSearch() {
    if (!sIdx) sIdx = buildIndex();
    var q = sQ.value.trim().toLowerCase().replace(/[^a-z0-9%]/g, " "), words = q.split(/\s+/).filter(Boolean), res;
    if (!words.length) {
      res = SUGGEST.map(function (h) { return sIdx.filter(function (o) { return o.h === h; })[0]; }).filter(Boolean).map(function (o) { return { o: o, s: 0, g: "Suggested" }; });
    } else {
      res = [];
      sIdx.forEach(function (o) {
        var sc = 0, ok = words.every(function (w) {
          var sw = " " + w, t = o.lt.indexOf(sw), d = o.ld.indexOf(sw), b = o.lb.indexOf(sw);
          if (t < 0 && d < 0 && b < 0) return false;
          sc += (t >= 0 ? (o.lt.indexOf(sw + " ") >= 0 ? 12 : 9) : 0) + (d >= 0 ? 4 : 0) + (b >= 0 ? 1 + Math.min(3, o.lb.split(sw).length - 1) * .5 : 0);
          return true;
        });
        if (ok) res.push({ o: o, s: sc + (o.g === "Pages" ? 2 : o.g === "Services" ? 1.5 : 0), g: o.g });
      });
      var order = ["Pages", "Services", "Case studies", "Articles"];
      res.sort(function (a, b) { return order.indexOf(a.g) - order.indexOf(b.g) || b.s - a.s; });
      var cnt = {}; res = res.filter(function (r) { cnt[r.g] = (cnt[r.g] || 0) + 1; return cnt[r.g] <= (r.g === "Articles" ? 8 : 5); });
    }
    sItems = res; sSel = 0;
    var html = "", last = "";
    res.forEach(function (r, j) {
      if (r.g !== last) { html += "<li class='grp' role='presentation'>" + r.g + "</li>"; last = r.g; }
      html += "<li role='option' id='sr" + j + "' aria-selected='" + (j === 0) + "'><a href='" + r.o.h + "' tabindex='-1'><span class='t'>" + hl(r.o.t, words) + "</span><span class='m'>" + escH(r.o.m || "") + "</span><span class='d'>" + hl(words.length ? snippet(r.o, words) : r.o.d, words) + "</span></a></li>";
    });
    if (!res.length) html = "<li class='none'>Nothing matches <b>" + escH(sQ.value.trim()) + "</b>. Try a shorter word, such as <b>OTA</b>, <b>Google</b> or <b>season</b>.</li>";
    sList.innerHTML = html;
    sQ.setAttribute("aria-activedescendant", res.length ? "sr0" : "");
    $("srchN").textContent = words.length ? res.length + (res.length === 1 ? " result" : " results") : "";
  }
  function sMove(d) {
    if (!sItems.length) return;
    var cur = $("sr" + sSel); if (cur) cur.setAttribute("aria-selected", "false");
    sSel = (sSel + d + sItems.length) % sItems.length;
    var nx = $("sr" + sSel); nx.setAttribute("aria-selected", "true"); sQ.setAttribute("aria-activedescendant", "sr" + sSel);
    var box = $("srchRes"), r = nx.getBoundingClientRect(), br = box.getBoundingClientRect();
    if (r.bottom > br.bottom) box.scrollTop += r.bottom - br.bottom + 8; else if (r.top < br.top) box.scrollTop -= br.top - r.top + (sSel === 0 ? 40 : 8);
  }
  function openSearch() {
    if (!menu.hidden) closeMenu(false);
    sReturn = document.activeElement; srch.hidden = false; void srch.offsetWidth; srch.classList.add("open");
    document.documentElement.style.overflow = "hidden"; runSearch(); sQ.focus(); sQ.select();
    if (!ARTS._loaded) { ARTS._loaded = 1; fetch("/v2/arts.json").then(function (r) { return r.json(); }).then(function (a) { for (var k in a) ARTS[k] = a[k]; sIdx = null; if (!srch.hidden) runSearch(); }).catch(function () {}); }
  }
  function closeSearch(back) { srch.classList.remove("open"); srch.hidden = true; document.documentElement.style.overflow = ""; if (back && sReturn && sReturn.focus) sReturn.focus({ preventScroll: true }); }
  $("srchBtn").addEventListener("click", openSearch);
  $("menuSrch").addEventListener("click", openSearch);
  sQ.addEventListener("input", runSearch);
  sQ.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { e.preventDefault(); sMove(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); sMove(-1); }
    else if (e.key === "Enter") { e.preventDefault(); var r = sItems[sSel]; if (r) { closeSearch(false); location.href = pathFor(r.o.h.slice(1)); } }
  });
  srch.addEventListener("click", function (e) {
    if (e.target.closest("[data-close]")) { closeSearch(true); return; }
    if (e.target.closest("a")) closeSearch(false);
  });
  sList.addEventListener("pointermove", function (e) { var li = e.target.closest("li[role='option']"); if (!li) return; var j = +li.id.slice(2); if (j !== sSel) sMove(j - sSel); });
  document.addEventListener("keydown", function (e) {
    if (!srch.hidden) { if (e.key === "Escape") { e.preventDefault(); closeSearch(true); } else if (e.key === "Tab") { e.preventDefault(); sQ.focus(); } return; }
    var tg = e.target, typing = tg && (tg.tagName === "INPUT" || tg.tagName === "TEXTAREA" || tg.tagName === "SELECT" || tg.isContentEditable);
    if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) { e.preventDefault(); openSearch(); }
    else if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); openSearch(); }
  });
  var mD = $("menuD");
  menu.querySelector(".menu-list").addEventListener("pointerover", function (e) { var a = e.target.closest("a"); if (a) mD.textContent = a.dataset.d; });
  menu.querySelector(".menu-list").addEventListener("focusin", function (e) { var a = e.target.closest("a"); if (a) mD.textContent = a.dataset.d; });
  var TZ = ""; try { TZ = (Intl.DateTimeFormat().resolvedOptions().timeZone || "").replace(/_/g, " "); } catch (err) {}
  $("tz").textContent = TZ ? "This is a request, not a booking. Times are in your time zone (" + TZ + "), and we confirm the exact time by email." : "This is a request, not a booking. We confirm the exact time by email, in your time zone.";
  $("resvOpen").addEventListener("click", function () { $("book").classList.add("open"); var f = document.querySelector("#days button"); if (f) f.focus({ preventScroll: true }); });

  /* ---------- mock links ---------- */
  var tt;
  document.addEventListener("click", function (e) {
    var st = e.target.closest(".step");
    if (st) { var inp = $(st.dataset.for), v = (parseFloat(inp.value) || 0) + parseFloat(st.dataset.d); inp.value = Math.min(+inp.max, Math.max(+inp.min, v)); update(false); return; }
    var sc = e.target.closest("[data-scroll]");
    if (sc) { e.preventDefault(); var tgt = current === "contact" ? $("contactSlot") : $(sc.dataset.scroll); if (tgt === $("book")) $("book").classList.add("open"); tgt.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: current === "contact" ? "center" : "start" }); return; }
  });
  window.addEventListener("resize", function () { pinSetup(); resize(); draw(performance.now() / 1000); if (current === "home") { var cur = document.querySelector("#stages .stage[aria-selected=true]"); if (cur) showStage(+cur.id.slice(2)); var ca = document.querySelector("#apStages .stage[aria-selected=true]"); if (ca) showStep(+ca.id.slice(2)); } });
  resize(); update(true); route(); refreshAgenda();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { resize(); draw(0); });
})();
