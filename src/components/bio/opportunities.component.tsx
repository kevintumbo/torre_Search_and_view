import { postSearchOpportunities } from "@/queries/bio.query"
import { useState } from "react";
import type { TorreAdvancedSearch, TorreQueryParams } from "@/types/searchRequest";
import { useMutation } from "@tanstack/react-query"

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field"
import { Input } from "../ui/input";
import { Button } from "../ui/button";

export const OpportunitiesComponent = () => {
  const [language, setLanguage] = useState('en');
  const [skill, setSkill] = useState('React');
  const [status, setStatus] = useState('open');
  const [proficiency, setProficiency] = useState('expert');

  // Helper to build the body dynamically
function buildSearchBody(language: string, skill: string, status: "open" | "closed"): TorreAdvancedSearch {
  return {
    and: [
      {
        language: {
          term: language,
          fluency: language,
        },
      },
      {
        "skill/role": {
          text: skill,
          proficiency: proficiency,
        },
      },
      {
        status: {
          code: status,
        },
      },
    ],
  } as TorreAdvancedSearch;
}


  const mutation = useMutation({
    mutationFn: (variables: { params?: TorreQueryParams; body?: TorreAdvancedSearch }) => 
      postSearchOpportunities(variables.params, variables.body),
  })
  
  return (
    <div> 
      <h2 className="text-2xl font-bold mb-4">Opportunities</h2>      
      <section>
        <div className="flex flex-col">
          <form>
            <FieldGroup>
              <FieldSet>
                <FieldLegend>language</FieldLegend>
                <FieldDescription>Search for opportunities </FieldDescription>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="language">
                    language
                    </FieldLabel>
                    <Input
                      id="language"
                      placeholder="English"
                      onChange={e => setLanguage(e.target.value)}
                      required
                    />
                  </Field>
              <Field>
                <FieldLabel htmlFor="Skill">
                  Skill
                </FieldLabel>
                <Input
                  id="skill"
                  placeholder="React"
                  onChange={e => setSkill(e.target.value)}
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="status">
                  Status
                </FieldLabel>
                <Input
                  id="status"
                  placeholder="open"
                  onChange={e => setStatus(e.target.value)}
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="proficiency">
                  Proficiency
                </FieldLabel>
                <Input
                  id="proficiency"
                  placeholder="expert"
                  onChange={e => setProficiency(e.target.value)}
                  required
                />
              </Field>
              </FieldGroup>
            </FieldSet>
            </FieldGroup>
            <Button type="button" onClick={() => {
              const searchParams = buildSearchBody(language, skill, status as "open" | "closed");
              mutation.mutate({ body: searchParams});
            }}>
              Search Opportunities
            </Button>
          </form>
        </div>
      </section>
    </div>
  )
}
