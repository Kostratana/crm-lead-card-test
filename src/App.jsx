import { useEffect, useState } from 'react';
import LeadForm from './components/LeadForm.jsx';
import LeadList from './components/LeadList.jsx';
import { loadLeads, saveLeads } from './utils/storage.js';

function App() {
  const [leads, setLeads] = useState(() => loadLeads());
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    saveLeads(leads);
  }, [leads]);

  useEffect(() => {
    if (!successMessage) {
      return undefined;
    }

    const timerId = window.setTimeout(() => {
      setSuccessMessage('');
    }, 2200);

    return () => window.clearTimeout(timerId);
  }, [successMessage]);

  const handleCreateLead = (leadData) => {
    const lead = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      ...leadData,
    };

    setLeads((currentLeads) => [lead, ...currentLeads]);
    setSuccessMessage('Лид успешно сохранён');
  };

  const handleStageChange = (leadId, nextStage) => {
    setLeads((currentLeads) =>
      currentLeads.map((lead) =>
        lead.id === leadId ? { ...lead, dealStage: nextStage } : lead,
      ),
    );
  };

  const handleDeleteLead = (leadId) => {
    setLeads((currentLeads) => currentLeads.filter((lead) => lead.id !== leadId));
  };

  return (
    <main className="app-shell">
      <section className="hero">
        <p className="eyebrow">CRM</p>
        <h1>Мини-карточка лида</h1>
        <p className="hero-text">
          Заполните контакт, сохраните лид и управляйте этапом сделки прямо в карточке.
        </p>
      </section>

      <section className="workspace" aria-label="Рабочая область CRM">
        <LeadForm onCreateLead={handleCreateLead} successMessage={successMessage} />
        <LeadList
          leads={leads}
          onStageChange={handleStageChange}
          onDeleteLead={handleDeleteLead}
        />
      </section>
    </main>
  );
}

export default App;
