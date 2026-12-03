export default function SourceCode() {
  return (
    <section className="account">
      <p className="kicker">CS514 Database Project</p>
      <h2>Source Code & Executable</h2>

      <div style={{ marginBottom: '2rem' }}>
        <p className="note"><strong>Live Frontend:</strong> <a href="https://frontend-bzj8.onrender.com/" target="_blank" rel="noopener noreferrer">https://frontend-bzj8.onrender.com/</a></p>
        <p className="note"><strong>GitHub:</strong> <a href="https://github.com/ChristianHuerta05/CS514" target="_blank" rel="noopener noreferrer">https://github.com/ChristianHuerta05/CS514</a></p>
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

        <p className="note" style={{ marginTop: '0.75rem' }}><strong>Gateway</strong></p>
        <pre className="note" style={{ margin: '0.25rem 0', whiteSpace: 'pre-wrap' }}>{`cd backend/api-gateway
python -m venv .venv
pip install -r requirements.txt
$env:API_CHRIS_URL="http://localhost:8000"
$env:API_JACK_URL="http://localhost:8001"
$env:API_JURNE_URL="http://localhost:3000"
uvicorn main:app --host 0.0.0.0 --port 8080`}</pre>

        <p className="note" style={{ marginTop: '0.75rem' }}><strong>Frontend</strong></p>
        <pre className="note" style={{ margin: '0.25rem 0', whiteSpace: 'pre-wrap' }}>{`cd frontend
npm install
npm run dev`}</pre>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h3>Current Progress</h3>
        <p className="note"><strong>Done:</strong></p>
        <p className="note">- Account creation and checkout have been completed</p>
        <p className="note">- Database tables have been created, see Database Design Document for more details</p>
        <p className="note" style={{ marginTop: '0.75rem' }}><strong>To Do:</strong></p>
        <p className="note">- Create sign in page (Current WIP)</p>
        <p className="note">- Add in the planned anti-scalper measures</p>
        <p className="note">- Complete final checks</p>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h3>Technical Specifications</h3>

        <p className="note" style={{ marginTop: '0.75rem' }}><strong>Frontend</strong></p>
        <p className="note">Written in JavaScript + React (19.1) + Vite (6.3)</p>
        <p className="note" style={{ marginTop: '0.5rem' }}>
          The frontend is a React app written in JavaScript and built with Vite. It currently uses a router for all of the different webpages and persists after reload for sign up and ticket purchasing. It calls a single API gateway which distributes requests to the corresponding API and gets or sets the info it requests. Currently the tickets are stored in local storage, but the account is sent to the database which in the next phase will allow sign in and associate tickets with specific accounts.
        </p>

        <p className="note" style={{ marginTop: '0.75rem' }}><strong>Backend</strong></p>
        <p className="note" style={{ marginTop: '0.5rem' }}>
          The backend has 3 components each written in a different language. Chris's API collection is written in Python and involves the /users and /auth gateway for user information and account creation. Jack's API collection is also written in Python and consists of the venue and event information. Jurne's API collection is written in Ruby and revolves around the orders and tickets gateway. All of these APIs are fed through the API gateway. The database connected to the gateway is a PostgreSQL schema - more information can be found in the Database Design Document.
        </p>
      </div>
    </section>
  )
}
