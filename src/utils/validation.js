export function validateLead(lead) {
  const errors = {};

  if (!lead.clientName.trim()) {
    errors.clientName = 'Укажите имя клиента';
  }

  if (!lead.phone.trim()) {
    errors.phone = 'Укажите телефон';
  }

  if (!lead.source) {
    errors.source = 'Выберите источник';
  }

  if (!lead.responsible) {
    errors.responsible = 'Выберите ответственного';
  }

  if (!lead.dealStage) {
    errors.dealStage = 'Выберите этап сделки';
  }

  return errors;
}
