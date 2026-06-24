import React, { useContext } from "react";
import AlbumLandingSidebar from "./AlbumLAndingSidebar";
import AlbumLandingContent from "./AlbumLandingContent";
import { GlobalAudioPlayer } from "../Context/AudioplayerContext";
import CustomAudioPlayer from "react-pro-audio-player"
const AlbumLandingcontainer = () => {
   let {
    songs,
    setSongs,
    isPlaying,
    setIsPlaying,
    currentSongIndex,
    setCurrentSongIndex,
  } = useContext(GlobalAudioPlayer);
  return (
    <section className="w-[100vw] flex h-screen">
      <AlbumLandingSidebar />
      <div className="flex-1 overflow-auto">
        <AlbumLandingContent />
      </div>
      {
        currentSongIndex !== null &&(
          <div className="w-full  fixed bottom-0">
            {""}
          <CustomAudioPlayer
          songs={songs}
          isPlaying={isPlaying}
          currentSongIndex={currentSongIndex}
          onPlayPauseChange={setIsPlaying}
          onSongChange={setCurrentSongIndex}
          songUrlKey="songFile"
          songNameKey="songTitle"
          songThumbnailKey="songThumbnail" 
          songSingerKey="songSingers"/>
          </div>
        )}
    </section>
  );
};

export default AlbumLandingcontainer;
