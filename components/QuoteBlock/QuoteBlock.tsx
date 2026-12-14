"use client";

import { useState, useTransition } from "react";

import { RefreshCw } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";

import { Button } from "@/components/ui/button";
import { getNewQuote } from "@/app/(home)/quote/actions";
import type { Quote } from "@/lib/quotes";

type QuoteBlockProps = {
    initialQuote: Quote | null;
};

const QuoteComponent = ({ initialQuote }: QuoteBlockProps) => {
    const [quote, setQuote] = useState<Quote | null>(initialQuote);
    const [failed, setFailed] = useState(!initialQuote);
    const [isPending, startTransition] = useTransition();

    const handleRefresh = () => {
        startTransition(async () => {
            const nextQuote = await getNewQuote();
            setFailed(!nextQuote);
            if (nextQuote) setQuote(nextQuote);
        });
    };

    return (
        <div className="mx-auto flex min-h-svh max-w-4xl flex-col justify-center gap-8 px-6 pt-32 pb-16">
            <h1 className="sr-only">Quotes</h1>
            <div aria-live="polite">
                {quote && (
                    <figure className="arrive" key={quote.url}>
                        <blockquote className="font-serif text-4xl leading-tight tracking-tight text-pretty italic sm:text-6xl">
                            “{quote.body}”
                        </blockquote>
                        <figcaption className="mt-8 text-lg font-semibold">{quote.author}</figcaption>
                        <p className="mt-2 text-sm text-muted-foreground">{quote.tags.join(" · ")}</p>
                    </figure>
                )}
                {failed && (
                    <p role="alert" className="mt-4">
                        Couldn’t load a quote. Please try again.
                    </p>
                )}
            </div>
            <div className="flex items-center gap-6">
                <Button variant="outline" onClick={handleRefresh} disabled={isPending}>
                    {isPending ? <Spinner /> : <RefreshCw />}
                    {failed ? "Try again" : "Refresh quote"}
                </Button>
                {quote && (
                    <a className="portfolio-link text-sm" href={quote.url} target="_blank" rel="noopener noreferrer">
                        View source
                    </a>
                )}
            </div>
        </div>
    );
};
export default QuoteComponent;
