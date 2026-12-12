export default function Database() {
  return (
    <section className="account">
      <p className="kicker">CS514 Database Project</p>
      <br></br>
      <h2>Database Product Document</h2>

      <p className="note"><strong>Product Name:</strong> FairSeat</p>
      <p className="note"><strong>Live Frontend:</strong> <a href="https://frontend-bzj8.onrender.com/" target="_blank">https://frontend-bzj8.onrender.com/</a></p>
      <p className="note"><strong>GitHub:</strong> <a href="https://github.com/ChristianHuerta05/CS514" target="_blank">https://github.com/ChristianHuerta05/CS514</a></p>
      <br></br>

      <h3>1. Design</h3>

      <p className="note"><strong>users</strong></p>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9em", marginBottom: "1.5rem" }}>
        <tbody>
        <tr><th style={{ textAlign: "left", borderBottom: "1px solid currentColor", padding: "4px 8px" }}>Attribute name</th><th style={{ textAlign: "left", borderBottom: "1px solid currentColor", padding: "4px 8px" }}>Type</th></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>id</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>Primary Key</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>email</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>Varchar (unique)</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>password_hash</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>varchar</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>name</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>varchar</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>created_at</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>TIMESTAMP</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>phone</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>Varchar (unique)</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>trust_level</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>int</td></tr>
        </tbody>
      </table>

      <p className="note"><strong>venues</strong></p>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9em", marginBottom: "1.5rem" }}>
        <tbody>
        <tr><th style={{ textAlign: "left", borderBottom: "1px solid currentColor", padding: "4px 8px" }}>Attribute name</th><th style={{ textAlign: "left", borderBottom: "1px solid currentColor", padding: "4px 8px" }}>Type</th></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>id</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>Primary Key</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>name</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>Varchar</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>city</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>varchar</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>capacity</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>int</td></tr>
        </tbody>
      </table>

      <p className="note"><strong>events</strong></p>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9em", marginBottom: "1.5rem" }}>
        <tbody>
        <tr><th style={{ textAlign: "left", borderBottom: "1px solid currentColor", padding: "4px 8px" }}>Attribute name</th><th style={{ textAlign: "left", borderBottom: "1px solid currentColor", padding: "4px 8px" }}>Type</th></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>id</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>Primary Key</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>venue_id</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>Foreign key (to venues)</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>title</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>varchar</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>starts_at</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>TIMESTAMP</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>onsale_at</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>TIMESTAMP</td></tr>
        </tbody>
      </table>

      <p className="note"><strong>ticket_types</strong></p>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9em", marginBottom: "1.5rem" }}>
        <tbody>
        <tr><th style={{ textAlign: "left", borderBottom: "1px solid currentColor", padding: "4px 8px" }}>Attribute name</th><th style={{ textAlign: "left", borderBottom: "1px solid currentColor", padding: "4px 8px" }}>Type</th></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>id</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>Primary Key</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>event_id</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>Foreign Key (to events)</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>name</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>Varchar (can be like GA, VIP, etc)</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>price</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>DECIMAL(10,2)</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>quantity_total</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>int</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>quantity_sold</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>int</td></tr>
        </tbody>
      </table>

      <p className="note"><strong>orders</strong></p>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9em", marginBottom: "1.5rem" }}>
        <tbody>
        <tr><th style={{ textAlign: "left", borderBottom: "1px solid currentColor", padding: "4px 8px" }}>Attribute name</th><th style={{ textAlign: "left", borderBottom: "1px solid currentColor", padding: "4px 8px" }}>Type</th></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>id</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>Primary Key</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>user_id</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>Foreign Key (to users)</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>event_id</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>Foreign Key (to events)</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>status</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>Varchar (paid, canceled, even pending)</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>total</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>DECIMAL(10,2)</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>created_at</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>TIMESTAMP</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>purchase_pass_issued_at</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>TIMESTAMP</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>checkout_delay_ms</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>int</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>velocity_flagged</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>boolean</td></tr>
        </tbody>
      </table>

      <p className="note"><strong>tickets</strong></p>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9em", marginBottom: "1.5rem" }}>
        <tbody>
        <tr><th style={{ textAlign: "left", borderBottom: "1px solid currentColor", padding: "4px 8px" }}>Attribute name</th><th style={{ textAlign: "left", borderBottom: "1px solid currentColor", padding: "4px 8px" }}>Type</th></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>id</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>Primary Key</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>order_id</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>Foreign Key (to orders)</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>ticket_type_id</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>Foreign Key (to ticket_types)</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>owner_id</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>Foreign Key (to users)</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>status</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>Varchar (used or ready)</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>qr_code</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>varchar</td></tr>
        </tbody>
      </table>

      <p className="note"><strong>order_items</strong></p>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9em", marginBottom: "1.5rem" }}>
        <tbody>
        <tr><th style={{ textAlign: "left", borderBottom: "1px solid currentColor", padding: "4px 8px" }}>Attribute name</th><th style={{ textAlign: "left", borderBottom: "1px solid currentColor", padding: "4px 8px" }}>Type</th></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>id</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>PK</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>order_id</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>FK</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>ticket_type_id</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>FK</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>quantity</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>int</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>unit_price</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>DECIMAL(10,2)</td></tr>
        </tbody>
      </table>

      <p className="note"><strong>queue_entries</strong></p>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9em", marginBottom: "1.5rem" }}>
        <tbody>
        <tr><th style={{ textAlign: "left", borderBottom: "1px solid currentColor", padding: "4px 8px" }}>Attribute name</th><th style={{ textAlign: "left", borderBottom: "1px solid currentColor", padding: "4px 8px" }}>Type</th></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>id</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>Primary Key</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>event_id</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>Foreign Key (to events)</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>user_id</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>Foreign Key (to users)</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>ip_subnet</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>varchar</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>sort_key</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>double</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>joined_at</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>TIMESTAMP</td></tr>
        </tbody>
      </table>

      <p className="note"><strong>user_signals</strong></p>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9em", marginBottom: "1.5rem" }}>
        <tbody>
        <tr><th style={{ textAlign: "left", borderBottom: "1px solid currentColor", padding: "4px 8px" }}>Attribute name</th><th style={{ textAlign: "left", borderBottom: "1px solid currentColor", padding: "4px 8px" }}>Type</th></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>id</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>Primary Key</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>user_id</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>Foreign Key (to users)</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>kind</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>varchar</td></tr>
        <tr><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>value</td><td style={{ padding: "4px 8px", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>varchar</td></tr>
        </tbody>
      </table>

      <img src="/docs/erdiagram.png" alt="ER diagram" style={{ maxWidth: "100%", marginTop: "0.5rem" }} />
      <p className="note">ER diagram</p>
      <img src="/docs/architecture.png" alt="Architecture overview" style={{ maxWidth: "100%", marginTop: "0.5rem" }} />
      <p className="note">Architecture overview</p>
      <br></br>

      <h3>2. Implementation</h3>
      <p className="note">
        The actual implementation uses React on the frontend, which is hosted as a static site by Render.
        The backend implementation uses five separate APIs, each written in a different language and different frameworks, to maximize our team's skills.
        These separate API's are hosted using Render's serverless hosting.
        Four of the APIs host the app's core functions and interact with the database, and are written in Python using Flask and FastAPI, with one in Ruby.
        They are all connected through a fifth API, which acts as an API gateway routing connections to them.
        The database is hosted on Neon and runs on a PostgreSQL server.
        All of the system's anti-scalping features are enforced through a mix of the backend and the database, such as the waiting room queue, checkout velocity, phone verification, household purchase limits, and a bait API.
      </p>
      <br></br>

      <h3>3. Course Concepts Applied</h3>
      <p className="note">
        The course concepts applied include ER modeling and relational design, which were used in the diagrams above and in designing the database structure.
        Primary and foreign keys are used in databases to establish connections and define relationships between tables.
        SQL queries learned were used to create the tables and to communicate with them via the APIs.
        We also used constraints such as UNIQUE, joins, and aggregate queries, a database trigger for the queue priority, and transactions for placing orders.
      </p>
      <br></br>

      <h3>4. Screenshots</h3>
      <img src="/docs/01-landing.png" alt="Figure 1: Landing Page" style={{ maxWidth: "100%", marginTop: "0.5rem" }} />
      <p className="note">Figure 1: Landing Page. This is the home page that lists upcoming shows from the database.</p>
      <br></br>
      <img src="/docs/02-signup.png" alt="Figure 2: Sign Up" style={{ maxWidth: "100%", marginTop: "0.5rem" }} />
      <p className="note">Figure 2: Sign Up. When a new user creates an account, they go to this page where they can create an account with a name, email, and password. Passwords are hashed before they are stored in the database.</p>
      <br></br>
      <img src="/docs/03-event.png" alt="Figure 3: Event Page" style={{ maxWidth: "100%", marginTop: "0.5rem" }} />
      <p className="note">Figure 3: Event Page. This page shows the different ticket types from an event, how many are left, and the price. You can see the queue feature on this page, which requires users to join before buying a ticket.</p>
      <br></br>
      <img src="/docs/04-waiting-room.png" alt="Figure 4: Waiting Room" style={{ maxWidth: "100%", marginTop: "0.5rem" }} />
      <p className="note">Figure 4: Waiting Room. This image shows what it looks like when the user joins the queue. They are in position 6 in the queue, and when they are let in, they get a queue pass to buy a ticket.</p>
      <br></br>
      <img src="/docs/05-checkout.png" alt="Figure 5: Checkout" style={{ maxWidth: "100%", marginTop: "0.5rem" }} />
      <p className="note">Figure 5: Checkout. When a user is able to buy a ticket, this is the checkout page, which allows them to enter their name, card number, and billing address. The card number is hashed and saved for the household limit check.</p>
      <br></br>
      <img src="/docs/06-household-limit.png" alt="Figure 6: Household Limit" style={{ maxWidth: "100%", marginTop: "0.5rem" }} />
      <p className="note">Figure 6: Household Limit. The purchase above was blocked because another account already bought the maximum amount of tickets with the same card or address, flagging the purchase as under the same household.</p>
      <br></br>
      <img src="/docs/07-completed-order.png" alt="Figure 7: Completed Order" style={{ maxWidth: "100%", marginTop: "0.5rem" }} />
      <p className="note">Figure 7: Completed Order. This page shows the order after completion. The page shows all tickets purchased as well as the total for the tickets.</p>
      <br></br>
      <img src="/docs/08-my-tickets.png" alt="Figure 8: My Tickets" style={{ maxWidth: "100%", marginTop: "0.5rem" }} />
      <p className="note">Figure 8: My Tickets. This page shows all the tickets you own, which are retrieved from the database. It includes all the details of each ticket as well.</p>
      <br></br>
      <img src="/docs/09-neon-dashboard.png" alt="Figure 9: Neon dashboard" style={{ maxWidth: "100%", marginTop: "0.5rem" }} />
      <p className="note">Figure 9: Neon dashboard. Shows all the tables set up and the data of the events table.</p>
      <br></br>

      <h3>5. User Guide</h3>
      <p className="note">
        The front end can be viewed using this URL: <a href="https://frontend-bzj8.onrender.com/" target="_blank">https://frontend-bzj8.onrender.com/</a>.
        The front end is connected to the live backend APIs through the API gateway, and all data on the page comes from the database.
        Users can create an account, browse events, join an event's waiting room, and buy tickets all once they get a purchase pass to allow them.
        They can also verify their phone number for a higher ticket limit and view their tickets and orders on the account page.
        The backend API's can be reached and tested through this URL: <a href="https://api-gateway-k909.onrender.com" target="_blank">https://api-gateway-k909.onrender.com</a>.
        The live endpoints can be reached using Postman, and for the health check, use this URL: <a href="https://api-gateway-k909.onrender.com/auth/db_test" target="_blank">https://api-gateway-k909.onrender.com/auth/db_test</a>.
        Endpoints may need a minute to cold start if not used recently.
      </p>
      <br></br>

      <h3>6. AI Usage Statement</h3>
      <p className="note">
        AI tools were used to help create an initial database design, generate diagrams based on our design, and split up and generate endpoint designs to help start the system's design.
        We reviewed the AI output and used it to scaffold and help start the design, adjusting tables and data as needed.
        The endpoint design was also modified to split the work better and align it with the section of the app it covers.
        AI was also used in debugging issues with connections to Render.
      </p>
    </section>
  );
}
