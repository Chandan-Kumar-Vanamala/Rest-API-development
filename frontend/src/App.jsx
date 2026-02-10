import { useState } from 'react';
import {
  submitCustomer,
  getActivation,
  getAllActivations,
  MAIN_BASE,
  ACTUATOR_BASE
} from './api.js';

const emptyStatus = { state: 'idle', message: '', data: null };

function StatusBanner({ status }) {
  if (!status || status.state === 'idle') {
    return <div className="status neutral">Ready.</div>;
  }
  if (status.state === 'loading') {
    return <div className="status loading">Working...</div>;
  }
  if (status.state === 'success') {
    return <div className="status success">{status.message}</div>;
  }
  return <div className="status error">{status.message}</div>;
}

export default function App() {
  const [customerForm, setCustomerForm] = useState({ iccid: '', name: '' });
  const [customerStatus, setCustomerStatus] = useState(emptyStatus);

  const [lookupId, setLookupId] = useState('');
  const [lookupStatus, setLookupStatus] = useState(emptyStatus);
  const [lookupResult, setLookupResult] = useState(null);

  const [listStatus, setListStatus] = useState(emptyStatus);
  const [listResult, setListResult] = useState(null);

  const handleCustomerSubmit = async (event) => {
    event.preventDefault();
    setCustomerStatus({ state: 'loading', message: '', data: null });

    try {
      const { data, status } = await submitCustomer({
        iccid: customerForm.iccid.trim(),
        name: customerForm.name.trim()
      });

      if (data && data.success === true) {
        setCustomerStatus({
          state: 'success',
          message: 'Activation accepted by Main. It should now be stored in Actuator.',
          data
        });
      } else {
        const fallback = status === 409 ? 'ICCID already exists.' : 'Activation failed.';
        setCustomerStatus({
          state: 'error',
          message: fallback,
          data
        });
      }
    } catch (error) {
      setCustomerStatus({
        state: 'error',
        message: error.message || 'Request failed.',
        data: error.data || null
      });
    }
  };

  const handleLookup = async (event) => {
    event.preventDefault();
    setLookupStatus({ state: 'loading', message: '', data: null });
    setLookupResult(null);

    try {
      const { data } = await getActivation(lookupId.trim());
      setLookupResult(data);
      setLookupStatus({
        state: 'success',
        message: 'Activation record found in Actuator.',
        data
      });
    } catch (error) {
      setLookupStatus({
        state: 'error',
        message: error.message || 'Lookup failed.',
        data: error.data || null
      });
    }
  };

  const handleListAll = async () => {
    setListStatus({ state: 'loading', message: '', data: null });
    setListResult(null);

    try {
      const { data } = await getAllActivations();
      setListResult(data);
      setListStatus({
        state: 'success',
        message: `Loaded ${Array.isArray(data) ? data.length : 0} activation(s).`,
        data
      });
    } catch (error) {
      setListStatus({
        state: 'error',
        message: error.message || 'Lookup failed.',
        data: error.data || null
      });
    }
  };

  return (
    <div className="page">
      <header className="hero">
        <div className="hero-content">
          <p className="eyebrow">Telstra Microservices UI</p>
          <h1>SIM Activation Console</h1>
          <p className="subtitle">
            Submit activation requests through the Main service, which forwards them
            to the Actuator service for storage. Use the lookup to read the stored
            activation record from Actuator.
          </p>
          <div className="env-bar">
            <span>Main API: {MAIN_BASE}</span>
            <span>Actuator API: {ACTUATOR_BASE}</span>
          </div>
        </div>
        <div className="hero-card">
          <div className="hero-metric">
            <div className="metric-label">Ports</div>
            <div className="metric-value">8081 / 8082</div>
          </div>
          <div className="hero-metric">
            <div className="metric-label">UI</div>
            <div className="metric-value">React + Vite</div>
          </div>
          <div className="hero-metric">
            <div className="metric-label">Mode</div>
            <div className="metric-value">Local Dev</div>
          </div>
        </div>
      </header>

      <section className="grid">
        <div className="panel">
          <div className="panel-header">
            <h2>Main Service</h2>
            <p>/customer</p>
          </div>
          <form className="form" onSubmit={handleCustomerSubmit}>
            <label>
              ICCID
              <input
                value={customerForm.iccid}
                onChange={(event) =>
                  setCustomerForm((prev) => ({ ...prev, iccid: event.target.value }))
                }
                placeholder="8986001234567890123"
                required
              />
            </label>
            <label>
              Name
              <input
                value={customerForm.name}
                onChange={(event) =>
                  setCustomerForm((prev) => ({ ...prev, name: event.target.value }))
                }
                placeholder="Jess Morgan"
                required
              />
            </label>
            <button type="submit" className="primary" disabled={customerStatus.state === 'loading'}>
              Submit activation
            </button>
          </form>
          <StatusBanner status={customerStatus} />
          {customerStatus.data && (
            <pre className="payload">{JSON.stringify(customerStatus.data, null, 2)}</pre>
          )}
        </div>

        <div className="panel wide">
          <div className="panel-header">
            <h2>Activation Lookup</h2>
            <p>/actuate/activation/{'{id}'}</p>
          </div>
          <form className="form horizontal" onSubmit={handleLookup}>
            <label>
              Activation ID
              <input
                value={lookupId}
                onChange={(event) => setLookupId(event.target.value)}
                placeholder="1"
                required
              />
            </label>
            <button type="submit" className="primary" disabled={lookupStatus.state === 'loading'}>
              Fetch activation
            </button>
          </form>
          <StatusBanner status={lookupStatus} />
          {lookupResult && (
            <pre className="payload">{JSON.stringify(lookupResult, null, 2)}</pre>
          )}
        </div>

        <div className="panel wide">
          <div className="panel-header">
            <h2>All Activations</h2>
            <p>/actuate/activation</p>
          </div>
          <div className="form horizontal">
            <div />
            <button type="button" className="primary" onClick={handleListAll} disabled={listStatus.state === 'loading'}>
              Load all activations
            </button>
          </div>
          <StatusBanner status={listStatus} />
          {Array.isArray(listResult) && listResult.length > 0 && (
            <div className="list">
              {listResult.map((item) => (
                <div className="list-card" key={item.id ?? `${item.iccid}-${item.email ?? ''}`}>
                  <div className="list-row">
                    <span className="list-label">ID</span>
                    <span className="list-value">{item.id ?? '—'}</span>
                  </div>
                  <div className="list-row">
                    <span className="list-label">ICCID</span>
                    <span className="list-value">{item.iccid}</span>
                  </div>
                  <div className="list-row">
                    <span className="list-label">Name</span>
                    <span className="list-value">{item.email ?? item.name ?? '—'}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
          {Array.isArray(listResult) && listResult.length === 0 && (
            <div className="status neutral">No activations yet.</div>
          )}
          {listResult && !Array.isArray(listResult) && (
            <pre className="payload">{JSON.stringify(listResult, null, 2)}</pre>
          )}
        </div>
      </section>
    </div>
  );
}
