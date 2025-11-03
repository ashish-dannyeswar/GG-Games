import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import "./Hanoi.css";

function solveHanoi(n, from, via, to, moves){
    if(n === 0) return;
    solveHanoi(n - 1, from, to, via, moves);
    moves.push({from, to});
    solveHanoi(n -1, via, from, to, moves);
}

export default function Hanoi(){
    const navigate = useNavigate();

    //initialise necessary states
    const [numDisks, setNumDisks] = useState(4);
    const [pegs, setPegs] = useState([[], [], []]);
    const [moves, setMoves] = useState([]);
    const [playing, setPlaying] = useState(false);

    //initialise refs
    const moveIndexRef = useRef(0);
    const timerRef = useRef(null);
    const speedRef = useRef(600); //ms per move

    //handle disk chaneg
    useEffect(() => {
        resetPegs(numDisks);
    }, [numDisks]);

    const resetPegs = (n) => {
        const inital = [];
        for (let i = n; i >= 1; i--)
            inital.push(i);

        setPegs([inital, [], []]);
        setMoves([]);
        setPlaying(false);
        moveIndexRef.current = 0;
        clearInterval(timerRef.current);
    };

    const prepareSolve = () => {
        const m = [];
        solveHanoi(numDisks, 0, 1, 2, m);
        setMoves(m);
        moveIndexRef.current = 0;
        return m;
    };

    const play = () => {
        if(playing) return;

        const m = moves.length ? moves : prepareSolve();
        setMoves(m);
        setPlaying(true);

        timerRef.current = setInterval(() => {
            const i = moveIndexRef.current;
            if(i >= m.length) {
                clearInterval(timerRef.current);
                setPlaying(false);
                return;
            }
            const mv = m[i];
            setPegs((previous) => {
                const copy = previous.map((p) => [...p]);
                const disk = copy[mv.from].pop();
                copy[mv.to].push(disk);
                return copy;
            });
            moveIndexRef.current += 1;
        }, speedRef.current);
    };

    const pause = () => {
        setPlaying(false);
        clearInterval(timerRef.current);
    };

    const reset = () => {
        resetPegs(numDisks);
    };

    return(
    <div className="hanoi-page">
      <button className="back" onClick={() => navigate(-1)}>← Back</button>
      <h1>Tower of Hanoi</h1>

      <div className="hanoi-controls">
        <label>
          Disks:
          <input
            type="number"
            min={1}
            max={10}
            value={numDisks}
            onChange={(e) => setNumDisks(Math.max(1, Math.min(10, Number(e.target.value))))}
            disabled={playing}
          />
        </label>

        <label>
          Speed (ms per move):
          <input
            type="range"
            min={100}
            max={1200}
            step={50}
            value={speedRef.current}
            onChange={(e) => {
              speedRef.current = Number(e.target.value);
              if (playing) {
                clearInterval(timerRef.current);
                // restart with new speed
                timerRef.current = setInterval(() => {
                  const i = moveIndexRef.current;
                  if (i >= moves.length) {
                    clearInterval(timerRef.current);
                    setPlaying(false);
                    return;
                  }
                  const mv = moves[i];
                  setPegs((prev) => {
                    const copy = prev.map((p) => [...p]);
                    const disk = copy[mv.from].pop();
                    copy[mv.to].push(disk);
                    return copy;
                  });
                  moveIndexRef.current += 1;
                }, speedRef.current);
              }
            }}
          />
        </label>

        <div className="buttons">
          <button onClick={play} disabled={playing}>Play</button>
          <button onClick={pause} disabled={!playing}>Pause</button>
          <button onClick={reset}>Reset</button>
        </div>
      </div>

      <div className="pegs-row">
        {pegs.map((peg, idx) => (
          <div className="peg-col" key={idx}>
            <div className="peg-stick"></div>
            <div className="disk-stack">
              {peg.slice(0).reverse().map((disk) => (
                <div key={disk} className={"disk size-" + disk}>
                  {disk}
                </div>
              ))}
            </div>
            <div className="peg-label">Peg {idx + 1}</div>
          </div>
        ))}
      </div>
    </div>
    );
}