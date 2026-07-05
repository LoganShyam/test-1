import React, { use, useEffect, useRef, useState } from "react";
import './Ilayaraja.css';

const TRACKS_DATA = [
    {title:"Kanne Kalaimaane",flim:"Moondram Pirai",year:"1982",length:"4:12"},
    {title:"Kanmani Anbodu Kadhalan",film:"Gunaa",year:"1991",length:"4:30"},
    {title:"Rasathi Unna",film:"Vaidehi Kathirunthal",year:"1984",length:"5:36"},
  {title:"Pottu Vaitha Mugamo",film:"Sumathi En Sundari",year:"1971",length:"4:55"},
  {title:"Nilave Vaa",film:"Mouna Ragam",year:"1986",length:"4:37"},
  {title:"Sundari Kannal Oru Sethi",film:"Thalapathi",year:"1991",length:"7:13"},
  {title:"Indha Maan",film:"Karakattakkaran",year:"1989",length:"4:23"}
];
function Ilayaraja(){
    const [currentTrackIndex,setCurrentTrackIndex]=useState(0);
    const[isPlaying,setIsPlaying]=useState(false);
    const[elapsedSeconds,setElapsedSeconds]=useState(0);
    const timerRef = useRef(null);
    const barTrackRef = useRef(null);
    const currentTrack = TRACKS_DATA[currentTrackIndex];
    const convertLengthToSeconds=(timeString)=>{
        const[minutes,seconds]=timeString.split(':').map(Number);
        return minutes * 60 + seconds;
    };

const formatTimeDisplay = (secondsValue)=>{
const m =Math.floor(secondsValue/60);
const s = Math.floor(secondsValue % 60).toString().padStart(2,'0');
return `${m}:${s}`;
};
const totalSeconds = convertLengthToSeconds(currentTrack.length);
const fillPercentage = (elapsedSeconds/totalSeconds)*100;
useEffect(()=>{
    if (isPlaying){
        timerRef.current = setInterval(()=>{
            setElapsedSeconds((prevElacapsed)=>{
                if(prevElacapsed>=totalSeconds){
                    return 0;
                }
                return prevElacapsed + 0.25;
            });
        },250);
    }else{
        clearInterval(timerRef.current);
    }
    return() =>
        clearInterval(timerRef.current);
},[isPlaying,totalSeconds]);
const handeLoadTrack = (index) =>{
    setCurrentTrackIndex(index);
    setElapsedSeconds(0);
    setIsPlaying(true);
}
const togglePlayState = () =>{
 setIsPlaying(!isPlaying);
}
const handleProgressBarClick = (e) =>{
    if(!barTrackRef.current)return;
    const rect = barTrackRef.current.getBoundingClientRect();
    const ClickPositionX = (e.clientX-rect.left)
    setElapsedSeconds(ClickPositionX*totalSeconds);
};

return(
    <>
      <div className="grain"></div>
      <nav>
        <a className="brand" href="#top">இசை · Music</a>
        <div className="links">
            <a href="#bio">Notes {" "}</a>
            <a href="#player">Listen  {" "}</a>
            <a href="#discography">Discography  {" "}</a>
        </div>
      </nav>
      <header className="hero" id="top">
        <p class = "eyebrow">A Fan's Listening Notebook</p>
        <h1>Ilayaraja,<em>in</em><br/>seven hundred scores.</h1>
                <p className="lede">
          Notes kept by someone who grew up on his cassette sleeves — on the strings he borrowed from the church choir,
          the violin runs lifted from the paddy fields, and the silences he left on purpose.
        </p>
               <div className="hero-meta">
          <div><strong>1976</strong>Annakkili, the first film score</div>
          <div><strong>1000+</strong>Films scored across languages</div>
          <div><strong>3</strong>National Film Awards for Best Music</div>
        </div>

      </header>
      <section id="bio">
        <div className="section-head">
            <span className="tag">Linear Notes</span>
            <h2>Why this notebook exists</h2>
        </div>
                <div className="liner">
          <div className="liner-art">
            <div className="label">இளையராஜா<br />இசை</div>
          </div>
          <div className="liner-text">
            <p>Most people meet Ilaiyaraaja through a single song before they ever learn his name — a violin line under a bus-stop scene, a flute that shows up in a wedding video twenty years after the film left theatres. I met him through my father's cassette box, labels gone soft from handling, and I've been re-listening ever since.</p>
            <p>What keeps pulling me back isn't the scale of the catalogue, though that alone would be reason enough. It's how unembarrassed the music is about where it comes from — a folk line from a Tamil Nadu village sitting next to a fugue, a synthesizer next to a nadaswaram, never apologising for either.</p>
            <div className="pull">He scored films the way a good cook seasons a meal he already knows by heart — generously, and without checking the recipe.</div>
            <p>This page is a small, growing list: the records I keep returning to, and the reasons, in my own words, that they've stayed with me. It isn't a biography. It's closer to the margin notes in a well-used songbook.</p>
          </div>
        </div>
      </section>

      <section id="player">
  <div className="section-head">
    <span className="tag">Now Playing</span>
    <h2>Press play on the reel</h2>
  </div>

  <div className={`player-wrap ${isPlaying ? 'playing' : ''}`}>
    <div className="reel-box">
      <div className="reel"></div>
      <div className="reel"></div>
    </div>

    <div className="now-playing">
      <p className="tag-line">
        Track {String((currentTrackIndex || 0) + 1).padStart(2, '0')}
      </p>
      {/* Optional chaining (?.) prevents crashes if currentTrack is null/undefined */}
      <h3>{currentTrack?.title || "No Track Selected"}</h3>
      <p className="sub">
        {currentTrack?.film} {currentTrack?.year ? `· ${currentTrack.year}` : ''}
      </p>
      
      <div className="controls">
        <button
          className="play-btn"
          onClick={togglePlayState}
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? '❚❚' : '▶'}
        </button>

        <div className="bar-track" ref={barTrackRef} onClick={handleProgressBarClick}>
          <div className="bar-fill" style={{ width: `${fillPercentage}%` }}></div>
        </div>

        <span className="time">
          {formatTimeDisplay(elapsedSeconds)} / {currentTrack?.length || "00:00"}
        </span>
      </div>

      <p className="note-toast">
        A mock player for the notebook — pick any track below to load it here.
      </p>
    </div>
  </div>
</section>
<section id="discography">
    <div className="section-head">
       <span className="tag">Discography,by year</span>
       <h2>Seven from the shelf</h2>
    </div>
    <div className="disco-list">{TRACKS_DATA.map((track,index)=>
    (
        <div key={index} className={`disco-row ${currentTrackIndex===index?'active':''}`}
            tabIndex={0}
            onClick={()=>handeLoadTrack(index)}
            onKeyPress={(e) => {if(e.key === 'Enter')handeLoadTrack(index);}}
            >
                <span className="num">{String(index + 1).padStart(2,'0')}</span>
                <div className="meta"><h4>{track.title}</h4>
                <p>{track.flim}</p>
                </div>
                <span className="year">{track.year}</span>
                <button className="play-mini" aria-label={`Play ${track.title}`}>▶</button>
        </div>
    ))}</div>

</section>

      <footer>
        <span>Kept by a listener, not affiliated with the composer or his label.</span>
        <span className="brand">இசை · Music</span>
      </footer>



      
    </>
);
}

export default Ilayaraja;