export default function SourceCode() {
  return (
    <section className="account">
      <p className="kicker">CS514 Database Project</p>
      <h2>Source Code & Executable</h2>

      <div style={{ marginBottom: '2rem' }}>
        <p className="note"><strong>Live Frontend:</strong> <a href="https://frontend-bzj8.onrender.com/" target="_blank" rel="noopener noreferrer">https://frontend-bzj8.onrender.com/</a></p>
        <p className="note"><strong>GitHub:</strong> <a href="https://github.com/ChristianHuerta05/CS514" target="_blank" rel="noopener noreferrer">https://github.com/ChristianHuerta05/CS514</a></p>
        <p className="note" style={{ marginTop: '0.75rem' }}>
          <strong>Note:</strong> The frontend and all of the APIs are hosted on Render's free tier. Free services go to sleep after about 15 minutes without traffic, so once the api is hit, it will take 30-45 seconds for the website to become usable. This is why some content may not load on the first time visiting the website if it has not been used for a while.
        </p>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h3>Deployment</h3>

        <p className="note" style={{ marginTop: '0.75rem' }}><strong>Chris - Backend</strong> (Documentation: http://localhost:8000/docs)</p>
        <pre className="note" style={{ margin: '0.25rem 0', whiteSpace: 'pre-wrap' }}>{`cd backend/api-chris
python -m venv .venv
.\\.venv\\Scripts\\activate
pip install -r requirements.txt
uvicorn app.main:app --reload`}</pre>

        <p className="note" style={{ marginTop: '0.75rem' }}><strong>Jack - Backend</strong></p>
        <pre className="note" style={{ margin: '0.25rem 0', whiteSpace: 'pre-wrap' }}>{`cd backend/api-jack
python -m venv .venv
.\\.venv\\Scripts\\activate
pip install -r requirements.txt
flask --app app.main run --port 8001`}</pre>

        <p className="note" style={{ marginTop: '0.75rem' }}><strong>Felipe - Backend</strong> (Documentation: http://localhost:8002/docs)</p>
        <pre className="note" style={{ margin: '0.25rem 0', whiteSpace: 'pre-wrap' }}>{`cd backend/api-felipe
python -m venv .venv
.\\.venv\\Scripts\\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8002`}</pre>

        <p className="note" style={{ marginTop: '0.75rem' }}><strong>Jurne - Backend</strong></p>
        <pre className="note" style={{ margin: '0.25rem 0', whiteSpace: 'pre-wrap' }}>{`cd backend/api-jurne/ticketmaster-backend
bundle install
bin/rails db:migrate
bin/rails server -p 3000`}</pre>

        <p className="note" style={{ marginTop: '0.75rem' }}><strong>Gateway</strong></p>
        <pre className="note" style={{ margin: '0.25rem 0', whiteSpace: 'pre-wrap' }}>{`cd backend/api-gateway
python -m venv .venv
pip install -r requirements.txt
$env:API_CHRIS_URL="http://localhost:8000"
$env:API_JACK_URL="http://localhost:8001"
$env:API_JURNE_URL="http://localhost:3000"
$env:API_FELIPE_URL="http://localhost:8002"
uvicorn main:app --host 0.0.0.0 --port 8080`}</pre>

        <p className="note" style={{ marginTop: '0.75rem' }}><strong>Frontend</strong></p>
        <pre className="note" style={{ margin: '0.25rem 0', whiteSpace: 'pre-wrap' }}>{`cd frontend
npm install
npm run dev`}</pre>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h3>Current Progress</h3>
        <p className="note"><strong>Done:</strong></p>
        <p className="note">- Account creation, sign in, and checkout have been completed</p>
        <p className="note">- Database tables have been created, see Database Design Document for more details</p>
        <p className="note">- Anti-scalper measures have been added:</p>
        <p className="note">&nbsp;&nbsp;- Waiting room with a randomized pre-sale queue and signed purchase passes</p>
        <p className="note">&nbsp;&nbsp;- Purchase pass validation and checkout speed flagging on orders</p>
        <p className="note">&nbsp;&nbsp;- Phone verification with trust-based ticket limits</p>
        <p className="note">&nbsp;&nbsp;- Household ticket limits for accounts sharing a card or billing address</p>
        <p className="note">&nbsp;&nbsp;- Honeypot event that temporarily blocks scraping bots</p>
        <p className="note" style={{ marginTop: '0.75rem' }}><strong>Future Work:</strong></p>
        <p className="note">- Add in additional scalping features which can be built off of the current ones</p>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h3>Technical Specifications</h3>

        <p className="note" style={{ marginTop: '0.75rem' }}><strong>Frontend</strong></p>
        <p className="note">Written in JavaScript + React (19.1) + Vite (6.3)</p>
        <p className="note" style={{ marginTop: '0.5rem' }}>
          The frontend is a React app written in JavaScript and built with Vite. It currently uses a router for all of the different webpages and persists after reload for sign up and ticket purchasing. It calls a single API gateway which sends requests to the correct API and gets or sets the info it requests. Users sign in with their account, and their orders and tickets are stored in the database and tied to that account.
        </p>

        <p className="note" style={{ marginTop: '0.75rem' }}><strong>Backend</strong></p>
        <p className="note" style={{ marginTop: '0.5rem' }}>
          The backend has 4 components written in Python and Ruby. Chris's API collection is written in Python and involves the /users and /auth gateway for user information, account creation, and household ticket limits. Jack's API collection is also written in Python and consists of the venue and event information along with the waiting room. Felipe's API collection is written in Python and involves the /trust gateway for phone verification and ticket limits. Jurne's API collection is written in Ruby and revolves around the orders and tickets gateway, including purchase pass validation at checkout. Jaidens API consisted of the honeypot which added a show to the returned table in the api but is not visible on the frontend. When a user goes to that specific show their account will be timedout and banned from accessing the website for 15 seconds. All of these APIs are fed through the API gateway, which also hosts the honeypot event. The database connected to the gateway is a PostgreSQL schema - more information can be found in the Database Design Document.
        </p>
      </div>
    </section>
  )
}
