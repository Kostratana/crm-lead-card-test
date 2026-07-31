import LeadCard from './LeadCard.jsx';

function LeadList({ leads, onStageChange, onDeleteLead }) {
  return (
    <section className="panel lead-list" aria-live="polite">
      <div className="panel-heading">
        <div>
          <p className="section-label">Сохраненные лиды</p>
          <h2>Карточки</h2>
        </div>
        <span className="counter">{leads.length}</span>
      </div>

      {leads.length === 0 ? (
        <div className="empty-state">
          <h3>Лидов пока нет</h3>
          <p>После сохранения карточка появится здесь и останется после обновления страницы.</p>
        </div>
      ) : (
        <div className="cards">
          {leads.map((lead) => (
            <LeadCard
              key={lead.id}
              lead={lead}
              onStageChange={onStageChange}
              onDeleteLead={onDeleteLead}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default LeadList;
