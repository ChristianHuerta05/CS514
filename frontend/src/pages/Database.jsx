export default function Database() {
  return (
    <section className="account">
      <p className="kicker">CS514 Database Project</p>
      <br></br>
      <h2>Database Product Document</h2>

      <div style={{ marginBottom: "2rem" }}>
        <p className="note">
          <strong>Product Name:</strong> FairSeat
        </p>
        <p className="note">
          <strong>Live Frontend:</strong>{" "}
          <a
            href="https://frontend-bzj8.onrender.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://frontend-bzj8.onrender.com/
          </a>
        </p>
        <p className="note">
          <strong>GitHub:</strong>{" "}
          <a
            href="https://github.com/ChristianHuerta05/CS514"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://github.com/ChristianHuerta05/CS514
          </a>
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>Design</h3>

        {[
          {
            name: "users",
            rows: [
              ["id", "Primary Key"],
              ["email", "Varchar (unique)"],
              ["password_hash", "varchar"],
              ["name", "varchar"],
              ["created_at", "TIMESTAMP"],
            ],
          },
          {
            name: "venues",
            rows: [
              ["id", "Primary Key"],
              ["name", "Varchar"],
              ["city", "varchar"],
              ["capacity", "int"],
            ],
          },
          {
            name: "events",
            rows: [
              ["id", "Primary Key"],
              ["venue_id", "Foreign Key (to venues)"],
              ["title", "varchar"],
              ["starts_at", "TIMESTAMP"],
              ["onsale_at", "TIMESTAMP"],
            ],
          },
          {
            name: "ticket_types",
            rows: [
              ["id", "Primary Key"],
              ["event_id", "Foreign Key (to events)"],
              ["name", "Varchar (GA, VIP, etc)"],
              ["price", "DECIMAL(10,2)"],
              ["quantity_total", "int"],
              ["quantity_sold", "int"],
            ],
          },
          {
            name: "orders",
            rows: [
              ["id", "Primary Key"],
              ["user_id", "Foreign Key (to users)"],
              ["event_id", "Foreign Key (to events)"],
              ["status", "Varchar (paid, canceled, pending)"],
              ["total", "DECIMAL(10,2)"],
              ["created_at", "TIMESTAMP"],
            ],
          },
          {
            name: "tickets",
            rows: [
              ["id", "Primary Key"],
              ["order_id", "Foreign Key (to orders)"],
              ["ticket_type_id", "Foreign Key (to ticket_types)"],
              ["owner_id", "Foreign Key (to users)"],
              ["status", "Varchar (used or ready)"],
              ["qr_code", "varchar"],
            ],
          },
          {
            name: "order_items",
            rows: [
              ["id", "Primary Key"],
              ["order_id", "Foreign Key (to orders)"],
              ["ticket_type_id", "Foreign Key (to ticket_types)"],
              ["quantity", "int"],
              ["unit_price", "DECIMAL(10,2)"],
            ],
          },
        ].map((table) => (
          <div key={table.name} style={{ marginBottom: "1.5rem" }}>
            <p className="note">
              <strong>{table.name}</strong>
            </p>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                marginTop: "0.25rem",
                fontSize: "0.9em",
              }}
            >
              <thead>
                <tr>
                  <th
                    style={{
                      textAlign: "left",
                      borderBottom: "1px solid currentColor",
                      padding: "4px 8px",
                    }}
                  >
                    Attribute
                  </th>
                  <th
                    style={{
                      textAlign: "left",
                      borderBottom: "1px solid currentColor",
                      padding: "4px 8px",
                    }}
                  >
                    Type
                  </th>
                </tr>
              </thead>
              <tbody>
                {table.rows.map(([attr, type]) => (
                  <tr key={attr}>
                    <td
                      style={{
                        padding: "4px 8px",
                        borderBottom: "1px solid rgba(0,0,0,0.1)",
                      }}
                    >
                      {attr}
                    </td>
                    <td
                      style={{
                        padding: "4px 8px",
                        borderBottom: "1px solid rgba(0,0,0,0.1)",
                      }}
                    >
                      {type}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>ER Diagram</h3>
        <img
          src="/erdiagram.png"
          alt="ER Diagram"
          style={{ maxWidth: "100%", marginTop: "0.5rem" }}
        />
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>Architecture Overview</h3>
        <img
          src="/architectureoverview.png"
          alt="Architecture Overview"
          style={{ maxWidth: "100%", marginTop: "0.5rem" }}
        />
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>Implementation</h3>
        <p className="note">
          The actual implementation uses React on the frontend, which is hosted
          as a static site by Render. The backend implementation uses four
          separate APIs, each written in a different language and framework, to
          maximize our team's skills. These separate APIs are hosted using
          Render's serverless hosting. Three of the APIs host the app's core
          functions and interact with the database, written in Python using
          Flask and FastAPI, with one in Ruby. They are all connected through a
          fourth API which acts as an API gateway routing connections to them.
          The database is hosted on Neon and runs on a PostgreSQL server.
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>Course Concepts Applied</h3>
        <p className="note">
          The course concepts applied include ER modeling and relational design,
          which were used in the diagrams above and in designing the database
          structure. Primary and foreign keys are used to establish connections
          and define relationships between tables. SQL queries learned were used
          to create the tables and to communicate with them via the APIs.
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>Screenshots</h3>
        <p className="note">
          <strong>Landing Page</strong> - initial landing page for the front-end
          React app
        </p>
        <img
          src="/landingpage.png"
          alt="Landing Page"
          style={{
            maxWidth: "100%",
            marginTop: "0.5rem",
            marginBottom: "1rem",
          }}
        />
        <p className="note">
          <strong>Neon Dashboard</strong> - shows the tables set up and the
          structure of the users table
        </p>
        <img
          src="/neondashboard.png"
          alt="Neon Dashboard"
          style={{ maxWidth: "100%", marginTop: "0.5rem" }}
        />
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>User Guide</h3>
        <p className="note">
          The current front end can be viewed at{" "}
          <a
            href="https://frontend-bzj8.onrender.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://frontend-bzj8.onrender.com/
          </a>
          . The dashboard shows features such as displaying current events and
          tickets, creating an account, and buying tickets across the different
          tabs. The backend APIs can be reached and tested through{" "}
          <a
            href="https://api-gateway-k909.onrender.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://api-gateway-k909.onrender.com
          </a>
          . The live endpoints can be tested using Postman, and for the health
          check use{" "}
          <a
            href="https://api-gateway-k909.onrender.com/auth/db_test"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://api-gateway-k909.onrender.com/auth/db_test
          </a>
          . Endpoints may need a minute to cold start if not used recently.
        </p>
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <h3>AI Usage Statement</h3>
        <p className="note">
          AI tools were used to help create an initial database design, generate
          diagrams based on our design, and split up and generate endpoint
          designs to help start the system's design. We reviewed the AI output
          and used it to scaffold and help start the design, adjusting tables
          and data as needed. The endpoint design was also modified to split the
          work better and align it with the section of the app it covers.
        </p>
      </div>
    </section>
  );
}
