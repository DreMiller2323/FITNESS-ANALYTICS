
import Image from 'next/image'
 
export default function Page() {
  return (
    <Image
      src="/powerlifter.png"
      width={500}
      height={500}
      className = "home-photo"
      alt="Picture of the author"
    />
  )
}