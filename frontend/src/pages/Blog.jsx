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
          Fairseat was built in mind to deal with the issues of scalpers within
          the entertainment industry. My role within this project was to design
          the frontend. I specifically built the frontend so people could
          actually use the listing and place an order with an account for each
          live event. This work taught me how to integrate a frontend with
          predefined backend APIs. I normally work with the backend so this was
          a nice way to learn something new and I was able to improve my
          frontend skills because I learned new ways of doing things. I find
          this project interesting because I have been personally scammed of a
          ticket due to people using bots to snag the tickets right as they drop
          so it feels good to create something that protects the genuine and
          real buyers.
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>Christian Huerta</h3>
        <p className="note">
          Fairseat's goal is to create a ticketing platform that helps solve one
          of the biggest issues users have when buying tickets. Many events are
          in extremely high demand with very little supply, so ensuring that
          everyone has a fair chance to get tickets to the events they want to
          attend is very important. Fairseat helps solve this issue by reducing
          scalpers and allowing real people to buy tickets at face value, unlike
          many current ticketing applications, which actually profit from
          resales and from scalpers reselling tickets at higher prices. The work
          I have done has helped me learn more about database design and APIs,
          especially regarding high-traffic apps that must be treated fairly.
          Creating the initial design is one of the most important parts of
          solving this issue, as it establishes the rules for how users can
          purchase tickets. Making sure each ticket is unique and can belong to
          only one person, while also storing information about the user buying
          the ticket, helps ensure everyone has a fair chance of getting a
          ticket and prevents bots from buying up many tickets.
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
