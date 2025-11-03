import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import WheelImage from "../../assets/Wheel.svg";
import "./Wheel.css";

const segments = [
    { id: 0, label: "$5", value: 5, color: "#F94144" },
    { id: 1, label: "$10", value: 10, color: "#F3722C" },
    { id: 2, label: "$25", value: 25, color: "#F9C74F" },
    { id: 3, label: "$50", value: 50, color: "#90BE6D" },
    { id: 4, label: "$100", value: 100, color: "#43AA8B" },
    { id: 5, label: "$250", value: 250, color: "#577590" },
];

const segmentCount = segments.length; //gets total elements
const segmentAngle = 360 / segmentCount; //divides 360 by total segments to caculate wedge angle

function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
}

export default function Wheel() {
    const navigate = useNavigate();
    const wheelRef = useRef(null);
    const audioRef = useRef(null);

    //initialise states
    const [selected, setSelected] = useState(segments[0].value)
    const [spinning, setSpinning] = useState(false);
    const [result, setResult] = useState(null);

    //initialise audio on page mount
    useEffect(() => {
        audioRef.current = new Audio("/assets/Tick.wav");
        audioRef.current.volume = 0.6;
    }, []);

    //sppin function
    const spin = () => {
        if (spinning) return;
        setResult(null);
        setSpinning(true);

        const targetSegment = segments.find((s) => s.value === Number(selected));
        if (!targetSegment) return;
        const target = targetSegment.id;

        //declare random rotations for a good visual effect
        const extraSpins = 3 + Math.floor(Math.random() * 3);

        const segmentCenter = target * segmentAngle + segmentAngle / 2;
        const randomWithin = (Math.random() - 0.5) * (segmentAngle * 0.7);
        const finalRotation = extraSpins * 360 + (360 - segmentCenter) + randomWithin;

        const minDuration = 3000; //ms
        const maxDuration = 6000;
        const duration = minDuration + Math.random() * (maxDuration - minDuration);

        const startTime = performance.now();
        const startRotation = 0; //reset to 0 (css transform)
        const totalDelta = finalRotation - startRotation; //total change

        let lastTick = -1;

        function frame(now) {
            const elapsed = now - startTime;
            const t = Math.min(1, elapsed / duration);
            const eased = easeOutCubic(t);
            const currentRotation = startRotation + totalDelta * eased;

            if(wheelRef.current){
                wheelRef.current.style.transform = `rotate(${currentRotation}deg)`;
            }

            const angleMod = ((currentRotation % 360) + 360) % 360;
            const segmentAtSelector = Math.floor(((360 - angleMod) % 360) / segmentAngle);

            if(segmentAtSelector !== lastTick) {
                lastTick = segmentAtSelector;

                if(audioRef.current){
                    const a = audioRef.current.cloneNode();
                    a.play().catch(() => {});
                }
            }

            if(t < 1){
                requestAnimationFrame(frame);
            }
            else{
                setSpinning(false);
                //compute final landed result
                const finalAngleMod = ((finalRotation % 360) + 360) % 360;
                const landedIndex = Math.floor(((360 - finalAngleMod) % 360) / segmentAngle);
                setResult(segments[landedIndex]);
            }
        }

        requestAnimationFrame(frame);
    };

    return(
    <div className="wheel-page">
      <button className="back" onClick={() => navigate(-1)}>← Back</button>
      <h1>Wheel Game</h1>

      <div className="wheel-area">
        <div className="wheel-frame">
          <img
            ref={wheelRef}
            src={WheelImage}
            alt="Wheel"
            className="wheel-image"
            draggable={false}
          />
          <div className="arrow">▲</div>
        </div>
        <div className="controls">
          <label>
            Select prize:
            <select
              value={selected}
              onChange={(e) => setSelected(Number(e.target.value))}
              disabled={spinning}
            >
              {segments.map((s) => (
                <option key={s.id} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>

          <button onClick={spin} disabled={spinning} className="spin-btn">
            {spinning ? "Spinning…" : "Spin"}
          </button>

          {result && (
            <div className="result">
              <strong>Result:</strong> {result.label} 🎉
            </div>
          )}
        </div>
      </div>
    </div>
    );
}

