import React from 'react';

const HomePage=()=>{
return(<>

{/* <img alt="home"src="/image/home.png" style={{width:"80vw", height:"70vh"}}></img> */}
  <div style={{ position: 'relative', height: '80vh', overflow: 'hidden' }}>
      <video
        autoPlay
        loop
        muted
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: -1,
        }}
      >
        <source src="/image/home.mp4" type="video/mp4" />
      </video>

      <div style={{ position: 'relative', zIndex: 1, color: 'white', textAlign: 'center', paddingTop: '20%' }}>
      </div>
    </div>
</>)
}
export default HomePage
