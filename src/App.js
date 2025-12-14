import React, { useState, useEffect } from 'react';
import './App.css';

// --- Function to Generate Raining Items ---
const createRainingItems = (count = 50) => {
  const items = [];
  const emojis = ['❤️', '💖', '💍', '✨']; // Emojis to rain down

  for (let i = 0; i < count; i++) {
    const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
    const style = {
      // Random horizontal start position (0% to 100%)
      left: `${Math.random() * 100}vw`, 
      // Random delay before starting (0s to 5s)
      animationDelay: `${Math.random() * 5}s`,
      // Random duration for falling (5s to 10s)
      animationDuration: `${5 + Math.random() * 5}s`, 
      // Random size
      fontSize: `${1 + Math.random() * 2}em`,
      // Make sure the items start off-screen
      top: `-${Math.random() * 20}vh`,
    };
    
    items.push(
      <span 
        key={i} 
        className="raining-item" 
        style={style}
        role="img" 
        aria-label="Raining heart or ring"
      >
        {randomEmoji}
      </span>
    );
  }
  return items;
};
// ------------------------------------------


function App() {
  const [proposalState, setProposalState] = useState('initial');
  const [noCount, setNoCount] = useState(0); 
  const [yesText, setYesText] = useState('Yes!');
  const [rainingItems, setRainingItems] = useState([]);

  // Generate raining items only when the state changes to 'accepted'
  useEffect(() => {
    if (proposalState === 'accepted') {
      setRainingItems(createRainingItems());
    }
  }, [proposalState]);


  const handleYes = () => {
    setProposalState('accepted');
  };

  const handleNo = () => {
    setNoCount(noCount + 1);
    
    // Logic for making the "Yes" button text change and the size grow
    if (noCount === 0) {
      setYesText('Are you sure?');
    } else if (noCount === 1) {
      setYesText('Really sure?');
    } else if (noCount === 2) {
      setYesText('Think about it!');
    } else if (noCount === 3) {
      setYesText('Pleeeease say yes! ❤️');
    } else if (noCount >= 4) {
      setYesText('You know the answer is YES! Click me! 💍');
    }

    if (proposalState !== 'accepted') {
        setProposalState('initial');
    }
  };
  
  // --- Spotify Redirect Function ---
  const handleSpotifyRedirect = () => {
    // 🚨 IMPORTANT: REPLACE THIS PLACEHOLDER WITH YOUR ACTUAL SPOTIFY LINK!
    const spotifyUrl = 'https://open.spotify.com/playlist/5ewMOq3IIfnGQ2c7Cx70fL?si=ySDlAVDKSuek1dssU9CdWw&pt=0159fa367c9cca26bf12d34b26a176cd&pi=07xk4-i_T7Kbs'; 
    window.open(spotifyUrl, '_blank'); 
  };
  // -----------------------------------------------------

  const yesButtonSize = noCount * 15 + 16; 

  if (proposalState === 'accepted') {
    // --- The 'Accepted' View ---
    return (
      <div className="rain-effect-wrapper"> 
        {/* Renders the raining emojis */}
        {rainingItems} 
        
        <div className="container accepted-view">
          <h1 className="accepted-text">🎉 YOU SAID YES! 🎉</h1>
          <div className="emoji-display">
              <span role="img" aria-label="Ring and Hearts">💖💍🥂</span>
          </div>
          
          {/* Custom Message */}
          <p className="accepted-message">
            I'm the happiest person in the world! I love you! and soon papakasalan talaga kitaa just watch me and wait me,, and hihintayin din kita makatapos para kapag okay na ang lahat,, magagawa na natin mga gusto natin gawin.. mwaaa
          </p>
          <p className="accepted-message">
            (tara celebrate na natin toooo nag yes kana e HAHHAHAHAHAH mwa)
          </p>
          
          {/* --- Spotify Button --- */}
          <button 
            onClick={handleSpotifyRedirect} 
            className="spotify-button"
          >
            Play Our Celebration Music 🎧
          </button>
          {/* --------------------------- */}

        </div>
      </div>
    );
  }

  // --- The 'Initial Proposal' View ---
  return (
    <div className="container proposal-view">
      
      <div className="emoji-display proposal-emojis">
        <span role="img" aria-label="Sparkling Heart and Ring">✨❤️💍</span>
      </div>

      <h1 className="main-question">Will You Marry Me?</h1>

      <div className="buttons-container">
        <button 
          onClick={handleYes} 
          className="yes-button" 
          style={{ fontSize: `${yesButtonSize}px` }}
        >
          {yesText}
        </button>

        <button 
          onClick={handleNo} 
          className="no-button"
        >
          No... (Just kidding!)
        </button>
      </div>
    </div>
  );
}

export default App;