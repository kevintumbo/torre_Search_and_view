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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export const OpportunitiesComponent = () => {
  const [language, setLanguage] = useState('en');
  const [skill, setSkill] = useState('React');
  const [status, setStatus] = useState('open');
  const [proficiency, setProficiency] = useState('expert');
  const [fluency, setFluency] = useState('conversational');

  // Helper to build the body dynamically
function buildSearchBody(language: string, skill: string, status: "open" | "closed"): TorreAdvancedSearch {
  return {
    and: [
      {
        language: {
          term: language,
          fluency: fluency,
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
    <div className="ml-4"> 
      <h2 className="text-2xl font-bold mb-4">Opportunities</h2>  
      <div className="flex flex-row">   
        <section className="bg-white p-4 rounded shadow">
          <div className="flex flex-col w-2xl gap-4">
            <form>
              <FieldGroup>
                <FieldSet>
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
                <Field>
                  <FieldLabel htmlFor="fluency">
                    Fluency
                  </FieldLabel>
                  <Select onValueChange={setFluency}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select fluency" />  
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Fluency Levels</SelectLabel>

                        <SelectItem value="basic">Basic</SelectItem>
                        <SelectItem value="conversational">Conversational</SelectItem>
                        <SelectItem value="fully-fluent">Fully Fluent</SelectItem>  
                        <SelectItem value="native">Native</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
                </FieldGroup>
              </FieldSet>
              </FieldGroup>
              <Button className="mt-4" type="button" onClick={() => {
                const searchParams = buildSearchBody(language, skill, status as "open" | "closed");
                mutation.mutate({ body: searchParams});
              }}>
                Search Opportunities
              </Button>
            </form>
          </div>
        </section>
        <section>
          <div className="mt-6 ml-10 w-2xl">
            {mutation.isLoading && <p>Searching opportunities...</p>}
            {mutation.isError && <p>Error occurred: {(mutation.error as Error).message}</p>}
            {mutation.isSuccess && (
              <div className="bg-white p-4 rounded shadow">
                <h3 className="text-xl font-semibold mb-2">Search Results:</h3> 
                <ul className="list-disc list-inside">
                  {mutation.data.results.map((opportunity) => (
                    <li key={opportunity.id} className="mb-2">
                      <h4 className="text-lg font-bold">{opportunity.name}</h4> 
                      <p>{opportunity.objective}</p>

                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
