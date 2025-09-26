"use client"

import type { RelevantEntity } from "@/types/analysis"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, LinkIcon } from "lucide-react"

interface NegativeNewsTabProps {
  relevant_entities: RelevantEntity[]
}

export function NegativeNewsTab({ relevant_entities }: NegativeNewsTabProps) {
  if (!relevant_entities || relevant_entities.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Negative News Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <p>No relevant entities with negative news found.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Negative News Analysis</CardTitle>
        <CardDescription>Adverse media and negative keywords found for relevant entities.</CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
          {relevant_entities.map((entity, index) => (
            <AccordionItem value={`item-${index}`} key={entity.entity_name}>
              <AccordionTrigger>
                <div className="flex items-center gap-4">
                  <AlertTriangle className="w-5 h-5 text-yellow-500" />
                  <span className="font-semibold">{entity.entity_name}</span>
                  <Badge variant="secondary">{entity.articles.length} articles</Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent className="space-y-4 pt-4">
                {entity.articles.map((article) => (
                  <Card key={article.url}>
                    <CardHeader>
                      <CardTitle className="text-base">{article.title}</CardTitle>
                      <CardDescription className="flex items-center gap-2 pt-1">
                        <LinkIcon className="w-4 h-4" />
                        <a
                          href={article.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline truncate"
                        >
                          {article.url}
                        </a>
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm">
                      <p className="text-muted-foreground italic">"{article.snippet}"</p>
                      <div className="flex flex-wrap gap-2 pt-2">
                        {article.keywords.map((keyword) => (
                          <Badge key={keyword} variant="destructive">
                            {keyword}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  )
}
