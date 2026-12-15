import Image from "next/image";
import { Chapter, PuplarStudy } from "@/components/case-study/PuplarStudy";
import { ScreenFigure, ScreenSwitcher } from "@/components/case-study/PuplarScreens";
import { asset } from "@/components/case-study/asset";

const root = "/case-studies/puplar-desktop/";
const browserBar = asset(root + "nav-bar.svg", 1440, 36);
const completed = asset(root + "completed.webp", 1440, 900);
const failed = asset(root + "failed.webp", 1440, 900);
const customers = asset(root + "customers.webp", 1440, 900);
const dashboard = asset(root + "dashboard.webp", 2112, 1320);
const account = asset(root + "account.webp", 1728, 1080);
const accounts = asset(root + "accounts.webp", 1728, 1080);

const chapters = [
  ["overview", "Overview"],
  ["dashboard", "Dashboard"],
  ["payments", "Payments"],
  ["accounts", "Accounts"],
  ["customers", "Customers"],
  ["reflection", "Reflection"],
] as const;

export default function PuplarDesktop() {
  return (
    <PuplarStudy
      platform="desktop"
      title="A unified financial operations dashboard for Puplar."
      intro="I designed Puplar’s dashboard for businesses managing cross-border payments. How could a finance team see how much money moved this month and still find the one transfer a supplier was waiting for?"
      chapters={chapters}
      hero={
        <div className="puplar-browser">
          <Image className="puplar-browser-bar" src={browserBar} width={1440} height={36} priority alt="" />
          <Image src={dashboard} priority sizes="(max-width: 700px) 94vw, 74vw" alt="Puplar business dashboard with transactions, payment statuses and customer activity" />
        </div>
      }
    >
      <Chapter id="dashboard" title="Volume is up." emphasis="Which payments need attention?">
        <p className="body-copy">In this example, transaction volume is up 25.2% on last month. The chart alone can’t tell you whether a particular payment went through. Beside it, I showed how much was pending, successful or failed. Directly below, I paired each failed amount with a customer’s email address.</p>
        <ScreenFigure screen={{ src: dashboard, label: "The monthly view.", description: "The date filter sits above the payment breakdown and the list of failed payments.", alt: "Monthly dashboard with transaction bars, payment breakdown, top customers and failed payments" }} />
      </Chapter>

      <Chapter id="payments" title="Did the transfer to" emphasis="Providence Works go through?">
        <p className="body-copy">A finance manager with an invoice number can search the transaction list. I put the details in a panel over the table so they can check the recipient’s bank, copy the reference number and return to the same list. The two designs below show how the answer changes even when the amount and recipient are identical.</p>
        <ScreenSwitcher label="Compare payment records" screens={[
          { src: completed, label: "Completed", description: "The panel shows the invoice number, the fee and a receipt for the transfer.", alt: "Transaction details for invoice INV-2041, with completed status and a download receipt button" },
          { src: failed, label: "Failed", description: "The status and description change. The reference stays available for a follow-up.", alt: "Failed transfer to the same recipient with a reference number and a Download receipt button" },
        ]} />
      </Chapter>

      <Chapter id="accounts" title="Which account" emphasis="did the money come from?">
        <p className="body-copy">“Operations” tells the team what an account is for. “NGN” tells them what it holds. I put both on the card with the balance and account number. Each card has its own menu for actions like renaming the account or changing who can access it.</p>
        <ScreenSwitcher label="Explore virtual accounts" screens={[
          { src: accounts, framed: true, label: "Compare accounts", description: "Scan balances, spot the default account or open a specific account’s menu.", alt: "USD, NGN and EUR accounts with an open menu for the Delivery account" },
          { src: account, framed: true, label: "Check bank details", description: "The account panel adds the owner, bank and status, with a shortcut to copy the details.", alt: "USD virtual account details showing owner, bank, account number and active status" },
        ]} />
      </Chapter>

      <Chapter id="customers" title="Sometimes all you have" emphasis="is a customer’s name.">
        <p className="body-copy">A single payment fits in a panel. I gave each customer a full page. An operations team looking into a customer’s account can see the balance, inflow and outflow together, then switch between that customer’s virtual accounts and transaction history.</p>
        <ScreenFigure screen={{ src: customers, label: "Customer overview.", description: "Verification sits beside the name. Send payment link stays in the header.", alt: "A verified customer profile with balance, inflow, outflow, activity chart and payment link action" }} />
      </Chapter>

      <Chapter id="reflection" title="A receipt for" emphasis="a failed transfer?">
        <p className="body-copy">I used “Download receipt” even when a transfer failed. The finance manager can see “Failed” on the dashboard. A supplier who only gets the file could take the word “receipt” as proof of payment.</p>
        <p className="body-copy">“Download transfer details” would work better for a failed payment. Putting the status and reference number at the top of the file would give both people the same information to follow up on.</p>
      </Chapter>
    </PuplarStudy>
  );
}
