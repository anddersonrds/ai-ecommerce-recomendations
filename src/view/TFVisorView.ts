import { View } from './View';

interface TrainingLog {
  epoch: number;
  loss: number;
  accuracy: number;
}

interface Point {
  x: number;
  y: number;
}

export class TFVisorView extends View {
  #logs: TrainingLog[] = [];
  #lossPoints: Point[] = [];
  #accPoints: Point[] = [];

  constructor() {
    super();
    tfvis.visor().open();
  }

  resetDashboard(): void {
    this.#logs = [];
    this.#lossPoints = [];
    this.#accPoints = [];
  }

  handleTrainingLog(log: TrainingLog): void {
    const { epoch, loss, accuracy } = log;
    this.#lossPoints.push({ x: epoch, y: loss });
    this.#accPoints.push({ x: epoch, y: accuracy });
    this.#logs.push(log);

    void tfvis.render.linechart(
      { name: 'Precisão do Modelo', tab: 'Treinamento', style: { display: 'inline-block', width: '49%' } },
      { values: this.#accPoints, series: ['precisão'] },
      { xLabel: 'Época (Ciclos de Treinamento)', yLabel: 'Precisão (%)', height: 300 }
    );

    void tfvis.render.linechart(
      { name: 'Erro de Treinamento', tab: 'Treinamento', style: { display: 'inline-block', width: '49%' } },
      { values: this.#lossPoints, series: ['erros'] },
      { xLabel: 'Época (Ciclos de Treinamento)', yLabel: 'Valor do Erro', height: 300 }
    );
  }
}
