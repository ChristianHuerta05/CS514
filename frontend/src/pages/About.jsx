export default function About() {
  return (
    <section className="account">
      <p className="kicker">CS514 Database Project</p>
      <br></br>
      <h2>About FairSeat</h2>

      <div style={{ marginBottom: "2rem" }}>
        <h3>Our Team</h3>
        <p className="note">
          <strong>Backend Team</strong>
        </p>
        <p className="note">
          Jack Alleva - Backend Developer - Flask - Events &amp; Venues, Waiting
          Room Feature Dev
        </p>
        <p className="note">
          Christian Huerta - Backend Developer - FastAPI - Auth &amp; Users,
          Household Purchase Limits Feature Dev
        </p>
        <p className="note">
          Jurne Smith - Backend Developer - Rails - Orders &amp; Anti Scalping,
          Checkout Velocity Feature Dev
        </p>
        <p className="note">
          <strong>Frontend Team</strong>
        </p>
        <p className="note">
          Jaiden Wright - Frontend Developer - Website Dev - Endpoint
          Connections, Bait API Feature Dev
        </p>
        <p className="note">
          Felipe Munoz - Frontend Developer - Website Dev - Endpoint
          Connections, Tiered Verification Feature Dev
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>Our Mission</h3>
        <p className="note">
          Our mission is to develop a ticketing platform with advanced features
          that prioritize real fans getting tickets over bots or scalpers.
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>The Problem</h3>
        <p className="note">
          The problem our application solves is the immense difficulty of
          purchasing event tickets for real fans. Even if real fans join presale
          queues early, many events sell out almost instantly, and then fans are
          forced to pay higher resale prices.
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>Our Solution</h3>
        <p className="note">
          Our solution to this problem is to establish a typical ticketing
          platform stream; browse, purchase, receive a code, use it at the
          venue. Under this, we have and will continue to add robust anti
          scalping features, like music fan listening scores, and many others.
          These will work to ensure that real fans have the highest priority
          possible when it comes to purchasing tickets for events. To date, we
          have implemented a waiting room feature, a checkout velocity feature,
          tiered identity verification, household purchase limits, and bait API
          endpoints as part of our mission. The team will work to add more
          features and updates to improve our product as much as possible and
          follow our mission.
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>Value to Users</h3>
        <p className="note">
          The value it provides to users is a superior experience when
          purchasing tickets for events or concerts. Real fans are constantly
          frustrated by the difficulty of securing standard price tickets
          directly from event venues, constantly losing out to bots and
          scalpers. A platform with robust anti scalping features directly
          results in a better experience for users seeking tickets, which is the
          direct value that users are seeking.
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>Future Evolution</h3>
        <p className="note">
          Our product could evolve into a future software product / startup in a
          few ways. We would promote our product to specific venues / artists
          that want to reduce scalping at their shows. Our revenue could be a
          small service fee when purchasing tickets on our platform or a flat /
          percentage rate of ticket sales for a specific artist / venue.
          Additionally, we may consider selling our anti scalping framework as a
          service to larger ticketing platforms to combat scalping on their
          platforms for a fee. Some tangible next steps would be to implement a
          payment provider, and add mobile wallet support for ticket purchases.
          Additionally, based on early feedback, we would like to look into
          advanced ways to cap ticket purchases so that large families or groups
          aren’t hindered. We are also interested in integrating services to
          support our user experience, such as integrating Stripe as a payment
          method. We continue to stride towards adding more features and
          improving the user experience, moving towards our goal of real fans
          getting the tickets they want with ease.
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>AI Usage Policy</h3>
        <p className="note">
          AI Assistance was used for endpoint brainstorming, feature
          brainstorming, research, and debugging.
        </p>
      </div>
    </section>
  );
}
