import { ClipLoader } from "react-spinners";

function Loader() {
    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-slate-900 via-slate-800 to-black">

            <ClipLoader
                color="#06b6d4"
                size={70}
                speedMultiplier={1}
            />

            <h2 className="mt-8 text-3xl font-bold text-white">
                Electronics Hub
            </h2>

            <p className="text-gray-400 mt-3">
                Loading your experience...
            </p>

        </div>
    );
}

export default Loader;