import { FaYoutubeSquare } from "react-icons/fa";
import { FaFacebook, FaInstagram, FaLinkedin, FaTiktok, FaYoutube } from "react-icons/fa6";


export default function SocialMediaCarosel() {
    return (
        <div>
            <div className="flex items-center justify-center gap-5 py-2
                            [&_button]:h-15 [&_button]:p-2
                            [&_button>*]:h-full [&_button>*]:w-full
                            [&_button]:border-b [&_button]:border-b-amber-brand
                            [&_button:hover]:border-b-2 [&_button:hover]:border-b-black 
                            [&_button:hover]:text-black/70
                            ">
                <button type="button">
                    <FaYoutube />
                </button>
                <button type="button">
                    <FaInstagram />
                </button>
                <button type="button">
                    <FaTiktok />
                </button>
                <button type="button">
                    <FaFacebook />
                </button>
                <button type="button">
                    <FaLinkedin />
                </button>
            </div>
            <div className="flex justify-center">
                <div className="h-175 w-150 rounded-md border border-white">

                </div>
            </div>
            
        </div>
    )
}