// Every piece of wording on the website that can be changed from the admin page ("Site text" tab).
// The text shown here is the starting wording. Changes made in the admin are saved in artworks.json
// and win over this list; clearing a change in the admin puts the wording back to what is below.
// Words in { } are filled in automatically, e.g. {shipsTo} becomes "Australia-wide".
(function(){
  const S = Object.assign({}, window.SITE || {});
  const L = [];
  const add = (section, k, label, def, o) => L.push(Object.assign({section: section, k: k, label: label, def: def}, o || {}));

  const A = "Top of the page";
  add(A, "pageTitle", "Browser tab title", "Carelyn Madaschi | Original paintings and prints");
  add(A, "navWork", "Menu: Work", "Work");
  add(A, "navAvail", "Menu: Available", "Available");
  add(A, "navAbout", "Menu: About", "About");
  add(A, "navCommissions", "Menu: Commissions", "Commissions");
  add(A, "artistName", "Your name (used anywhere not listed separately, e.g. search engines)", () => S.artistName || "");
  add(A, "nameMenu", "Your name in the menu bar", () => S.artistName || "", {hint: "Leave empty to use “Your name” above."});
  add(A, "nameHeading", "Your name as the big heading at the top", () => S.artistName || "", {hint: "Leave empty to use “Your name” above."});
  add(A, "theme", "Line under your name", "Quiet moments, vivid colour.");
  add(A, "tagline", "Short description", () => S.tagline || "", {multi: true});
  add(A, "bannerNote", "Sentence under the cover banner", "Children and families, seen from behind, looking out at the sea, the rain and the moon. Come and sit beside them.", {multi: true});
  add(A, "bannerLink", "Link under the cover banner", "View all work");

  const B = "What people recognise in your work";
  add(B, "sigKicker", "Small heading", "What you'll recognise in my work");
  add(B, "sig1Title", "First idea: title", "Layered texture");
  add(B, "sig1Text", "First idea: text", "Thick acrylic built up in layers, often with a palette knife, so the surface catches the light.", {multi: true});
  add(B, "sig2Title", "Second idea: title", "The colour of in-between hours");
  add(B, "sig2Text", "Second idea: text", "Saturated purples, pinks and blues warmed with gold: dusk, mist, rain and first light.", {multi: true});
  add(B, "sig3Title", "Third idea: title", "A shared viewpoint");
  add(B, "sig3Text", "Third idea: text", "Figures are often seen from behind, looking out, so you stand beside them and share the view.", {multi: true});

  const C = "The Work section";
  add(C, "workHeading", "Heading", "Work");
  add(C, "tabAll", "Tab: all paintings", "All work");
  add(C, "tabAvail", "Tab: available originals", "Available originals");
  add(C, "availIntro", "Sentence above the available originals", "{n} originals ready for a new home, in group order. Open a painting for its size and framing, or to enquire.", {multi: true, hint: "{n} becomes the number of paintings available."});
  add(C, "filterAll", "Filter button: everything", "All");
  add(C, "filterAvailable", "Filter button: available", "Available");
  add(C, "filterPrints", "Filter button: prints", "Prints");
  add(C, "searchPlaceholder", "Search box: grey hint text", "Search, e.g. rain, poppies, Sydney");
  add(C, "searchLabel", "Search box: name read out by screen readers", "Search paintings");
  add(C, "searchOne", "Search: one result", "1 painting matches \u201c{q}\u201d.", {hint: "{q} becomes what the visitor typed."});
  add(C, "searchCount", "Search: several results", "{n} paintings match \u201c{q}\u201d.", {hint: "{n} becomes the number found, {q} what the visitor typed."});
  add(C, "searchNone", "Search: nothing found", "Nothing matches \u201c{q}\u201d. Try another word, or ask about a commission.", {multi: true});
  add(C, "searchClear", "Search: clear button", "Clear search");
  add(C, "emptyFilter", "Message when no painting matches", "Nothing matches right now. Choose \"All\" or ask about a commission.", {multi: true});

  const X = "Exhibitions";
  add(X, "navExhibitions", "Menu: Exhibitions", "Exhibitions");
  add(X, "exHeading", "Heading", "Exhibitions");
  add(X, "exIntro", "Sentence under the heading", "Where to see the paintings in person, and a look back at past shows.", {multi: true});
  add(X, "exCurrentHeading", "Heading: on now", "On now");
  add(X, "exUpcomingHeading", "Heading: coming up", "Coming up");
  add(X, "exPastHeading", "Heading: past exhibitions", "Past exhibitions");
  add(X, "exBtnDetails", "Button: details", "Details");
  add(X, "exBtnCalendar", "Button: add to calendar", "Add to calendar");
  add(X, "exBtnGallery", "Button: gallery website", "Gallery website");
  add(X, "exLblWhen", "Label: when", "When");
  add(X, "exLblWhere", "Label: where", "Where");
  add(X, "exLblOpening", "Label: opening event", "Opening");
  add(X, "exLblHours", "Label: opening hours", "Hours");
  add(X, "exWorksHeading", "Heading: the paintings", "Paintings in the exhibition");
  add(X, "exPhotosHeading", "Heading: photos", "Photos");
  add(X, "exVideosHeading", "Heading: videos", "Video");
  add(X, "exWatch", "Link: watch a video elsewhere", "Watch the video");
  add(X, "lblExhibition", "Label on a painting: exhibition", "Exhibition");
  add(X, "lblOnShow", "On a painting: original is in a show", "On exhibition until {date}");
  add(X, "cardOnShow", "On the cards: original is in a show", "On exhibition");
  add(X, "exHoldQuiet", "Note on an original that is held back from online sale", "To buy this original, please email me and I'll arrange it.", {multi: true});
  add(X, "exHoldNote", "Note on a painting that is in a show", "This painting is hanging in {title} at {venue}, so the original can't be bought online until the show ends. Email to enquire. Prints are still available.", {multi: true});

  const RM = "See it on a wall";
  add(RM, "btnRoom", "Button on a painting's photo", "See it on a wall");
  add(RM, "room_lounge", "Room name: living room photo", "Living room");
  add(RM, "room_sofa", "Room name: lounge photo", "Lounge");
  add(RM, "room_sideboard", "Room name: reading corner photo", "Reading corner");
  add(RM, "room_plants", "Room name: open wall photo", "Open wall");
  add(RM, "room_yellow", "Room name: dining room photo", "Dining room");
  add(RM, "room_nook", "Room name: dining nook photo", "Dining nook");
  add(RM, "room_bedroom", "Room name: bedroom photo", "Bedroom");
  add(RM, "roomOwn", "Room name: the visitor's own wall", "Your wall");
  add(RM, "roomScale", "Line under the title. {size} is the painting's size", "Shown to scale. This painting is {size}.");
  add(RM, "roomOwnPick", "Button: choose a photo", "Choose a photo of your wall");
  add(RM, "roomOwnHint", "Your wall: explanation", "Take a photo of your wall from straight on. It stays on your device and is never uploaded.", {multi: true});
  add(RM, "roomOwnWidth", "Your wall: size slider label", "About how wide is the wall in your photo?");
  add(RM, "roomOwnDrag", "Your wall: how to move the painting", "Drag the painting to move it.");
  add(RM, "roomOwnChange", "Your wall: change photo link", "Use a different photo");
  add(RM, "roomScaleFramed", "Line under the title when a frame is chosen", "Shown to scale. This painting is {size}, or {framed} in this frame.");
  add(RM, "roomReset", "Link: move the painting back", "Put it back");
  add(RM, "roomFrame", "Label: frame", "Frame");
  add(RM, "frameNone", "Frame: none", "None");
  add(RM, "frameWhite", "Frame: white", "White");
  add(RM, "frameNatural", "Frame: natural wood", "Natural");
  add(RM, "frameBlack", "Frame: black", "Black");
  add(RM, "roomThick", "Label: frame thickness", "Thickness");
  add(RM, "thickThin", "Thickness: thin", "Thin");
  add(RM, "thickMedium", "Thickness: medium", "Medium");
  add(RM, "thickThick", "Thickness: thick", "Thick");
  add(RM, "roomRef_lounge", "Size guide for the living room photo", "The door is about 2 m tall.");
  add(RM, "roomRef_sofa", "Size guide for the lounge photo", "The sofa is about 1.8 m wide.");
  add(RM, "roomRef_sideboard", "Size guide for the reading corner photo", "The cabinet is about 1 m wide.");
  add(RM, "roomRef_plants", "Size guide for the open wall photo", "The pots are about 38 cm across.");
  add(RM, "roomRef_yellow", "Size guide for the dining room photo", "The bench is about 1.2 m long.");
  add(RM, "roomRef_nook", "Size guide for the dining nook photo", "The table is about 80 cm wide.");
  add(RM, "roomRef_bedroom", "Size guide for the bedroom photo", "The bedside table is about 55 cm wide.");
  add(RM, "roomOwnTip", "Your wall: tip for judging width", "Tip: a standard door is about 82 cm wide and a three-seater sofa about 2.2 m.", {multi: true});

  const SH = "Shipping regions";
  add(SH, "shipTo", "Label above the region choice", "Ship to");
  add(SH, "region_AU", "Region name: Australia", "Australia");
  add(SH, "region_NZ", "Region name: New Zealand", "New Zealand");
  add(SH, "region_NA", "Region name: US and Canada", "US & Canada");
  add(SH, "region_EAS", "Region name: Europe, Africa and South America", "Europe, Africa & South America");
  add(SH, "region_ASIA", "Region name: Asia", "Asia");
  add(SH, "region_ME", "Region name: Middle East", "Middle East");
  add(SH, "region_OTHER", "Region name: anywhere else", "Somewhere else");
  add(SH, "postTo", "Under the original's price. {amount} and {region} are filled in", "+ {amount} postage to {region}");
  add(SH, "postShort", "Under each print size. {amount} is filled in", "+ {amount} postage");
  add(SH, "postAskRegion", "When a region can't buy online yet. {region} is filled in", "Buying online isn't set up for {region} yet. Email and Carelyn will arrange postage.", {multi: true});
  add(SH, "postAsk", "When the visitor picks Somewhere else", "Tell Carelyn where you are and she'll quote postage.", {multi: true});

  const G = "Group names and descriptions";
  (window.THEMES || []).forEach(t => {
    add(G, "group_" + t.id + "_label", "Group name: " + t.label, t.label);
    add(G, "group_" + t.id + "_blurb", "Description of " + t.label, t.blurb || "", {multi: true});
  });

  const D = "About";
  add(D, "aboutHeading", "Heading", "About");
  add(D, "bio", "Your story", () => (S.bio || []).join("\n\n"), {multi: true, tall: true, hint: "Leave a blank line between paragraphs."});

  const E = "Commissions and information";
  add(E, "cmHeading", "Heading", "Commissions and prints");
  add(E, "cmText", "Paragraph", "A painting of a place you love, your family, or colours to suit a particular room. Send a note with what you have in mind and the size you're after, and I'll reply with a quote and timeline. If an original has sold, a print is often available, and I'm happy to talk about custom print sizes.", {multi: true, tall: true});
  add(E, "cmButton", "Button", "Email about a commission");
  add(E, "payHeading", "Payment: heading", "Payment");
  add(E, "payText", "Payment: text", "Checkout is handled by Stripe, so you can pay by card, Apple Pay or Google Pay.", {multi: true});
  add(E, "delHeading", "Delivery: heading", "Delivery");
  add(E, "delText", "Delivery: text", "Originals and prints are carefully packed and posted {shipsTo}. Local pickup from {location} is welcome.", {multi: true, hint: "{shipsTo} and {location} are filled in from the boxes in the next section."});
  add(E, "quesHeading", "Questions: heading", "Questions");
  add(E, "quesText", "Questions: text", "Not sure about a size or how a piece will look in your room?", {multi: true});
  add(E, "quesLink", "Questions: email link", "Send me an email");

  const F = "Footer and contact details";
  add(F, "location", "Where you are", () => S.location || "");
  add(F, "shipsTo", "Where you post to", () => S.shipsTo || "", {hint: "Used in sentences such as \"posted Australia-wide\"."});
  add(F, "email", "Email address", () => S.email || "", {hint: "Every email button and link on the website uses this address."});
  add(F, "instagram", "Instagram name (without the @)", () => S.instagram || "");
  add(F, "igText", "Instagram link wording", "@{instagram}");
  add(F, "mailText", "Email link wording", "Email");
  add(F, "nameFooter", "Your name in the footer", () => S.artistName || "", {hint: "Fills in {nameFooter} in the footer line below. Leave empty to use “Your name”."});
  add(F, "footerCopy", "Footer line", "© {year} {nameFooter}. {location}.", {hint: "{year} is always the current year; {nameFooter} is your name in the footer."});

  const H = "Painting pop-up and cards";
  add(H, "lblMedium", "Label: medium", "Medium");
  add(H, "lblSize", "Label: size", "Size");
  add(H, "lblPainted", "Label: painted", "Painted");
  add(H, "lblFraming", "Label: framing", "Framing");
  add(H, "lblGroup", "Label: group", "Group");
  add(H, "lblOriginal", "Label: original", "Original");
  add(H, "lblPrint", "Label: print", "Print");
  add(H, "lblPrintsHeading", "Heading above the print sizes", "Prints");
  add(H, "notePrints", "Note beside the print sizes", "Postage is added at checkout.");
  add(H, "btnBuy", "Button: buy a print size", "Buy");
  add(H, "btnAskSize", "Button: ask about a print size (when it has no payment link yet)", "Ask");
  add(H, "lblSold", "Word for sold", "Sold");
  add(H, "lblPriceOnRequest", "Words when there is no price", "Price on request");
  add(H, "btnBuyOriginal", "Button: buy the original", "Buy the original");
  add(H, "btnAskOriginal", "Button: ask about the original", "Ask about the original");
  add(H, "btnEnquire", "Button: enquire", "Enquire about this painting");
  add(H, "btnSimilar", "Button: similar commission (sold paintings)", "Ask about a similar commission");
  add(H, "btnBuyPrint", "Button: buy a print", "Buy a print");
  add(H, "btnAskPrint", "Button: ask about prints", "Ask about prints");
  add(H, "noteStripe", "Note: secure checkout", "Secure checkout by Stripe.");
  add(H, "noteShips", "Note: shipping", "Ships {shipsTo}.");
  add(H, "noteAsk", "Note: question link", "Ask a question");
  add(H, "cardSold", "On the cards: sold original", "Original sold");
  add(H, "cardPrints", "On the cards: prints", "Prints");
  add(H, "cardAvailable", "On the cards: available", "Available");

  window.TEXTS = L;
})();
