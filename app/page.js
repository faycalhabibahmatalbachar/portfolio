import Portfolio from './Portfolio'
import { pageMetadata } from './metadata'

export const metadata = pageMetadata('en')

export default function Home() {
  return <Portfolio locale="en" />
}
