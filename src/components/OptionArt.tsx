import { OPTION_ART, type ArtId } from '../art/options'
import styles from './OptionArt.module.css'

type Props = { art: ArtId; overlay?: ArtId; size: number }

/** Illustration ronde d'une réponse. Le contenu vient de src/art/options.ts, généré par nos soins. */
export function OptionArt({ art, overlay, size }: Props) {
  const markup = OPTION_ART[art] + (overlay ? OPTION_ART[overlay] : '')
  return (
    <span aria-hidden="true" className={styles.art} style={{ width: size, height: size }}>
      <svg viewBox="0 0 64 64" width={size} height={size} dangerouslySetInnerHTML={{ __html: markup }} />
    </span>
  )
}
