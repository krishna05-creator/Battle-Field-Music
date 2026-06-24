import React, { useContext } from 'react'
import { useLocation } from 'react-router-dom'
import { GlobalAudioPlayer } from '../Context/AudioplayerContext';

const AlbumDetails = () => {
    let {
        songs,
        setSongs,
        isPlaying,
        setIsPlaying,
        currentSongIndex,
        setCurrentSongIndex,
      } = useContext(GlobalAudioPlayer);
    let location =useLocation();
    // console.log(location)
    //! Extract the album details only from the state
    let albumData=location?.state
    // console.log(albumData)
    //! Extract the song list from the album data
    let songList = albumData?.songs;
    console.log("Song List",songList)
    //! Create one function which will handle the songs
    let handleSongChange =(index)=>{
        setSongs(songList);
        setCurrentSongIndex(index)
        if(currentSongIndex===index){
            setIsPlaying(!isPlaying)
        }
        else{
            setIsPlaying(true);
        }
    }
  return (
   <section className='w-full h-[calc(100vh-70px)] flex flex-col items-center pt-10'>
    <article className='w-[95%] flex h-[400px] bg-gray-900 px-8 py-5 gap-2 hover:bg-gray-950 hover:ring-blue-600 transition-all ease-linear rounded-md'>
        {/* Left Aside Section - Album Thumbnail */}
        <aside className='basis-[30%] h-[350px] border rounded-md relative'>
         <img src={albumData?.albumThumbnail} alt={albumData?.albumTitle}  className='w-full h-full rounded-md'/>
        <span className='py-1 px-3 bg-rose-600 rounded absolute top-[-15px] right-[-2px]'>
            {albumData?.albumType}
        </span>
        </aside>
        {/* Right Aside Section - Album Details */}
        <aside className='basis-[70%] h-[350px]'>
            <h1 className='text-3xl font-semibold tracking-wider px-2 py-3'>{albumData?.albumTitle}</h1>
            <p className='px-2 py-1 '>
                <span className='text-lg font-semibold mr-2 text-justify'>
                Description:
                </span>
                <span className='text-gray-200 italic'>
                  {albumData?.albumDesc}
                </span>
            </p>
            <p className='px-2 py-1 '>
                <span className='text-lg font-semibold mr-2 text-justify'>
                Release Date:
                </span>
                <span className='text-gray-200 italic'>
                  {albumData?.albumReleaseDate}
                </span>
            </p>
            <p className='px-2 py-1 '>
                <span className='text-lg font-semibold mr-2 text-justify'>
                Language:
                </span>
                <span className='text-gray-200 italic'>
                  {albumData?.albumLang}
                </span>
            </p>
            <p className='px-2 py-1 '>
                <span className='text-lg font-semibold mr-2 text-justify'>
                Starcast:
                </span>
                <span className='text-gray-200 italic'>
                  {albumData?.albumStarcast}
                </span>
            </p>
            <p className='px-2 py-1 '>
                <span className='text-lg font-semibold mr-2 text-justify'>
                Music Director:
                </span>
                <span className='text-gray-200 italic'>
                  {albumData?.albumDirector}
                </span>
            </p>
            <p className='px-2 py-1 '>
                <span className='text-lg font-semibold mr-2 text-justify'>
                No. of Songs:
                </span>
                <span className='text-gray-200 italic'>
                  {albumData?.albumSongsCount}
                </span>
            </p>
        </aside>
    </article>
    <main className='mt-5 w-full mb-8 rounded-md'>
        <header className='w-full'>
            <h1 className='text-3xl font-semibold py-2 px-4'>Song Collection</h1><br />
        </header>
        <table className=' ml-2 w-full rounded-xl '>
            <thead >
                <tr className='bg-gray-950 rounded-t-md '>
                    <td className='py-2 px-3 text-lg font-semibold'>Track No.</td>
                    <td className='py-2 px-3 text-lg font-semibold'>Poster</td>
                    <td className='py-2 px-3 text-lg font-semibold'>Song Name</td>
                    <td className='py-2 px-3 text-lg font-semibold'>Song Singers</td>
                    <td className='py-2 px-3 text-lg font-semibold'>Music Director</td>
                    <td className='py-2 px-3 text-lg font-semibold'>Duration</td>
                    <td className='py-2 px-3 text-lg font-semibold'>Size</td>
                </tr>
            </thead>
            <tbody className='bg-gray-950 rounded-t-md'>
               {
                songList.length > 0 ?(songList.map((song,index)=>{
                    return(
                    <tr onClick={()=>handleSongChange(index)} className=' bg-gray-950 rounded-t-md hover:bg-gray-700 cursor-pointer transition-all duration-75 ease-in-out hover:border-t-1 hover:border-b-1 hover:border-[wheat]'>
                        <td className='text-center'>{index+1}</td>
                        <td className='flex justify-center items-center py-2'><img src={song?.songThumbnail} alt=""  className='w-[100px] h-[60px] rounded'/></td>
                        <td className=' px-1'>{song?.songTitle}</td>
                        <td className='p-2'>{song?.songSingers}</td>
                        <td className='p-2'>{song.songMusicDirector}</td>
                        <td className='text-center'>{song?.duration}</td>
                        <td className='p-2'>{song?.size}</td>
                    </tr>)
                })):(<p>Song Collection not found for this Album</p>)
               }
            </tbody>
            <tfoot></tfoot>
        </table>
    </main>
   </section>
  )
}

export default AlbumDetails