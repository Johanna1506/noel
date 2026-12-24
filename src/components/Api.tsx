import { API_ART } from '../art/options'
import styles from './Api.module.css'

/** Api, la golden retriever : la queue remue, la tête penche. Le dessin vient de src/art/options.ts. */
export function Api({ size }: { size: number }) {
  return (
    <svg
      aria-hidden="true"
      className={styles.api}
      viewBox="0 0 120 120"
      width={size}
      height={size}
      dangerouslySetInnerHTML={{ __html: API_ART }}
    />
  )
}
