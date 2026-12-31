import { metrics } from "@opentelemetry/api";
import { OTLPMetricExporter } from "@opentelemetry/exporter-metrics-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import {
  MeterProvider,
  PeriodicExportingMetricReader,
} from "@opentelemetry/sdk-metrics";
import { ATTR_SERVICE_NAME } from "@opentelemetry/semantic-conventions";

const METRICS_URL =
  process.env.OTEL_EXPORTER_OTLP_METRICS_ENDPOINT ??
  "http://localhost:4318/v1/metrics";

const meterProvider = new MeterProvider({
  resource: resourceFromAttributes({
    [ATTR_SERVICE_NAME]: "volunteer-scheduler",
  }),
  readers: [
    new PeriodicExportingMetricReader({
      exporter: new OTLPMetricExporter({ url: METRICS_URL }),
    }),
  ],
});

metrics.setGlobalMeterProvider(meterProvider);

process.on("SIGTERM", async () => {
  await meterProvider.shutdown();
});
