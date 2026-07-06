import { useState, useEffect } from "react";

function ProductSlider({ images }) {

    const [selectedImage, setSelectedImage] = useState(images[0]);

    useEffect(() => {
        setSelectedImage(images[0]);
    }, [images]);

    return (
        <div className="flex flex-col-reverse md:flex-row gap-6">

            {/* Thumbnail Images */}
            <div className="flex md:flex-col gap-4 justify-center">

                {images.map((image, index) => (
                    <img
                        key={index}
                        src={image}
                        alt={`Thumbnail ${index + 1}`}
                        onClick={() => setSelectedImage(image)}
                        className={`w-20 h-20 object-cover rounded-xl cursor-pointer border-2 transition duration-300 ${selectedImage === image
                            ? "border-cyan-500"
                            : "border-gray-300 hover:border-cyan-400"
                            }`}
                    />
                ))}

            </div>

            {/* Main Image */}
            <div className="flex-1 bg-white rounded-2xl shadow-xl p-6 flex justify-center items-center">

                <img
                    src={selectedImage}
                    alt="Product"
                    className="w-full max-w-md h-[450px] object-contain hover:scale-105 transition duration-300"
                />

            </div>

        </div>
    );
}

export default ProductSlider;