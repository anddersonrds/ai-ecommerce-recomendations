export class View {
  constructor() {
    this.loadTemplate = this.loadTemplate.bind(this);
  }

  async loadTemplate(templatePath: string): Promise<string> {
    const response = await fetch(templatePath);
    return response.text();
  }

  replaceTemplate(template: string, data: Record<string, unknown>): string {
    let result = template;
    for (const [key, value] of Object.entries(data)) {
      result = result.replace(new RegExp(`{{${key}}}`, 'g'), String(value));
    }
    return result;
  }
}
