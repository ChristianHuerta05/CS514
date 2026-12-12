export default function Blog() {
  return (
    <section className="account">
      <p className="kicker">CS514 Database Project</p>
      <br></br>
      <h2>Phase 2 Presentation</h2>

      <div style={{ marginBottom: "2rem" }}>
        <h3>Jurne Smith</h3>
        <p className="note">
          Working on this ticketing system has helped me understand how backend APIs 
          and database transactions work together to support a real-world application. 
          My primary responsibility was developing the order and ticket APIs, including 
          order creation, payment processing, cancellation, and ticket check-in.
        </p>
        <p className="note">
          I also created a checkout velocity system to monitor how quickly users complete 
          purchases. This helped identify unusually fast transactions that could indicate 
          automated purchasing or scalping activity, allowing the system to flag suspicious
          orders and improve fairness.
        </p>
        <p className="note">
          This project is unique because ticket scalping makes it difficult for genuine fans 
          to purchase tickets at fair prices. Our system addresses this issue by enforcing 
          purchase limits, managing ticket availability, validating tickets, and monitoring 
          checkout behavior to create a more reliable and equitable ticketing experience.
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>Jack Alleva</h3>
        <p className="note">
          This project, FairSeat, aims to tackle the very real issue of scalpers
          and resellers in the entertainment industry. It is a ticketing
          platform built around a design philosophy of curbing scalpers and
          resellers as much as possible through a robust suite of anti scalping
          features and safeguards. The features the team has implemented so far
          have pushed FairSeat’s anti scalping capabilities forward, and it's
          been good to see working examples of how scalpers and resellers can be
          hindered.
        </p>
        <p className="note">
          My work was to develop the portion of the backend endpoints concerning
          Events and Venues using Flask. Additionally, I added the waiting room
          queue feature, which gives users random positions in a queue before
          sale start, and time based positions after sale start. It also capped
          repeat network access, and let users out from the queue at a fixed
          rate, giving them a temporary purchase pass. My anti scalping feature
          contributed to making it easier for real fans to get tickets. Seeing
          my feature and work live on the frontend and actually contributing to
          our mission was great to see.
        </p>
        <p className="note">
          This work has taught me a lot about backend development and databases
          as well as ensuring that frontend dependents had what they needed for
          development. It also taught me how to implement and handle specific
          features with multiple capabilities and dependencies. This project is
          unique because it is a problem almost everybody relates to and is a
          genuinely useful idea with valuable real world applications, making it
          something very interesting to work on.
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>Jaiden Wright</h3>
        <p className="note">
          Fairseat was built to deal with the issue of scalpers in the entertainment industry. My main role in this project was designing and building the frontend. I built it so people could browse the listings, create an account, join the waiting room for a show, and place an order for each live event. Since the frontend component ties everything from the backend together, I went through and made sure every single scalper implementation and base feature of the website worked correctly. This taught me a lot about testing with giving different inputs and correctly reading documentation to ensure I am completing every single step correctly.
        </p>
        <p className="note">
          My anti-scalping feature was a honeypot event built into the API gateway. The gateway adds a fake show which is sent to the user but is never displayed. This is done to catch bots that scrape api endpoints and try a bunch of different combinations. No regular user will be able to go to the honeypot unless they use a specific request or read the network traffic. The bots that scrape the API do not know the difference from a real show vs a fake show so this would ban and block any account that accesses the honeypot show.
        </p>
        <p className="note">
          This work taught me how to integrate a frontend with backend APIs, and how to handle the different responses and errors that come back from several services. I normally prefer to work on the backend of projects because that is where I am most comfortable and knowledgeable but it is nice to work on something different and I feel I really expanded my skills as a developer through this project. I also learned how bots behave through doing research about how web scrapers and bots interact with websites which curated my honeypot scalper feature. This project is interesting because anyone can make a ticket seller website but the real features come through bot detection because that is what is hard to implement when creating a website like this. You have to think of unique ways to do stuff while not interfering with the base implementation of the website and a normal user experience. 
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>Christian Huerta</h3>
        <p className="note">
          My work on Fairseat really showed me how important database design is
          in an app, even though it sits far back from the user. The database is
          ultimately what drives different architecture and code decisions for
          the entire project. The part I worked on was the household purchase
          limit. This prevents scalpers by stopping one person from getting
          around the ticket cap by making a bunch of unverified accounts. When a
          user saves their billing info, the backend hashes the card number and
          also stores the normalized billing address. These all get stored in a
          user_signals table so the system can fingerprint accounts and track
          users.
        </p>
        <p className="note">
          The limit is applied by using the household endpoint, which uses a
          self join on the user_signals table to connect accounts that could be
          the same user. An account that has the same card or address as the
          user is classified as the user, so it then adds up the total amount of
          tickets bought by those accounts and uses that total to check if it's
          under the ticket limit for the event. The endpoint ultimately returns
          how many tickets that household owns and also how many are left, which
          can decide if they can purchase more tickets.
        </p>
        <p className="note">
          This project is unique as it solves an issue that affects many people
          and that many big ticket companies don’t actively solve, scalpers.
          Many other platforms have inefficient ways to detect scalpers who have
          made many accounts, so this closes that loophole and aims to stop
          them. In implementing this feature, I gained experience using joins,
          aggregate functions, and some schema design, as they were all needed
          to support this feature. It was also very rewarding to see the feature
          live and working on the website along with everyone else's features.
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>Felipe Munoz</h3>
        <p className="note">
          Fairseat is a concert ticketing website that was built to make sure
          that tickets go to real fans and ensure that scalpers are unable to
          purchase over the real fans. Most ticketing websites don't have that
          extra edge that can help protect real fans from losing out on tickets
          to their favorite shows. Our project works to combat any scalpers
          using bots by using various different features such as ticket limits,
          verification, and resale caps. These features ensure that the people
          who purchase tickets are real fans and not just in it for the resale
          markups. 
        </p>
        <p className="note">
          My work on this project was working on the frontend and
          making sure that the connection between the endpoints. I maade sure
          that the different verification rules were met within their respective
          spots  and enforced connecting back to the database. Further showing 
          that these tiered verification methods were displayed back onto the frontend. 
          The users being able to connect their unique phone numbers and that their 
          tiers were properly diaplayed for which rules applied to them. 
        </p>
         <p className="note">
          Overall this project showed me a lot on how both the frontend and the backend 
          of systems interact with eachother. As well as showing me how to work on a 
          feature that depends on other parts of the system to work well together since 
          both the ticket limits and queue both depended on the users tier. This project 
          really builds on being able to securely gather your tickets as a real fan 
          by creating reliable features that fans can depend on. 
        </p>
      </div>
    </section>
  );
}
