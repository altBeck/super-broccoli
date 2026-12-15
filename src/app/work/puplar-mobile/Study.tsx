import { Chapter, PuplarStudy } from "@/components/case-study/PuplarStudy";
import { PhoneFrame, ScreenFigure, ScreenSwitcher } from "@/components/case-study/PuplarScreens";
import { asset } from "@/components/case-study/asset";

const accounts = asset("/case-studies/puplar-mobile/accounts.webp", 375, 812);
const activity = asset("/case-studies/puplar-mobile/activity.webp", 375, 812);
const card = asset("/case-studies/puplar-mobile/card.webp", 750, 1624);
const earlier = asset("/case-studies/puplar-mobile/earlier.webp", 750, 1624);
const ethereum = asset("/case-studies/puplar-mobile/ethereum.webp", 375, 949);
const fund = asset("/case-studies/puplar-mobile/fund.webp", 375, 812);
const home = asset("/case-studies/puplar-mobile/home.webp", 375, 812);
const limit = asset("/case-studies/puplar-mobile/limit.webp", 375, 812);
const more = asset("/case-studies/puplar-mobile/more.webp", 375, 812);
const naira = asset("/case-studies/puplar-mobile/naira.webp", 375, 812);

const chapters = [
  ["overview", "Overview"],
  ["home", "Home"],
  ["receive", "Receiving money"],
  ["identity", "Visual identity"],
  ["outcomes", "Outcomes"],
  ["reflection", "Reflection"],
] as const;

const homeScreens = [
  {
    src: earlier, label: "Original home.",
    description: "Bitcoin appears as a past deposit under Fund Wallet.",
    alt: "Original home with a dollar balance, Fund Wallet and a Bitcoin deposit",
  },
  {
    src: home, label: "Redesigned home.",
    description: "Bitcoin has a balance of its own in My Portfolio.",
    alt: "Puplar home with Buy, Sell, Send, Receive and individual crypto balances",
  },
  {
    src: activity, label: "History.",
    description: "A separate tab groups transactions by date.",
    alt: "Dated transaction history with naira and dollar amounts",
  },
];

const receiveScreens = [
  {
    src: accounts, label: "Accounts.",
    description: "Naira, dollars and crypto share one list.",
    alt: "Searchable account list with a check mark beside US dollars",
  },
  {
    src: naira, label: "Naira.",
    description: "Each bank detail has its own copy button.",
    alt: "Account name, account number and bank name for a naira transfer",
  },
  {
    src: ethereum, label: "Ethereum.",
    description: "The network stays visible after copying the address.",
    alt: "QR code, Ethereum network, wallet address and copy confirmation",
  },
];

const cardScreens = [
  {
    src: card, label: "Choosing a card",
    description: "The edges of the green and yellow cards peek out on either side of the turquoise one.",
    alt: "Turquoise card with overlapping curves, flanked by green and yellow cards",
  },
  {
    src: fund, label: "Funding the card",
    description: "The amount is white on deep teal. Bright green picks out the active key and Fund card button.",
    alt: "A $40 amount above a dark keypad with a green key and Fund card button",
  },
  {
    src: limit, label: "Below the minimum",
    description: "Enter $0.10 and a lighter green strip shows the $1 to $1,000 range above the keypad.",
    alt: "Funding screen showing a ten-cent entry and the allowed range",
  },
  {
    src: more, label: "More options",
    description: "A white sheet opens over the card, with a small green handle at the top.",
    alt: "Card controls with options to withdraw funds or delete the card",
  },
];

const appStore = "https://apps.apple.com/us/app/usepuplar/id6451193227";
const googlePlay = "https://play.google.com/store/apps/details?id=com.a.puplar&pcampaignid=web_share";

export default function PuplarMobile() {
  return (
    <PuplarStudy
      platform="mobile"
      title="Redesigning Puplar beyond virtual dollar cards."
      intro="Puplar started with virtual dollar cards that you funded with Bitcoin. As it grew into a wallet for sending and receiving naira, dollars and crypto, I redesigned the app around what you hold and developed its visual identity."
      chapters={chapters}
      hero={
        <>
          <PhoneFrame src={home} priority alt="Puplar portfolio" />
          <PhoneFrame src={card} priority alt="Virtual dollar card" />
          <PhoneFrame src={accounts} priority alt="Account selector" />
          <PhoneFrame src={fund} priority alt="Funding a card" />
        </>
      }
    >
      <Chapter id="home" title="From recent transactions" emphasis="to what you hold.">
        <p className="body-copy">Precious Leo, Puplar’s founder, wanted people to be able to buy, sell, send and receive crypto from day one. Precious proposed most of the features. I added ideas of my own, and we refined them together.</p>
        <p className="body-copy">I replaced the single Fund Wallet button with Buy, Sell, Send and Receive. Below those actions, I gave the portfolio the space that recent transactions used to occupy. Checking a recent deposit now takes a tap on History. Cards still have their own tab.</p>
        <div className="explore-row">
          {homeScreens.map((screen) => <ScreenFigure key={screen.src.src} screen={screen} phone />)}
        </div>
      </Chapter>

      <Chapter id="receive" title="One Receive button." emphasis="Different details to share.">
        <p className="body-copy">Someone sending you naira needs your bank details. Someone sending you ether needs a wallet address and the right network. In both cases, you tap Receive and choose an account. That choice determines what you can share.</p>
        <p className="body-copy">For some people, the point was getting paid in dollars. In February 2024, one Google Play reviewer wrote, “Finally have a dollar account. So I can run all my Ads.”</p>
        <div className="explore-row">
          {receiveScreens.map((screen) => <ScreenFigure key={screen.src.src} screen={screen} phone />)}
        </div>
      </Chapter>

      <Chapter id="identity" title="Tonye Banigo designed the logo." emphasis="Precious asked for more life.">
        <p className="body-copy">Tonye also made Puplar’s graphics, flyers and promotional material. The app’s own visual identity was mine to develop. I experimented with the palette until I landed on deep teal and bright green.</p>
        <p className="body-copy">Both colours were already there in small doses. Teal went from the Fund Wallet button to the whole top of the home screen. The green that marked money coming in now lights up the keypad and the Fund card button. On a dark screen, the card colours and that green are the brightest things you see, so your eye goes to the card and the next action first.</p>
        <p className="body-copy">The original app let people pick a card colour. I added patterns and moved the preview above the choices. Those colours carry through to the card carousel, where you can see a little of the next card before you swipe.</p>
        <ScreenSwitcher label="Explore the visual identity on the card screens" phone screens={cardScreens} />
      </Chapter>

      <Chapter id="outcomes" title="Puplar in" emphasis="the app stores.">
        <p className="body-copy">Puplar’s <a href={appStore}>iOS release notes</a> describe a wallet for buying, selling, sending and receiving crypto, along with USD account numbers for incoming wire transfers. The store figures below cover the app across releases.</p>
        <div className="study-lessons puplar-ratings">
          <div><h3>5.0 out of 5</h3><p>8 ratings on the <a href={appStore}>US App Store</a></p></div>
          <div><h3>4.5 out of 5</h3><p>80 reviews on <a href={googlePlay}>Google Play</a></p></div>
          <div><h3>1,000+</h3><p>Downloads on <a href={googlePlay}>Google Play</a></p></div>
        </div>
      </Chapter>

      <Chapter id="reflection" title="Where a few words" emphasis="would help.">
        <p className="body-copy">I made the History tab more important by moving recent transactions off the home screen. I also took its name away. Restoring the tab labels would let you find History without guessing what the receipt icon means.</p>
        <p className="body-copy">I used “Available balance” for the $256 on the card and the $3,420.23 in the wallet. “Card balance” and “USD wallet balance” would make the distinction clear just when it matters, as you decide how much to move onto the card.</p>
      </Chapter>
    </PuplarStudy>
  );
}
