import { Check } from "lucide-react";

interface Props {
    onClose: () => void;
    isClosing: boolean;
}

function About({ onClose, isClosing }: Props) {
    return (
        <div className={`modal-bg ${isClosing ? "fade-out" : ""}`} onClick={onClose}>
            <div className={`modal ${isClosing ? "modal-out" : ""}`} onClick={(e) => e.stopPropagation()}>
                <div className="text-center">
                    <h2 className="text-lg font-semibold">About</h2><br />
                    <p className="text-md">NewSimpleToDoList</p>
                    <p className="text-md"><a href="https://github.com/OlafRdev" className="text-sky-700 hover:text-sky-900"  target="_blank" rel="noopener noreferrer">OlafRdev</a>, June-November 2026</p>
                    <br />
                    <button className="flex items-center gap-2 bg-blue-500 px-4 py-2 hover:bg-blue-700  text-white rounded transition-all duration-300 ease-in-out mx-auto" onClick={onClose}><Check /> OK</button>
                </div>
            </div>
        </div>
    );
}

export default About;