import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

function ProductSlider({ images }) {
    return (
        <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            spaceBetween={20}
            slidesPerView={1}
            className="rounded-xl"
        >
            {images.map((image, index) => (
                <SwiperSlide key={index}>
                    <img
                        src={image}
                        alt="Product"
                        className="w-full h-[450px] object-cover rounded-xl"
                    />
                </SwiperSlide>
            ))}
        </Swiper>
    );
}

export default ProductSlider;