import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CaseVideo } from "@/components/case-study/CaseVideo";
import { ChapterNav } from "@/components/case-study/ChapterNav";
import { MediaLightbox } from "@/components/case-study/MediaLightbox";
import { MoreWork } from "@/components/case-study/StudyClose";
import { WorkflowComparison } from "./WorkflowComparison";
import "../continuity/study.css";
import "./vault.css";

export const metadata: Metadata = {
  title: "Vault — Designing document approvals at Bridge",
  description: "How I designed one-time and recurring approvals at Bridge, from the first document in Vault to a signature on a phone.",
  alternates: { canonical: "/work/vault" },
};

const chapters = [
  ["overview", "Overview"],
  ["bridge", "At Bridge"],
  ["documents", "The invoice"],
  ["workflows", "Workflows"],
  ["signing", "Signing"],
  ["review", "Design review"],
  ["reflection", "Reflection"],
] as const;

const root = "/case-studies/vault/";
const phones = [
  ["pinvoice", "Review the invoice", "The invoice number, total and date come first, before anything to sign."],
  ["pidentity", "Check the signer", "Confirm the name and role, or leave with “This is not me”."],
  ["psign", "Add a signature", "The pad turns sideways for room to sign, with Clear and Confirm beside it."],
] as const;

function Heading({ children, emphasis }: { children: string; emphasis: string }) {
  return <header className="study-heading"><h2>{children} <em>{emphasis}</em></h2></header>;
}

export default function VaultStudy() {
  return (
    <main className="case-study vault-study">
      <Link className="study-close" href="/#project-bridge" aria-label="Close case study and return to Bridge">
        <Image src="/case-studies/continuity/close.svg" width={18} height={18} alt="" />
      </Link>
      <div className="study-hero">
        <Image className="hero-logo" src={root + "logo.svg"} width={126} height={48} priority alt="Vault" />
        <Image className="vault-library" src={root + "library.webp"} width={2160} height={1350} sizes="(max-width: 700px) 100vw, 48vw" priority alt="Vault’s document library, with each file’s type, status, owner and last update" />
        <Image className="vault-invoice" src={root + "invoice.webp"} width={2160} height={1350} sizes="32vw" priority alt="A commercial invoice open in Vault, with its version and status above the preview" />
        <Image className="vault-sign" src={root + "psign.webp"} width={786} height={1704} sizes="(max-width: 700px) 36vw, 15vw" priority alt="Signing on a phone" />
      </div>
      <ChapterNav sections={chapters} />
      <div className="study-body">
        <section id="overview" tabIndex={-1}>
          <h1>Designing Vault for the people who review, approve and sign trade documents.</h1>
          <p className="study-claim">At Bridge, I designed a way for teams to send an invoice through several hands. The first version of my workflow builder asked people to select the documents they wanted to send. That worked right up until we talked about next month’s shipments.</p>
          <a className="study-try" href="https://www.bridgenetwork.trade/" target="_blank" rel="noopener noreferrer">
            Explore Bridge <span aria-hidden="true">↗</span><span className="visually-hidden"> (opens in a new tab)</span>
          </a>
          <dl className="study-facts">
            <div><dt>My role</dt><dd><b>Founding Designer</b>Bridge · Lead Product Designer at Breeze</dd></div>
            <div><dt>Scope</dt><dd>Product architecture, design system and interaction design</dd></div>
            <div><dt>Platforms</dt><dd>Desktop web and mobile signing</dd></div>
            <div className="vault-team"><dt>Team</dt><dd>Chimenem Nwoka, CEO · Samuel Ayorinde, CTO · Chidera Ani, Product Engineer and Manager · Ben, frontend · Saheed, backend</dd></div>
          </dl>
        </section>

        <section id="bridge" tabIndex={-1}>
          <Heading emphasis="One design system, five products.">Founding designer at Bridge.</Heading>
          <p className="body-copy">I was the first designer at Bridge, our trade technology company, and I still lead product design at Breeze. That meant designing and commissioning products, building the design system they share and helping the team present how a trade moves between companies.</p>
          <div className="close-reflection vault-products">
            <div><h3>Express</h3><p>Trade finance applications, from the request to the bank’s response.</p></div>
            <div><h3>Radar</h3><p>Compliance checks on the companies we onboard.</p></div>
            <div><h3>Vault</h3><p>Trade documents and the people who review, approve and sign them.</p></div>
            <div><h3>Accelerate</h3><p>Financing requests and the offers that answer them.</p></div>
            <div><h3>Brain</h3><p>Our team’s internal knowledge, so answers don’t live in one person’s head.</p></div>
          </div>
          <div className="vault-steps">
            <figure>
              <div className="vault-step">
                <Image src={root + "express-applications-screen.webp"} width={1239} height={1257} sizes="(max-width: 700px) 90vw, 440px" alt="Express: a list of trade finance applications showing applicant, beneficiary and amount, under a prompt to start from a template" />
              </div>
              <figcaption><b>Express</b>One company can be the applicant on one trade and the beneficiary on the next, so both sit in one list.</figcaption>
            </figure>
            <figure>
              <div className="vault-step">
                <Image src={root + "express-extracted-screen.webp"} width={1240} height={1258} sizes="(max-width: 700px) 90vw, 440px" alt="Express: party details extracted from an application, shown beside the source document for checking" />
              </div>
              <figcaption><b>Extracted data</b>Details pulled from a document sit beside the source, so they can be checked against it.</figcaption>
            </figure>
          </div>
          <figure className="recording">
            <div className="vault-ds">
              <MediaLightbox className="vault-step vault-ds-status" kind="image" src={root + "ds-status.webp"} label="Vault’s 16 document statuses">
                <Image src={root + "ds-status.webp"} width={955} height={990} sizes="(max-width: 700px) 90vw, 300px" alt="Sixteen status chips, from Draft, Under Review and Pending Approval to Signed, Expired, Archived and Paused, each with its own colour" />
              </MediaLightbox>
              <MediaLightbox className="vault-step vault-ds-notice" kind="image" src={root + "ds-notification.webp"} label="Vault notification row component with its states and icon set">
                <Image src={root + "ds-notification.webp"} width={2400} height={1128} sizes="(max-width: 700px) 90vw, 600px" alt="The notification row component in default, hovered, focused and pressed states, with unread, company-wide and action-required variants and the icon set above" />
              </MediaLightbox>
            </div>
            <figcaption><p><b>From the Vault component library.</b> Sixteen document statuses, and a notification row shared by the bell panel and the notification centre. Read status and whether an action is needed are separate, so a row can be read and still need a decision.</p></figcaption>
          </figure>
          <div className="study-lessons">
            <div><h3>One system across products</h3><p>A reference number, an amount, a name and a status often share one table row. I set up the type, components and patterns in Figma so the team could find them and use them the same way in every product.</p></div>
            <div><h3>Where Vault fits</h3><p>Express moves the application. Vault holds the documents behind it and records who reviewed, approved and signed each one. The rest of this study follows one of those documents.</p></div>
          </div>
        </section>

        <section id="documents" tabIndex={-1}>
          <Heading emphasis="Which copy did finance approve?">The invoice is in the inbox.</Heading>
          <p className="body-copy">Imagine an exporter sends an invoice by email. Operations corrects the freight charge and puts the new copy in a shared folder. Finance replies “approved” on the original thread. Now someone has to open both copies and work out which amount they can sign off on.</p>
          <p className="body-copy">I designed the document view around that moment. The file name, current version and status sit above the preview, and Version history is one step away in the same menu as Download and Archive. Whoever checks the amount can see which copy is in front of them.</p>
          <figure className="recording">
            <MediaLightbox className="vault-pair" kind="image" src={root + "invoice.webp"} label="A commercial invoice in Vault, version 1.0, draft, with Version history in the menu">
              <Image src={root + "library.webp"} width={2160} height={1350} sizes="(max-width: 700px) 90vw, 750px" alt="" />
              <Image src={root + "invoice.webp"} width={2160} height={1350} sizes="(max-width: 700px) 70vw, 520px" alt="A commercial invoice shows its current version and status above the preview, with Version history in the menu." />
            </MediaLightbox>
            <figcaption><p><b>From the library to one file.</b> My Vault designs in Figma. I changed the workspace and people’s names for confidentiality.</p></figcaption>
          </figure>
          <div className="close-reflection">
            <div><h3>Operations</h3><p>Choose the invoice and packing list. Decide who needs to see them, and in what order.</p></div>
            <div><h3>Finance</h3><p>Check the figures and approve the document from the same view used to read it.</p></div>
            <div><h3>Signatory</h3><p>Check the document and the name attached to the signature before signing.</p></div>
          </div>
        </section>

        <section id="workflows" tabIndex={-1}>
          <Heading emphasis="What if the files haven’t arrived?">My first screen asked for files.</Heading>
          <p className="body-copy">In March, my workflow builder had three steps. Choose the documents, assign people to each step, then review and publish. I considered adding a question at the end asking whether the workflow should repeat.</p>
          <p className="body-copy">In August, Chidera Ani and I talked through what an operations lead actually knows before a shipment arrives. They know who checks the invoice. They know who signs. They might even know which system will send the paperwork. The one thing they can’t give me yet is the file I asked for on screen one.</p>
          <CaseVideo src={root + "workflow-cursor.mp4"} poster={root + "workflow.webp"} width={1920} height={1200}
            label="Creating a one-time workflow in Vault: choosing One-time at the start, selecting three documents, routing them through an operations approver, a reviewer and a signatory, naming the workflow, checking the routing preview and publishing it"
            caption={<><b>Moving the question to the start.</b> The builder now asks how a workflow should run before it asks for anything else. Here, a one-time workflow routes three files already in Vault.</>} />
          <WorkflowComparison />
          <div className="feedback-result">
            <span>Saved templates</span>
            <div><h3>What should a template remember?</h3><p>I kept the order of the steps and left the names out. Another team could reuse the route without accidentally sending its invoices to the first team’s approver. A recurring workflow, on the other hand, needs people assigned before it can run.</p></div>
          </div>
        </section>

        <section id="signing" tabIndex={-1}>
          <Heading emphasis="What should come with it?">Signing on a phone.</Heading>
          <p className="body-copy">Drawing a signature on a phone made sense. But if I opened a link and landed on a blank signature pad, how would I know I was signing the invoice I’d just read on my laptop?</p>
          <p className="body-copy">I designed “Sign on my phone” alongside “Sign here”, with a link to copy. The desktop shows that it’s waiting. On the phone, the signer can read the invoice again and check the name and role attached to it. I wanted leaving the session to be as obvious as continuing.</p>
          <div className="vault-steps">
            <figure>
              <MediaLightbox className="vault-step" kind="image" src={root + "signphone.webp"} label="Signature dialog on desktop with Sign here selected">
                <Image src={root + "signphone.webp"} width={2160} height={1350} sizes="(max-width: 700px) 90vw, 440px" alt="Signature dialog on desktop with fields for name and position and a pad to draw on" />
              </MediaLightbox>
              <figcaption><b>Sign here</b>Name, position and a signature pad, with the legal consent written out underneath.</figcaption>
            </figure>
            <figure>
              <MediaLightbox className="vault-step" kind="image" src={root + "waiting.webp"} label="Signature dialog on desktop with Sign on my phone selected, connected and waiting">
                <Image src={root + "waiting.webp"} width={2160} height={1350} sizes="(max-width: 700px) 90vw, 440px" alt="Sign on my phone: the desktop shows Connected, a link to copy, Waiting for signature and a session timer" />
              </MediaLightbox>
              <figcaption><b>Sign on my phone</b>The desktop confirms the phone is connected, waits for the signature and shows when the session expires.</figcaption>
            </figure>
          </div>
          <div className="explore-row vault-phone-row">
            {phones.map(([name, title, caption]) => (
              <figure key={name}>
                <MediaLightbox className="explore-stage" kind="image" src={root + name + ".webp"} label={title}>
                  <span className="explore-device"><span className="explore-screen">
                    <Image src={root + name + ".webp"} width={786} height={1704} sizes="(max-width: 700px) 70vw, 300px" alt={title + ". " + caption} />
                  </span></span>
                </MediaLightbox>
                <figcaption><span>{title}</span><p>{caption}</p></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="review" tabIndex={-1}>
          <Heading emphasis="Could I get back to the folder?">I could open the invoice.</Heading>
          <p className="body-copy">Chidera Ani managed the product and its engineering, with Ben on the frontend and Saheed on the backend. Part of my work with them was writing down how each screen should behave so we could compare the build with the design. In November, I started logging issues as I worked through Vault. Two of them came down to remembering where someone started.</p>
          <figure className="vault-trail">
            <div><span>What I saw</span><p>Documents　/　Documents　/　<b>INV-2025-00123</b></p></div>
            <div><span>What I proposed</span><p>Folders　/　Torus Imports　/　<b>INV-2025-00123</b></p></div>
            <figcaption>Reconstruction of the two paths, using the commercial invoice shown earlier.</figcaption>
          </figure>
          <div className="study-lessons">
            <div><h3>Opening a document</h3><p>I opened a file from a folder and saw “Documents” twice in the breadcrumb. The file was right, but I’d lost my way back to the shipment. I asked for the path to preserve the parent folder.</p></div>
            <div><h3>Browsing templates</h3><p>When I opened the template library, I could see the create workflow dialog behind it. I’d designed a separate page for browsing. Someone looking through saved routes hadn’t decided to start one yet.</p></div>
          </div>
        </section>

        <section id="reflection" tabIndex={-1}>
          <Heading emphasis="What I’d test next.">Where the work stands.</Heading>
          <p className="body-copy">By the time I was reviewing the build, my design work covered document creation, folders and permissions, approval routes and signing across devices. The most important change was a question I moved from the end of a form to the beginning. Vault is still in development and launches in the first quarter of 2027.</p>
          <p className="body-copy">I’d give an operations lead two tasks. Send today’s invoice for approval, then set up the same review for next month’s shipments. I’d watch whether they can tell when to save a template and when to activate a recurring workflow. That’s the distinction I still want to test.</p>
          <div className="study-ending"><p>The team knew who would sign <em>before they knew the filename.</em></p></div>
          <MoreWork current="vault" />
        </section>
      </div>
    </main>
  );
}
