import Portfolio from '../Portfolio'
import { pageMetadata } from '../metadata'

export const metadata = pageMetadata('fr')

export default function Accueil() {
  return <Portfolio locale="fr" />
}
