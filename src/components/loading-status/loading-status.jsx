import { useRef, useState } from "react"
import './loading-status.css';
export function LoadingStatus() {
    const [toggleButton, setToggleButton] = useState('');
    const [toggleProgress, setToggleProgress] =
        useState('d-none');
    const [toggleImage, setToggleImage] = useState('d-none');
    const [pvalue, setPalue] = useState(0);
    let progressValue = useRef(1);
    let thread = useRef(null);
    function StartDownloading() {
        progressValue.current = progressValue.current + 1;
        setPalue(progressValue.current);
        if (progressValue.current >= 100) {
            clearInterval(thread.current);
            setToggleProgress('d-none');
            setToggleImage('');

        }
    }
    function handleDownloadClick() {
        setToggleButton('d-none');
        setToggleProgress('');
        thread.current = setInterval(StartDownloading, 100);
    }
    return (
        <div className="p-4">
            <button onClick={handleDownloadClick}
                className={toggleButton}>Download</button>
            <div className={toggleProgress}>
                <progress value={pvalue} max="100"></progress>
                <span>{pvalue}%</span>
            </div>
            <img className={toggleImage} src="sample.jpg" />
        </div>
    )
}