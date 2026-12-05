export type LeadInsert = {
  client_name: string;
  business_name: string;
  email: string;
  phone: string;
  package_selected: string;
  requirements: string;
  source: 'OpticNodeOS Website';
  status: 'New';
};

const value = (formData: FormData, name: string) =>
  String(formData.get(name) ?? '').trim();

export function mapIntakeForm(formData: FormData): LeadInsert {
  const useCases = formData
    .getAll('useCases')
    .map(String)
    .filter(Boolean);
  const languages = formData
    .getAll('languages')
    .map(String)
    .filter(Boolean);

  const requirements = [
    `Project Brief:\n${value(formData, 'brief')}`,
    `Website / Social URL: ${value(formData, 'website') || 'Not provided'}`,
    `Industry: ${value(formData, 'industry') || 'Not provided'}`,
    `Primary Use Cases: ${useCases.join(', ') || 'Not specified'}`,
    `Preferred Languages: ${languages.join(', ') || 'Not specified'}`,
    `Estimated Monthly Call Volume: ${value(formData, 'volume') || 'Not specified'}`,
  ].join('\n\n');

  return {
    client_name: value(formData, 'name'),
    business_name: value(formData, 'company'),
    email: value(formData, 'email'),
    phone: value(formData, 'phone'),
    package_selected: value(formData, 'package'),
    requirements,
    source: 'OpticNodeOS Website',
    status: 'New',
  };
}
