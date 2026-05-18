import HeroSection from '../components/home/HeroSection'
import BrandFilm from '../components/home/BrandFilm'
import CollectionPreview from '../components/home/CollectionPreview'
import CraftStory from '../components/home/CraftStory'
import FeaturedPiece from '../components/home/FeaturedPiece'
import AtelierTeaser from '../components/home/AtelierTeaser'

export default function Home() {
  return (
    <>
      <HeroSection />
      <BrandFilm />
      <CollectionPreview />
      <CraftStory />
      <FeaturedPiece />
      <AtelierTeaser />
    </>
  )
}