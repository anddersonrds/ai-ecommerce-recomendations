declare const tfvis: {
  visor(): { open(): void; close(): void; toggle(): void };
  render: {
    linechart(
      container: { name: string; tab: string; style?: Record<string, string> },
      data: { values: Array<{ x: number; y: number }>; series: string[] },
      opts?: { xLabel?: string; yLabel?: string; height?: number }
    ): Promise<void>;
  };
};
