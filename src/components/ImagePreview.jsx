import Loading from "./Loading"

const ImagePreview = (props) => {
    return (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl md:min-w-4xl">
            {/* original */}

            <div className="bg-white shadow-lg rounded-xl md:max-h-[65%] overflow-hidden">
                <h2 className="text-sm font-semibold text-center bg-gray-800 text-white py-2">Original Image</h2>

                {props.uploaded ? <img src={props.uploaded} alt="" className="w-full h-full object-cover" /> : <div className="flex items-center text-sm justify-center h-60 bg-gray-200">
                    No Image Selected
                </div>}

            </div>

            {/* enhanced */}
            <div className="bg-white shadow-lg rounded-xl max-h-[50%] md:max-h-[65%] overflow-hidden">
                <h2 className="text-sm font-semibold text-center bg-red-700 text-white py-2">Enhanced Image</h2>

                {props.enchanced && !props.loading && (
                    <img src={props.enchanced} alt="" className="w-full h-full object-cover" />
                )}

                {props.loading ? <Loading /> : <div className="flex items-center text-sm justify-center h-60 bg-gray-200">
                    Nothing to see
                </div>}

            </div>
        </div>
    )
}

export default ImagePreview
