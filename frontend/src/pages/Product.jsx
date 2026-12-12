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
          <strong>Household Purchase Limits</strong>
        </p>
        <p className="note">
          - Accounts that share payment information or billing address are 
          grouped together into a household 
        </p>
        <p className="note">
          - Each event has its own limit to how many tickets one household 
          is allowed to purchase 
        </p>
        <p className="note">
          - The limit is created so that orders for tickets are counted 
          even across separate orders ,not just single purchases 
        </p>

        <p className="note" style={{ marginTop: "0.75rem" }}>
          <strong>Waiting Room</strong>
        </p>
        <p className="note">
          - Users who join an event are given random positions in the queue, 
          which hinders bots from mass joining and gaining positional advantages
        </p>
        <p className="note">
          - Once a sale is opened up the users are let in at a fixed rate 
          and given a purchase pass that expires after 10 minutes, with 
          a purchase pass being required for checkout 
        </p>
        <p className="note">
          - Each network is capped at 3 queue spots for an event, refreshing 
          and rejoining the queue does not give new position
        </p>

        <p className="note" style={{ marginTop: "0.75rem" }}>
          <strong>Checkout Velocity</strong>
        </p>
        <p className="note">
          - Fairseat flags any checkout that happens faster than a person could 
          comeplete it 
        </p>
        <p className="note">
          - The users purchase is given a timestamp and Fairseat records the checkout 
          delay, if a delay is less than 1 second the purchase is flagged  
        </p>

        <p className="note" style={{ marginTop: "0.75rem"}}>
          <strong>Tiered Identity Verification</strong>
        </p>
        <p className="note">
          - Every Account has a trust level of 0 for unverified and 1 for verified; 
          unverified accounts can purchase up to 2 tickets and verified accounts 
          can purchase up to 4 
        </p>
        <p className="note">
          - Users verify their accounts with their phone numbers tied to their account
        </p>
        <p className="note">
          - Verified users placed ahead of unverified in queue before sale ,and given 
          head start after a sale 
        </p>

        <p className="note" style={{ marginTop: "0.75rem"}}>
          <strong>Bait API Endpoint</strong>
        </p>
        <p className="note">
          - Hidden endpoint that returns an unlisted event that real users cannot see 
        </p>
        <p className="note">
          - Bots that scrape API and try to buy from the event are then timed out and 
          have their account flagged 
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
          A fan can go from sign up to owning a ticket in 6 steps:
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
          Verify with phone number as a real fan to make high-demand tickets easier to purchase.
        </p>

        <p className="note" style={{ marginTop: "0.75rem" }}>
          <strong>3. Browse Events</strong>
        </p>
        <p className="note">
          Use the Shows tab to browse upcoming events. Filter by city or date
          range.
        </p>

        <p className="note" style={{ marginTop: "0.75rem"}}>
          <strong>4. Join Queue</strong>
        </p>
        <p className="note">
          Select event and join queue to be able to purchase tickets 
        </p>

        <p className="note" style={{ marginTop: "0.75rem" }}>
          <strong>5. Buy Tickets</strong>
        </p>
        <p className="note">
          Choose a quantity, and proceed to the window to
          complete payment within purchase pass time
        </p>

        <p className="note" style={{ marginTop: "0.75rem" }}>
          <strong>6. View Tickets</strong>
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
        <p className="note">- Rejoin waiting room if purchase pass has expired</p>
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
