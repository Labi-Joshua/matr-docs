import { FupCard } from './FupParts'

export function FupCardExample() {
  return (
    <>
      <FupCard state="uploading" progress={50} />
      <FupCard state="uploading" progress={50} simplified size="5 / 10 MB" />
    </>
  )
}
