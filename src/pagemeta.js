// Title, description and preferred address for each app tab. Used by the app (browser title) and by
// scripts/build-pages.mjs (what search engines and link previews read), so the two can't drift apart.
const BIRTHDAY = { path: "/", title: "Your True Birthday: same weekday every year — SOL28", description: "Find your True Birthday: the day of the week it would fall on every year in SOL28, the 13-month calendar of 28-day months." }
export const PAGE_META = {
  birthday: BIRTHDAY, // the home page opens on this tab, so / is its one preferred address
  home: { path: "/today", title: "What's today's date in the 13-month calendar? — SOL28", description: "Today's date in SOL28, a calendar of 13 months of 28 days. Every date falls on the same weekday, every month and every year." },
  convert: { path: "/convert", title: "Convert any date to the 13-month calendar (IFC converter) — SOL28", description: "Free converter: turn any ordinary date into its date in the 13-month International Fixed Calendar, with weeks that start on Monday." },
  history: { path: "/history", title: "The history of the calendar, with sources — SOL28", description: "How the calendar got its uneven months, the days that went missing, and the plan for 13 equal months. Every card shows its sources." },
  shop: { path: "/shop", title: "The SOL28 shop: 13-month calendar poster and free certificate", description: "The Sol Year poster: 13 months of 28 days on one page, to download and print. Plus a free True Birthday certificate." },
  payday: { path: "/payday", title: "Payday Calendar: PIP, State Pension and Universal Credit payment dates — SOL28", description: "Enter the date a payment was due and see the next 12 months: which benefits come early, how many days each payment has to last, and the months with two. Free, no sign-up." },
  certificate: { path: "/certificate", title: "Free True Birthday certificate to print — SOL28", description: "Make a free certificate showing your True Birthday: its date and weekday in the 13-month calendar. Print it or save it as a PDF." },
  waitlist: { path: "/waitlist", title: "Join the SOL28 waitlist", description: "Be first to hear when the book and new SOL28 products launch, and get a free one-page Sol calendar." },
  privacy: { path: "/privacy", title: "Privacy — SOL28", description: "What sol28.co.uk does and doesn't collect, in plain English." },
  terms: { path: "/terms", title: "Terms of sale — SOL28", description: "Terms of sale for digital products from sol28.co.uk." },
}
