import { Children } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import './Slider.css'

/**
 * Slider — a thin wrapper around Swiper for slide/carousel UIs.
 *
 * Each direct child is rendered as its own slide. Ships with sensible
 * defaults (one slide per view, arrows + dots, no autoplay/loop) so
 * `<Slider>{slides}</Slider>` works out of the box.
 *
 * @param {object} props
 * @param {import('react').ReactNode} props.children - Slide content; each direct child becomes one slide.
 * @param {number|'auto'} [props.slidesPerView=1] - Slides visible at once.
 * @param {number} [props.spaceBetween=16] - Gap between slides, in px.
 * @param {boolean} [props.loop=false] - Loop back to the first slide after the last.
 * @param {boolean|object} [props.autoplay=false] - `true` for a 3s delay, or a Swiper autoplay options object (e.g. `{ delay: 5000 }`).
 * @param {boolean|object} [props.navigation=true] - Show prev/next arrows, or a Swiper navigation options object.
 * @param {boolean|object} [props.pagination=true] - Show dot pagination, or a Swiper pagination options object.
 * @param {object} [props.breakpoints] - Swiper breakpoints config, e.g. `{ 768: { slidesPerView: 2 } }`.
 *
 * @example
 * // Minimal — one slide per view, arrows + dots, no autoplay
 * <Slider>
 *   {images.map((src) => <img key={src} src={src} alt="" />)}
 * </Slider>
 *
 * @example
 * // Responsive multi-slide carousel with autoplay and looping
 * <Slider
 *   spaceBetween={24}
 *   loop
 *   autoplay={{ delay: 4000 }}
 *   breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
 * >
 *   {products.map((p) => <ProductCard key={p.id} {...p} />)}
 * </Slider>
 */
function Slider({
  children,
  slidesPerView = 1,
  spaceBetween = 16,
  loop = false,
  autoplay = false,
  navigation = true,
  pagination = true,
  breakpoints,
}) {
  const modules = [
    ...(navigation ? [Navigation] : []),
    ...(pagination ? [Pagination] : []),
    ...(autoplay ? [Autoplay] : []),
  ]

  return (
    <Swiper
      className="slider"
      modules={modules}
      slidesPerView={slidesPerView}
      spaceBetween={spaceBetween}
      loop={loop}
      navigation={navigation}
      pagination={pagination === true ? { clickable: true } : pagination}
      autoplay={autoplay === true ? { delay: 3000 } : autoplay}
      breakpoints={breakpoints}
    >
      {Children.map(children, (slide) => (
        <SwiperSlide className="slider__slide">{slide}</SwiperSlide>
      ))}
    </Swiper>
  )
}

export default Slider
