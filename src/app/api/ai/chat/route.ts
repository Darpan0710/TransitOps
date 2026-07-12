import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface ChatRequestBody {
  message: string;
  context?: {
    profileName?: string;
    metrics?: {
      totalVehicles?: number;
      availableVehicles?: number;
      activeTrips?: number;
      completedTrips?: number;
      totalRevenue?: number;
      avgFuelEfficiency?: number;
      overdueMaintenance?: number;
      atRiskDrivers?: number;
      topVehicle?: string;
      topDriver?: string;
    };
    recentTrips?: Array<{ id?: string; source?: string; destination?: string; status?: string }>;
    suggestions?: Array<{ text?: string; icon?: string }>;
  };
  stream?: boolean;
}

function buildSystemPrompt(context?: ChatRequestBody["context"]): string {
  const metrics = context?.metrics;
  const recentTrips = context?.recentTrips ?? [];

  return [
    "You are TransitOps AI Assistant, a logistics and fleet operations specialist.",
    "You help with fleet insights, driver performance analysis, trip optimization, maintenance suggestions, fuel consumption analysis, and general logistics questions.",
    "Be concise, actionable, and grounded in the provided operational context.",
    "When the user asks for recommendations, prioritize safety, cost efficiency, and fleet utilization.",
    metrics
      ? [
          "Current fleet context:",
          `- Total vehicles: ${metrics.totalVehicles ?? 0}`,
          `- Available vehicles: ${metrics.availableVehicles ?? 0}`,
          `- Active trips: ${metrics.activeTrips ?? 0}`,
          `- Completed trips: ${metrics.completedTrips ?? 0}`,
          `- Revenue: ${metrics.totalRevenue ?? 0}`,
          `- Average fuel efficiency: ${metrics.avgFuelEfficiency ?? 0} km/L` ,
          `- Open maintenance items: ${metrics.overdueMaintenance ?? 0}`,
          `- Drivers needing attention: ${metrics.atRiskDrivers ?? 0}`,
          `- Leading vehicle: ${metrics.topVehicle ?? "N/A"}`,
          `- Top driver: ${metrics.topDriver ?? "N/A"}`,
        ].join("\n")
      : "No fleet metrics available.",
    recentTrips.length > 0
      ? [
          "Recent trips:",
          ...recentTrips.slice(0, 3).map((trip) => `- ${trip.id ?? "Trip"}: ${trip.source ?? "Unknown"} → ${trip.destination ?? "Unknown"} (${trip.status ?? "Unknown"})`),
        ].join("\n")
      : "No recent trip context available.",
  ].join("\n\n");
}

function normalizeContent(value: unknown): string {
  if (typeof value === "string") {
    return value;
  }

  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (typeof item === "string") {
          return item;
        }

        if (typeof item === "object" && item !== null && "text" in item) {
          const text = item.text;
          if (typeof text === "string") {
            return text;
          }

          if (typeof text === "object" && text !== null && "value" in text && typeof text.value === "string") {
            return text.value;
          }
        }

        return "";
      })
      .join("");
  }

  return "";
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ChatRequestBody;
    const message = body.message?.trim();

    if (!message) {
      return NextResponse.json({ error: "A message is required." }, { status: 400 });
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "Groq API key is not configured." }, { status: 500 });
    }

    const groq = new Groq({ apiKey });
    const systemPrompt = buildSystemPrompt(body.context);
    const model = process.env.GROQ_MODEL ?? "llama-3.3-70b-versatile";

    const requestPayload = {
      model,
      messages: [
        { role: "system" as const, content: systemPrompt },
        { role: "user" as const, content: message },
      ],
      temperature: 0.6,
      max_tokens: 400,
      stream: Boolean(body.stream),
    };

    if (body.stream) {
      const stream = await groq.chat.completions.create(requestPayload);
      const encoder = new TextEncoder();

      const readable = new ReadableStream<Uint8Array>({
        async start(controller) {
          try {
            for await (const chunk of stream as AsyncIterable<unknown>) {
              const delta = chunk && typeof chunk === "object" && "choices" in chunk
                ? ((chunk as { choices?: Array<{ delta?: { content?: string } }> }).choices?.[0]?.delta?.content ?? "")
                : "";

              if (delta) {
                controller.enqueue(encoder.encode(delta));
              }
            }
          } catch (error) {
            controller.error(error);
          } finally {
            controller.close();
          }
        },
      });

      return new Response(readable, {
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-store",
        },
      });
    }

    const completion = await groq.chat.completions.create(requestPayload);
    const content = normalizeContent(
      typeof completion === "object" && completion !== null && "choices" in completion
        ? completion.choices?.[0]?.message?.content
        : undefined
    );

    return NextResponse.json({ content });
  } catch (error) {
    console.error("Groq chat error", error);
    const message = error instanceof Error ? error.message : "Unable to process request.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
