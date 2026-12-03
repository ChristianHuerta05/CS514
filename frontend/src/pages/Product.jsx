export default function Product() {
  return (
    <section className="account">
      <p className="kicker">CS514 Database Project</p>
      <br></br>
      <h2>Product Overview</h2>

      <div style={{ marginBottom: "2rem" }}>
        <p className="note">
          Fairseat is a concert ticketing platform that makes sure tickets end
          up with real fans. Differing from other websites where being first in
          line is the only importance to getting tickets, fans can be reassured
          when purchasing tickets that additional database rules ensure real
          fans are the first to get tickets. From limiting how many tickets can
          be purchased at once, to how tickets are held.
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>Users</h3>
        <p className="note">Who uses Fairseat:</p>
        <p className="note">
          - Fans of popular artists whose shows sell out fast
        </p>
        <p className="note">
          - Fans on a budget looking for shows not resold at steep prices
        </p>
        <p className="note">
          - Fans who can no longer attend a show and wish to resell to other
          real fans
        </p>
        <p className="note">
          - Event organizers setting up new events for fans
        </p>
        <p className="note">
          - Website administrators checking ticket rules, reviewing accounts,
          and viewing suspicious activity
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>The Challenge</h3>
        <p className="note">
          When tickets for popular events go on sale, they are mostly bought up
          within minutes by scalpers using bots that purchase tickets faster
          than any real person could, leaving real fans without tickets. Those
          tickets then get posted on resale for two to five times the face
          value.
        </p>
        <p className="note" style={{ marginTop: "0.75rem" }}>
          This makes fans lose out twice - once when losing the ticket at face
          value, and again when forced to pay a heavy markup. Many existing
          systems treat every account the same, so scalpers can repeat this
          across multiple accounts. The missing link is extra data and rules,
          which Fairseat solves with its own enhanced anti-scalping solutions.
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>Anti-Scalping Rules</h3>
        <p className="note">
          Fairseat has various methods of scalper protection, each backed by
          data stored in the database.
        </p>

        <p className="note" style={{ marginTop: "0.75rem" }}>
          <strong>Purchase Limits</strong>
        </p>
        <p className="note">
          - Each event has its own limit on how many tickets one account can
          purchase
        </p>
        <p className="note">
          - The limit counts across all separate orders, not just a single
          purchase
        </p>

        <p className="note" style={{ marginTop: "0.75rem" }}>
          <strong>Fan Verification</strong>
        </p>
        <p className="note">
          - Users verify their identity on their Account Profile
        </p>
        <p className="note">
          - Admins can mark high-demand events as verified accounts only for a
          period to ensure verified fans buy first
        </p>

        <p className="note" style={{ marginTop: "0.75rem" }}>
          <strong>Suspicious Activity Detection</strong>
        </p>
        <p className="note">
          - Accounts that hit buying limits across many events are flagged for
          review
        </p>
        <p className="note">
          - Accounts sharing the same address or payment method are flagged for
          review
        </p>
        <p className="note">
          - Admins can review flagged accounts and suspend them or cancel
          orders, releasing tickets back to other fans
        </p>

        <p className="note" style={{ marginTop: "0.75rem" }}>
          <strong>Fair Resale and Transfers</strong>
        </p>
        <p className="note">
          - Tickets can be transferred between accounts on the website, with the
          new owner recorded in the database
        </p>
        <p className="note">
          - Resold tickets cannot be listed above face value
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>Fan Instructions</h3>
        <p className="note">
          A fan can go from sign up to owning a ticket in 5 steps:
        </p>

        <p className="note" style={{ marginTop: "0.75rem" }}>
          <strong>1. Create an Account</strong>
        </p>
        <p className="note">
          Go to the Account tab and open an account by entering your name, email
          address, and password.
        </p>

        <p className="note" style={{ marginTop: "0.75rem" }}>
          <strong>2. Get Verified</strong>
        </p>
        <p className="note">
          Verify as a real fan to make high-demand tickets easier to purchase.
        </p>

        <p className="note" style={{ marginTop: "0.75rem" }}>
          <strong>3. Browse Events</strong>
        </p>
        <p className="note">
          Use the Shows tab to browse upcoming events. Filter by city or date
          range.
        </p>

        <p className="note" style={{ marginTop: "0.75rem" }}>
          <strong>4. Buy Tickets</strong>
        </p>
        <p className="note">
          Select an event, choose a quantity, and proceed to the window to
          complete payment.
        </p>

        <p className="note" style={{ marginTop: "0.75rem" }}>
          <strong>5. View Tickets</strong>
        </p>
        <p className="note">
          Go to the Stubs tab to view every ticket purchased, along with the
          event, date, and seat.
        </p>

        <p className="note" style={{ marginTop: "0.75rem" }}>
          <strong>If a Purchase is Blocked</strong>
        </p>
        <p className="note">- Lower the quantity to the allowed limit</p>
        <p className="note">- Complete verification if the event requires it</p>
        <p className="note">
          - Review your account for any pending flags on recent purchases
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>Administrator Instructions</h3>
        <p className="note">
          Admins manage events and review flagged accounts from an Admin
          Dashboard.
        </p>

        <p className="note" style={{ marginTop: "0.75rem" }}>
          <strong>Creating an Event</strong>
        </p>
        <p className="note">
          - Log in with an admin account and open the Admin Dashboard
        </p>
        <p className="note">
          - Create a new event, choose a venue, and enter artist, date, and time
        </p>
        <p className="note">
          - Set number of tickets, face value, and per-account limit
        </p>
        <p className="note">
          - Mark the event as high demand if only verified accounts can purchase
        </p>
        <p className="note">
          - Save the event - it now appears on the Shows tab
        </p>

        <p className="note" style={{ marginTop: "0.75rem" }}>
          <strong>Reviewing Flagged Accounts</strong>
        </p>
        <p className="note">- Open the Flagged Accounts tab</p>
        <p className="note">
          - Review the account reason for being flagged and its order history
        </p>
        <p className="note">
          - Choose to clear the account, suspend it, or cancel the order
        </p>
        <p className="note">
          - Cancelled orders return tickets to the event pool
        </p>
      </div>
    </section>
  );
}
