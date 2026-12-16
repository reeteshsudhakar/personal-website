import { z } from "zod";

const quoteSchema = z.object({
    body: z.string().min(1),
    author: z.string().min(1),
    url: z.httpUrl(),
    tags: z
        .array(z.string())
        .nullish()
        .transform((tags) => tags ?? []),
});

export type Quote = z.infer<typeof quoteSchema>;

const FAVQS_QOTD_URL = "https://favqs.com/api/qotd";

export async function getQuote(): Promise<Quote> {
    const response = await fetch(FAVQS_QOTD_URL);
    if (!response.ok) throw new Error("Quote API error");
    const data = await response.json();
    return quoteSchema.parse(data?.quote);
}
