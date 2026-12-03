export default function About() {
  return (
    <section className="account">
      <p className="kicker">CS514 Database Project</p>
      <br></br>
      <h2>About Fairseat</h2>

      <div style={{ marginBottom: "2rem" }}>
        <h3>Our Team</h3>
        <p className="note">
          <strong>Backend</strong>
        </p>
        <p className="note">Jack Alleva - Flask - Events &amp; Venues</p>
        <p className="note">Christian Huerta - FastAPI - Auth &amp; Users</p>
        <p className="note">Jurne Smith - Rails - Orders &amp; Anti-Scalping</p>
        <p className="note">
          <strong>Frontend</strong>
        </p>
        <p className="note">
          Jaiden Wright - Website Dev - Endpoint Connections
        </p>
        <p className="note">
          Felipe Munoz - Website Dev - Endpoint Connections
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>Our Mission</h3>
        <p className="note">
          FairSeat is a ticketing platform with advanced features that
          prioritize real fans getting tickets over bots or scalpers.
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>The Problem</h3>
        <p className="note">
          Even if real fans join presale queues early, many events sell out
          almost instantly, and fans are forced to pay higher resale prices.
          Bots and scalpers consistently beat real buyers to tickets.
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>Our Solution</h3>
        <p className="note">
          A standard ticketing stream - browse, purchase, receive a code, use it
          at the venue - backed by robust anti-scalping features: checkout speed
          and behavior tracking, account trust levels, music fan listening
          scores, and more. These work together to ensure real fans have the
          highest purchase priority.
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>Value to Users</h3>
        <p className="note">
          Real fans are constantly frustrated by the difficulty of securing
          standard-price tickets, constantly losing out to bots and scalpers. A
          platform with robust anti-scalping features directly results in a
          better experience - that is the direct value users are seeking.
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>Future Evolution</h3>
        <p className="note">
          We would promote FairSeat to specific venues and artists that want to
          reduce scalping at their shows. Revenue could come from a small
          service fee per purchase or a flat/percentage rate of ticket sales.
          Tangible next steps include implementing a payment provider and adding
          mobile wallet support.
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>AI Usage Policy</h3>
        <p className="note">
          AI assistance was used for endpoint brainstorming, feature
          brainstorming, research, and debugging.
        </p>
      </div>
    </section>
  );
}
