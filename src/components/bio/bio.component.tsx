import type { FC, ReactElement } from "react"
import { Avatar, AvatarImage } from "../ui/avatar"
import { useQuery } from '@tanstack/react-query'
import { getBioData } from '../../queries/bio.query'

export const Bio = (): ReactElement => {

  // Queries
  const query = useQuery({ queryKey: ['bio'], queryFn: getBioData })

  return (
    <div className="flex flex-col">
      <div className="flex flex-row">
        <Avatar>
          {query.data?.person && <AvatarImage src={query.data?.person.picture} />}
        </Avatar>
        <div className="ml-4">
          <h2 className="text-lg font-semibold">{query.data && query.data?.person.name}</h2>
          <p className="text-sm text-muted-foreground">{query.data && query.data?.person.professionalHeadline || "Not yet added"}</p>
        </div>
      </div>
    </div>
  )
}