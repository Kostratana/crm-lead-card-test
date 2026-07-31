import { DEAL_STAGES } from '../utils/options.js';

function LeadCard({ lead, onStageChange, onDeleteLead }) {
  const handleDelete = () => {
    if (window.confirm('Удалить лида?')) {
      onDeleteLead(lead.id);
    }
  };

  return (
    <article className="lead-card" data-testid="lead-card">
      <header className="card-topline">
        <div>
          <h3>{lead.clientName}</h3>
          <a href={`tel:${lead.phone}`} className="phone-link">
            {lead.phone}
          </a>
        </div>
        <span className={lead.source === 'Тёплый' ? 'pill warm' : 'pill cold'}>
          {lead.source}
        </span>
      </header>

      <dl className="lead-meta">
        <div>
          <dt>Имя</dt>
          <dd>{lead.clientName}</dd>
        </div>
        <div>
          <dt>Телефон</dt>
          <dd>{lead.phone}</dd>
        </div>
        <div>
          <dt>Источник</dt>
          <dd>{lead.source}</dd>
        </div>
        <div>
          <dt>Ответственный</dt>
          <dd>{lead.responsible}</dd>
        </div>
        <div>
          <dt>Этап сделки</dt>
          <dd>{lead.dealStage}</dd>
        </div>
        <div>
          <dt>Техническое задание</dt>
          <dd>{lead.specificationRequested ? 'Запрошено' : 'Не запрошено'}</dd>
        </div>
      </dl>

      <label className="field compact-field">
        <span>Этап сделки</span>
        <select
          data-testid="card-stage-select"
          value={lead.dealStage}
          onChange={(event) => onStageChange(lead.id, event.target.value)}
        >
          {DEAL_STAGES.map((stage) => (
            <option key={stage} value={stage}>
              {stage}
            </option>
          ))}
        </select>
      </label>

      <button
        className="delete-button"
        data-testid="delete-lead-button"
        type="button"
        onClick={handleDelete}
      >
        Удалить
      </button>
    </article>
  );
}

export default LeadCard;
