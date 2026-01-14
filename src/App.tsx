import { useState } from 'react'
import { Button } from './components/ui/button'
import { Bio } from './components/bio/bio.component'
import { QueryClient, useQuery } from '@tanstack/react-query'
import { getBioData } from './queries/bio.query'
import { OpportunitiesComponent } from './components/bio/opportunities.component'

function App() {
  const [count, setCount] = useState(0)

  const queryClient = new QueryClient();

  return (
    <>
      <section>
        <div className="m-4 w-1/3">
          <Bio />
        </div>
      </section>
      <section>
        <div className="m-4 w-1/3"/>
          <OpportunitiesComponent />
      </section>
      <section>
        <div className="m-4 w-1/3"/>
      </section>
    </>
  )
}

export default App
