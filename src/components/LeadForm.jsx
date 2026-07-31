import { useId, useState } from 'react';
import { DEAL_STAGES, RESPONSIBLE_OPTIONS, SOURCE_OPTIONS } from '../utils/options.js';
import { validateLead } from '../utils/validation.js';

const initialForm = {
  clientName: '',
  phone: '',
  source: '',
  responsible: '',
  dealStage: '',
  specificationRequested: false,
};

function LeadForm({ onCreateLead, successMessage }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const formId = useId();

  const updateField = (field, value) => {
    setForm((currentForm) => ({ ...currentForm, [field]: value }));
    setErrors((currentErrors) => ({ ...currentErrors, [field]: '' }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = validateLead(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    onCreateLead({
      clientName: form.clientName.trim(),
      phone: form.phone.trim(),
      source: form.source,
      responsible: form.responsible,
      dealStage: form.dealStage,
      specificationRequested: form.specificationRequested,
    });

    setForm(initialForm);
  };

  return (
    <form className="panel lead-form" onSubmit={handleSubmit} noValidate>
      <div className="panel-heading">
        <div>
          <p className="section-label">Новый лид</p>
          <h2>Данные клиента</h2>
        </div>
        <span className="badge">localStorage</span>
      </div>

      <div className="field-grid">
        <label className="field" htmlFor={`${formId}-client-name`}>
          <span>Имя клиента</span>
          <input
            id={`${formId}-client-name`}
            data-testid="client-name-input"
            type="text"
            value={form.clientName}
            onChange={(event) => updateField('clientName', event.target.value)}
            placeholder="Введите имя"
            aria-invalid={Boolean(errors.clientName)}
          />
          {errors.clientName && <small className="error">{errors.clientName}</small>}
        </label>

        <label className="field" htmlFor={`${formId}-phone`}>
          <span>Телефон</span>
          <input
            id={`${formId}-phone`}
            data-testid="phone-input"
            type="tel"
            value={form.phone}
            onChange={(event) => updateField('phone', event.target.value)}
            placeholder="Введите телефон"
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && <small className="error">{errors.phone}</small>}
        </label>

        <label className="field" htmlFor={`${formId}-source`}>
          <span>Источник</span>
          <select
            id={`${formId}-source`}
            data-testid="source-select"
            value={form.source}
            onChange={(event) => updateField('source', event.target.value)}
            aria-invalid={Boolean(errors.source)}
          >
            <option value="">Выберите источник</option>
            {SOURCE_OPTIONS.map((source) => (
              <option key={source} value={source}>
                {source}
              </option>
            ))}
          </select>
          {errors.source && <small className="error">{errors.source}</small>}
        </label>

        <label className="field" htmlFor={`${formId}-responsible`}>
          <span>Ответственный</span>
          <select
            id={`${formId}-responsible`}
            data-testid="responsible-select"
            value={form.responsible}
            onChange={(event) => updateField('responsible', event.target.value)}
            aria-invalid={Boolean(errors.responsible)}
          >
            <option value="">Выберите ответственного</option>
            {RESPONSIBLE_OPTIONS.map((responsible) => (
              <option key={responsible} value={responsible}>
                {responsible}
              </option>
            ))}
          </select>
          {errors.responsible && <small className="error">{errors.responsible}</small>}
        </label>

        <label className="field field-wide" htmlFor={`${formId}-deal-stage`}>
          <span>Этап сделки</span>
          <select
            id={`${formId}-deal-stage`}
            data-testid="deal-stage-select"
            value={form.dealStage}
            onChange={(event) => updateField('dealStage', event.target.value)}
            aria-invalid={Boolean(errors.dealStage)}
          >
            <option value="">Выберите этап</option>
            {DEAL_STAGES.map((stage) => (
              <option key={stage} value={stage}>
                {stage}
              </option>
            ))}
          </select>
          {errors.dealStage && <small className="error">{errors.dealStage}</small>}
        </label>
      </div>

      <label className="switch-row" htmlFor={`${formId}-specification`}>
        <input
          id={`${formId}-specification`}
          data-testid="specification-checkbox"
          type="checkbox"
          checked={form.specificationRequested}
          onChange={(event) => updateField('specificationRequested', event.target.checked)}
        />
        <span className="switch-control" aria-hidden="true" />
        <span>Запрошено ТЗ</span>
      </label>

      <button className="primary-button" data-testid="save-lead-button" type="submit">
        Сохранить
      </button>

      {successMessage && (
        <p className="success-message" role="status">
          {successMessage}
        </p>
      )}
    </form>
  );
}

export default LeadForm;
